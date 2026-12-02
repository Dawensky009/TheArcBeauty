import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getTreatment, type Treatment } from "@/lib/data";
import { treatmentDuration, treatmentPrice } from "@/lib/treatment-display";
import { loc } from "@/lib/utils";
import { Reveal } from "@/components/ui/reveal";
import type { Dictionary, Locale } from "@/lib/i18n";

const FEATURED = ["gold-facial", "diamond-facial", "signature-hydrafacial"];

export function SignatureTreatments({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const h = dict.home;
  const treatments = FEATURED.map((slug) => getTreatment(slug)).filter(
    (treatment): treatment is Treatment => Boolean(treatment),
  );

  return (
    <section className="border-t border-line bg-cream-deep">
      <div className="mx-auto max-w-[88rem] px-5 py-16 lg:px-8 lg:py-28">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <h2 className="font-display text-4xl leading-[1.0] tracking-[-0.02em] sm:text-5xl md:text-6xl">
              {h.treatmentsTitle}
            </h2>
          </Reveal>
          <Reveal delay={0.06}>
            <p className="max-w-md text-base leading-relaxed text-stone">
              {h.treatmentsBody}
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mt-12 border-t border-line">
          {treatments.map((treatment, i) => (
            <Link
              key={treatment.slug}
              href={`/${locale}/treatments/${treatment.slug}`}
              className="group grid grid-cols-[2rem_1fr_auto] items-center gap-x-4 border-b border-line py-6 transition-colors duration-300 hover:bg-silk/45 sm:grid-cols-[3rem_1fr_auto_auto] sm:gap-x-6 lg:px-2"
            >
              <span className="font-mono text-xs text-gold-ink">0{i + 1}</span>

              <span className="min-w-0">
                <span className="font-display block text-2xl leading-tight text-obsidian transition-colors duration-300 group-hover:text-gold-ink sm:text-3xl">
                  {loc(treatment.name, locale)}
                </span>
                <span className="mt-1 block text-sm text-stone">
                  {loc(treatment.tagline, locale)}
                  <span className="sm:hidden">
                    {" · "}
                    {treatmentDuration(treatment, locale)}
                  </span>
                </span>
              </span>

              <span className="hidden text-right text-sm text-stone sm:block">
                {treatmentDuration(treatment, locale)}
              </span>

              <span className="flex items-center gap-5 text-right">
                <span className="text-sm font-medium text-obsidian">
                  {treatmentPrice(treatment, locale)}
                </span>
                <ArrowUpRight
                  size={17}
                  className="shrink-0 text-gold-ink transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </span>
            </Link>
          ))}
        </Reveal>

        <div className="mt-9 flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs text-stone-light">{h.pricesNote}</p>
          <Link
            href={`/${locale}/treatments`}
            className="group inline-flex items-center gap-2 border-b border-gold pb-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-gold-ink transition-colors hover:text-obsidian"
          >
            {dict.treatment.viewAll}
            <ArrowUpRight
              size={14}
              className="transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
