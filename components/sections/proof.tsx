import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BEFORE_AFTER } from "@/lib/images";
import { getRatingSummary, getReviews } from "@/lib/data";
import { loc } from "@/lib/utils";
import { CountUp } from "@/components/ui/count-up";
import { Reveal } from "@/components/ui/reveal";
import { Stars } from "@/components/ui/stars";
import { BeforeAfterCarousel } from "./before-after-carousel";
import type { Dictionary, Locale } from "@/lib/i18n";

export function Proof({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const h = dict.home;
  const b = dict.beforeAfter;
  const r = dict.reviews;
  const review = getReviews()[0];
  const summary = getRatingSummary();

  return (
    <section className="border-t border-line bg-cream">
      <div className="mx-auto grid max-w-[88rem] gap-14 px-5 py-16 lg:grid-cols-[1.08fr_0.92fr] lg:gap-20 lg:px-8 lg:py-28">
        <div>
          <Reveal>
            <h2 className="font-display max-w-[14ch] text-4xl leading-[0.98] tracking-[-0.02em] sm:text-5xl md:text-6xl">
              {h.proofTitle}
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-stone">
              {h.proofBody}
            </p>
          </Reveal>

          <Reveal delay={0.08} className="mt-10">
            <BeforeAfterCarousel
              pairs={BEFORE_AFTER}
              beforeLabel={b.before}
              afterLabel={b.after}
              prevLabel={b.prev}
              nextLabel={b.next}
            />
          </Reveal>

          <p className="mt-6 text-xs leading-relaxed text-stone-light">{b.disclaimer}</p>
        </div>

        <Reveal
          delay={0.12}
          className="flex flex-col justify-center border-t border-line pt-10 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0"
        >
          <div className="flex items-end gap-5">
            <span className="font-display text-7xl leading-none text-gold-ink">
              <CountUp value={summary.rating} decimals={1} />
            </span>
            <span className="pb-2">
              <Stars rating={5} size={18} />
              <span className="mt-1.5 block text-sm text-stone">
                <CountUp value={summary.total} /> {r.countLabel}
              </span>
            </span>
          </div>

          {review && (
            <figure className="mt-9">
              <blockquote className="font-display text-2xl leading-snug text-obsidian/90 md:text-3xl">
                “{loc(review.text, locale)}”
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-stone">
                <span>{review.author}</span>
                <span className="h-1 w-1 rounded-full bg-gold" aria-hidden="true" />
                <span>{r.verified}</span>
              </figcaption>
            </figure>
          )}

          <Link
            href={summary.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-9 inline-flex w-fit items-center gap-2 border-b border-gold pb-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-gold-ink transition-colors hover:text-obsidian"
          >
            {h.proofReviews}
            <ArrowUpRight
              size={14}
              className="transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
