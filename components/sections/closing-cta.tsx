import { ButtonLink } from "@/components/ui/button";
import type { Dictionary, Locale } from "@/lib/i18n";

export function ClosingCta({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const c = dict.closing;

  return (
    <section className="px-5 pb-14 lg:px-8 lg:pb-24">
      <div className="relative mx-auto max-w-[88rem] overflow-hidden rounded-card bg-silk px-6 py-12 ring-1 ring-inset ring-line lg:px-14 lg:py-16">
        <div className="halo-gold pointer-events-none absolute inset-0" />

        <div className="relative flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow">{c.eyebrow}</p>
            <h2 className="font-display mt-4 text-4xl leading-[1.02] sm:text-5xl">
              {c.title}
            </h2>
            <p className="mt-4 text-stone">{c.body}</p>
          </div>

          <div className="flex flex-wrap gap-3">
            <ButtonLink href={`/${locale}/book`} size="lg">
              {dict.hero.bookCta}
            </ButtonLink>
            <ButtonLink href={`/${locale}/treatments`} variant="outline" size="lg">
              {dict.hero.cta}
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
