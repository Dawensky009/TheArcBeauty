import { loc } from "@/lib/utils";
import type { Treatment } from "@/lib/data";
import type { Locale } from "@/lib/i18n";

/* ------------------------------------------------------------------ *
 * Catalog search: plain, accent-insensitive matching over the fields
 * a client would actually type. Kept separate from the UI so it can be
 * tested without a browser.
 * ------------------------------------------------------------------ */

/** Lowercase, strip accents, collapse whitespace. */
export function normalizeSearch(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

/** True when every word of the query appears in the treatment's text. */
export function treatmentMatches(
  treatment: Treatment,
  query: string,
  locale: Locale,
  categoryLabel = "",
): boolean {
  const needle = normalizeSearch(query);
  if (!needle) return true;

  // Search the visible name first, but keep both languages and the tagline so
  // "hydra" finds HydraFacial in either locale and "acne" finds the bootcamp.
  const haystack = normalizeSearch(
    [
      loc(treatment.name, locale),
      treatment.name.en,
      treatment.name.es,
      loc(treatment.tagline, locale),
      categoryLabel,
    ].join(" "),
  );

  return needle.split(" ").every((word) => haystack.includes(word));
}

export function filterTreatments(
  treatments: Treatment[],
  query: string,
  locale: Locale,
  categoryLabelFor: (category: string) => string = () => "",
): Treatment[] {
  return treatments.filter((treatment) =>
    treatmentMatches(
      treatment,
      query,
      locale,
      categoryLabelFor(treatment.category),
    ),
  );
}
