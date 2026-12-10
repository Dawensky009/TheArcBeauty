import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { Placeholder } from "@/components/visual/placeholder";
import { treatmentImage } from "@/lib/images";
import { treatmentCategoryLabels, type Tone } from "@/lib/data";
import { cn, loc } from "@/lib/utils";
import type { Dictionary, Locale } from "@/lib/i18n";

/* One photo per category, alternating image and text, after the client's
 * reference layout. The detail (every treatment, price, duration) lives on
 * the treatments page; each row links to its category anchor there. */

interface CategoryRow {
  key: "signature" | "advanced" | "hydrafacial";
  tone: Tone;
  slug: string;
  desc: string;
  objectPosition?: string;
}

export function TreatmentCategories({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const s = dict.services;

  const rows: CategoryRow[] = [
    {
      key: "signature",
      tone: "rose",
      slug: "platinum-facial",
      desc: s.facialsDesc,
    },
    {
      key: "advanced",
      tone: "amber",
      // Dermaplaning session photo, shared with its treatment page.
      // Portrait source in a landscape tile: frame the blade on the cheek.
      slug: "luxury-dermaplaning-treatment",
      desc: s.skincareDesc,
      objectPosition: "center 50%",
    },
    {
      key: "hydrafacial",
      tone: "ocean",
      slug: "signature-hydrafacial",
      desc: s.bodyDesc,
      objectPosition: "center 76%",
    },
  ];

  return (
    <section className="mx-auto max-w-[88rem] px-5 py-14 lg:px-8 lg:py-28">
      <div className="max-w-2xl">
        <Reveal>
          <p className="eyebrow">{dict.nav.treatments}</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="font-display mt-4 text-4xl leading-[1.02] sm:text-5xl md:text-6xl">
            {s.title}
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-stone">
            {s.subtitle}
          </p>
        </Reveal>
      </div>

      <div className="mt-10 border-t border-line lg:mt-14">
        {rows.map((row, i) => {
          const href = `/${locale}/treatments#${row.key}`;
          const label = loc(treatmentCategoryLabels[row.key], locale);

          return (
            <Reveal
              key={row.key}
              className="border-b border-line py-9 lg:py-14"
            >
              <div className="grid items-center gap-7 md:grid-cols-2 md:gap-12 lg:gap-16">
                <Link
                  href={href}
                  aria-label={label}
                  className={cn(
                    "group block",
                    i % 2 === 1 && "md:order-2",
                  )}
                >
                  <Placeholder
                    tone={row.tone}
                    variant="scene"
                    kind="scene"
                    src={treatmentImage(row.slug)}
                    alt={label}
                    sizes="(max-width: 768px) 100vw, 45vw"
                    objectPosition={row.objectPosition}
                    className="transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)]:group-hover:scale-[1.02]"
                  />
                </Link>

                <div
                  className={cn(
                    "md:px-4 lg:px-8",
                    i % 2 === 1 && "md:order-1",
                  )}
                >
                  <span className="font-mono text-xs tracking-[0.18em] text-gold-ink">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-display mt-3 text-3xl leading-[1.05] sm:text-4xl lg:text-5xl">
                    <Link
                      href={href}
                      className="transition-colors duration-200 hover:text-gold-ink"
                    >
                      {label}
                    </Link>
                  </h3>
                  <p className="mt-4 max-w-md text-sm leading-relaxed text-stone">
                    {row.desc}
                  </p>
                  <Link
                    href={href}
                    className="mt-6 inline-flex items-center gap-2 text-[0.7rem] uppercase tracking-[0.14em] text-gold-ink transition-opacity duration-200 hover:opacity-75"
                  >
                    {s.cta}
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>

      <div className="mt-8 flex justify-end">
        <Link
          href={`/${locale}/treatments`}
          className="link-underline inline-flex items-center gap-2 text-[0.7rem] uppercase tracking-[0.14em] text-obsidian transition-colors hover:text-gold-ink"
        >
          {dict.treatment.viewAll}
        </Link>
      </div>
    </section>
  );
}
