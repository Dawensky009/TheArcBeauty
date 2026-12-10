/**
 * Builds the Square Appointments import package from the site catalog.
 *
 * Outputs:
 *   docs/square-services-import.json  machine-readable plan
 *   docs/square-catalog-reconciliation.md  human review table
 *
 * The source of truth for the already-mapped services is
 * lib/square-catalog.ts, a read-only snapshot of the public Square booking
 * site. A service is only marked "create" when the site has both a fixed
 * price and a duration. Anything else stays "needs-info" so no amount or
 * duration is invented.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";
import vm from "node:vm";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function loadTs(file) {
  const filename = path.resolve(root, file);
  const module = { exports: {} };
  const output = ts.transpileModule(fs.readFileSync(filename, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  }).outputText;
  const localRequire = (id) =>
    id.startsWith(".")
      ? loadTs(path.relative(root, path.resolve(path.dirname(filename), `${id}.ts`)))
      : import(id);
  vm.runInThisContext(
    `(function(require,module,exports){${output}\n})`,
    { filename },
  )(localRequire, module, module.exports);
  return module.exports;
}

const { treatments, treatmentCategoryLabels } = loadTs("lib/data.ts");
const { SQUARE_SERVICES } = loadTs("lib/square-catalog.ts");

const SQUARE_CATEGORY_BY_SITE_CATEGORY = {
  signature: "Facial",
  advanced: "Facial",
  hydrafacial: "Facial",
  waxing: "Waxing",
  brightening: "Skin Care",
  "foot-detox": "Skin Care",
  "teeth-whitening": "Teeth Whitening",
  "body-sculpting": "Body Sculpting",
  "body-wrapping": "Body Wrapping",
  packages: "Package",
  consultation: "Skin Care",
  "ear-candling": "Wax Removal",
};

const mappedBySlug = new Map(
  SQUARE_SERVICES.filter((service) => service.siteSlug).map((service) => [
    service.siteSlug,
    service,
  ]),
);

const services = treatments.map((treatment) => {
  const categoryLabel = treatmentCategoryLabels[treatment.category]?.en ?? treatment.category;
  const mapped = mappedBySlug.get(treatment.slug);
  const base = {
    siteSlug: treatment.slug,
    siteName: treatment.name.en,
    siteCategory: treatment.category,
    siteCategoryLabel: categoryLabel,
    price: treatment.price,
    durationMin: treatment.durationMin,
    sessions: treatment.sessions ?? 1,
    isPackage: treatment.isPackage === true,
    priceFrom: treatment.priceFrom === true,
    bookingOnly: treatment.bookingOnly === true,
  };

  if (mapped) {
    return {
      ...base,
      action: "mapped",
      reasons: [],
      square: {
        name: mapped.name,
        itemId: mapped.id,
        variationId: mapped.variationId,
        price: mapped.price,
        durationMin: mapped.durationMin,
        categoryId: mapped.categoryId,
      },
    };
  }

  const reasons = [];
  if (treatment.price === null) reasons.push("missing fixed price");
  if (treatment.durationMin === null) reasons.push("missing duration");
  if (treatment.priceFrom) reasons.push("starting price only");
  if (treatment.isPackage || (treatment.sessions ?? 1) > 1)
    reasons.push("package or multi-session needs a Square selling decision");

  if (reasons.length > 0) {
    return {
      ...base,
      action: "needs-info",
      reasons,
      square: {
        name: treatment.name.en,
        categoryName: SQUARE_CATEGORY_BY_SITE_CATEGORY[treatment.category] ?? null,
      },
    };
  }

  return {
    ...base,
    action: "create",
    reasons: [],
    square: {
      name: treatment.name.en,
      description: treatment.description.en,
      price: treatment.price,
      durationMin: treatment.durationMin,
      categoryName: SQUARE_CATEGORY_BY_SITE_CATEGORY[treatment.category] ?? null,
    },
  };
});

const counts = {
  total: services.length,
  mapped: services.filter((service) => service.action === "mapped").length,
  create: services.filter((service) => service.action === "create").length,
  needsInfo: services.filter((service) => service.action === "needs-info").length,
  squareOnly: SQUARE_SERVICES.filter((service) => service.siteSlug === null).length,
};

const packageJson = {
  generatedAt: "2026-12-09",
  siteCatalogSource: "lib/data.ts",
  squareCatalogSource: "lib/square-catalog.ts (public Square booking site snapshot)",
  squareBusiness: "The Arc Beauty Services, LLC",
  bookingUnitToken: "LDWWEDG3VRVH3",
  teamMemberId: "xvh38hvfj3bv31",
  counts,
  services,
};

fs.mkdirSync(path.resolve(root, "docs"), { recursive: true });
fs.writeFileSync(
  path.resolve(root, "docs/square-services-import.json"),
  `${JSON.stringify(packageJson, null, 2)}\n`,
);

const label = (service) =>
  `${service.siteName} (${service.siteCategoryLabel}, ${
    service.price === null ? "price unknown" : `$${service.price}`
  }, ${service.durationMin === null ? "duration unknown" : `${service.durationMin} min`})`;

const markdown = [];
markdown.push("# Square Appointments catalog reconciliation");
markdown.push("");
markdown.push(
  "Generated from `lib/data.ts` and the public Square booking snapshot on 2026-12-09. Do not edit this file by hand; run `node scripts/build-square-import.mjs`.",
);
markdown.push("");
markdown.push("| Group | Count |");
markdown.push("| --- | ---: |");
markdown.push(`| Site treatments | ${counts.total} |`);
markdown.push(`| Already in Square | ${counts.mapped} |`);
markdown.push(`| Ready to create in Square | ${counts.create} |`);
markdown.push(`| Needs Patricia's confirmation | ${counts.needsInfo} |`);
markdown.push(`| In Square but not on the site | ${counts.squareOnly} |`);
markdown.push("");
markdown.push("## Already in Square");
markdown.push("");
markdown.push("These ten site treatments now use the exact Square price and duration.");
markdown.push("");
markdown.push("| Site treatment | Square service | Site price | Site duration | Square price | Square duration |");
markdown.push("| --- | --- | ---: | ---: | ---: | ---: |");
for (const service of services.filter((item) => item.action === "mapped")) {
  markdown.push(
    `| ${service.siteName} | ${service.square.name} | $${service.price} | ${service.durationMin} min | $${service.square.price} | ${service.square.durationMin} min |`,
  );
}
markdown.push("");
markdown.push("## Ready to create");
markdown.push("");
markdown.push(
  "These have a fixed price and a duration. They can be created in Square once a production access token is available. Names, prices and durations come from the site catalog and still need Patricia's sign-off before publication.",
);
markdown.push("");
markdown.push("| Site treatment | Site category | Price | Duration | Square category |");
markdown.push("| --- | --- | ---: | ---: | --- |");
for (const service of services.filter((item) => item.action === "create")) {
  markdown.push(
    `| ${service.siteName} | ${service.siteCategoryLabel} | $${service.price} | ${service.durationMin} min | ${service.square.categoryName ?? "none"} |`,
  );
}
markdown.push("");
markdown.push("## Needs Patricia's confirmation");
markdown.push("");
markdown.push(
  "No service is created from these rows until the missing value or the package decision is supplied.",
);
markdown.push("");
markdown.push("| Site treatment | Price | Duration | Blocking reason |");
markdown.push("| --- | ---: | ---: | --- |");
for (const service of services.filter((item) => item.action === "needs-info")) {
  markdown.push(
    `| ${service.siteName} | ${service.price === null ? "unknown" : `$${service.price}`} | ${service.durationMin === null ? "unknown" : `${service.durationMin} min`} | ${service.reasons.join("; ")} |`,
  );
}
markdown.push("");
markdown.push("## In Square but not on the site");
markdown.push("");
markdown.push(
  "These Square services have no matching site page. They were not changed or removed.",
);
markdown.push("");
markdown.push("| Square service | Price | Duration |");
markdown.push("| --- | ---: | ---: |");
for (const service of SQUARE_SERVICES.filter((item) => item.siteSlug === null)) {
  markdown.push(`| ${service.name} | $${service.price} | ${service.durationMin} min |`);
}
markdown.push("");
markdown.push("## Notes");
markdown.push("");
markdown.push(
  "- `Ear Candling` is mapped to Square's `EAR WAX REMOVAL/EAR CANDLING`. The site still describes it as separate from the professional ear wax removal included in the Celebration Glow Experience; confirm the exact scope with Patricia.",
);
markdown.push(
  "- `Signature HydraFacial` is mapped to Square's single `HYDROFACIAL` entry. The two other site HydraFacial pages are in the create group.",
);
markdown.push(
  "- Square prices are shown as stored in Square. The 7% tax observed on the booking site is applied by Square and is not included in these amounts.",
);
fs.writeFileSync(
  path.resolve(root, "docs/square-catalog-reconciliation.md"),
  `${markdown.join("\n")}\n`,
);

console.log(`wrote ${counts.total} rows: ${counts.mapped} mapped, ${counts.create} ready, ${counts.needsInfo} blocked, ${counts.squareOnly} Square-only`);
console.log(`ready: ${services.filter((item) => item.action === "create").map((item) => item.siteSlug).join(", ")}`);
