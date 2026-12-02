import Link from "next/link";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { getSettings } from "@/lib/data";
import type { Dictionary, Locale } from "@/lib/i18n";

export function ClosingCta({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const h = dict.home;
  const s = getSettings();

  return (
    <section className="border-t border-line bg-silk">
      <div className="mx-auto grid max-w-[88rem] gap-10 px-5 py-16 lg:grid-cols-[1.25fr_0.75fr] lg:items-end lg:gap-20 lg:px-8 lg:py-24">
        <Reveal>
          <h2 className="font-display max-w-[13ch] text-5xl leading-[0.96] tracking-[-0.02em] sm:text-6xl md:text-7xl">
            {h.ctaTitle}
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-stone">
            {h.ctaBody}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <ButtonLink href={`/${locale}/book`} size="lg">
              {h.ctaBook}
            </ButtonLink>
            <a
              href={s.phoneHref}
              className="inline-flex items-center gap-2 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-obsidian transition-colors hover:text-gold-ink"
            >
              <Phone size={14} className="text-gold-ink" />
              {h.ctaCall}
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.06} className="lg:pb-2">
          <address className="space-y-4 border-t border-line pt-6 text-sm not-italic text-stone lg:border-t-0 lg:pt-0">
            <p className="flex items-start gap-2.5">
              <MapPin size={16} className="mt-0.5 shrink-0 text-gold-ink" />
              <span>{s.address}</span>
            </p>
            <p className="flex items-center gap-2.5">
              <Phone size={16} className="shrink-0 text-gold-ink" />
              <a href={s.phoneHref} className="transition-colors hover:text-obsidian">
                {s.phone}
              </a>
            </p>
            <Link
              href={`/${locale}/maison`}
              className="inline-flex items-center gap-1 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-gold-ink transition-colors hover:text-obsidian"
            >
              {dict.nav.maison}
              <ArrowUpRight size={14} />
            </Link>
          </address>
        </Reveal>
      </div>
    </section>
  );
}
