import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { HeroMedia } from "./hero-media";
import { cn } from "@/lib/utils";
import type { Dictionary, Locale } from "@/lib/i18n";

/**
 * Home hero: the studio's own film, full frame.
 *
 * With the old quick-navigation cards gone, the film carries the whole
 * viewport and the copy block sits optically centred inside it. Book is the
 * primary action and stays inside the first viewport on phones, with Explore
 * as the quiet second step. The pause control lives in the media component.
 */
export function Hero({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const h = dict.hero;
  const isEs = locale === "es";
  const values = h.values
    .split("·")
    .map((value) => value.trim())
    .filter(Boolean);

  return (
    <section className="relative -mt-20 min-h-[100svh] w-full overflow-hidden bg-obsidian">
      {/* full-bleed studio footage (poster frame under reduced motion) */}
      <HeroMedia
        alt={`${h.studioCaption} · ${h.eyebrow}`}
        pauseLabel={h.videoPause}
        playLabel={h.videoPlay}
        controlClassName="bottom-5 right-5 sm:bottom-auto sm:right-8 sm:top-24 lg:right-14 lg:top-28"
      />

      {/* legibility scrims, warm and tuned for AA contrast under the headline */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#28190d]/88 via-[#28190d]/42 to-[#28190d]/8" />
      <div className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-[#1b1108]/75 via-[#1b1108]/35 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#1b1108]/55 via-[#1b1108]/12 to-transparent" />

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-[100rem] flex-col px-5 pb-5 pt-24 sm:px-8 sm:pb-6 lg:px-14 lg:pb-10 lg:pt-28">
        {/* headline */}
        <div className="stagger my-auto max-w-3xl py-3 sm:py-5 [@media(max-height:700px)]:py-1.5">
          <p className="flex items-center gap-3.5 text-[0.72rem] font-semibold uppercase tracking-[0.34em] text-gold-bright [text-shadow:0_2px_14px_rgba(20,12,6,0.9)]">
            <span className="h-px w-9 bg-gold-bright/55" />
            {h.eyebrow}
          </p>

          <h1
            className={cn(
              "font-display mt-4 max-w-[16ch] text-balance leading-[0.94] tracking-[-0.02em] text-cream [text-shadow:0_2px_50px_rgba(20,12,6,0.5)] sm:mt-6",
              isEs
                ? "text-[clamp(2.2rem,4vw,3.6rem)]"
                : "text-[clamp(2.35rem,5vw,4.6rem)]",
            )}
          >
            {h.title}
          </h1>

          <p className="mt-4 max-w-md text-[0.95rem] leading-snug text-cream/85 [text-shadow:0_1px_14px_rgba(20,12,6,0.55)] sm:mt-7 sm:text-lg sm:leading-relaxed">
            {h.subtitle}
          </p>

          {/* CTAs: book first, treatments second */}
          <div className="mt-6 flex flex-col gap-2 sm:mt-10 sm:flex-row sm:items-center sm:gap-4">
            <Link
              href={`/${locale}/book`}
              className="group inline-flex items-center justify-center gap-2.5 rounded-pill bg-gold px-9 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-obsidian shadow-[0_18px_46px_-18px_rgba(20,12,6,0.7)] transition-[transform,background-color,box-shadow] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-0.5 hover:bg-gold-bright hover:shadow-[0_28px_64px_-22px_rgba(20,12,6,0.85)] active:translate-y-0 active:scale-[0.98] sm:py-4"
            >
              {h.bookCta}
              <ArrowRight
                size={15}
                className="transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-1"
              />
            </Link>
            <Link
              href={`/${locale}/treatments`}
              className="inline-flex items-center justify-center gap-2 rounded-pill px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-cream ring-1 ring-inset ring-cream/40 backdrop-blur-sm transition-[background-color,box-shadow] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] hover:bg-cream/10 hover:ring-cream/75 sm:py-4"
            >
              {h.cta}
              <ArrowUpRight size={14} />
            </Link>
          </div>

          <p className="mt-5 max-w-2xl text-[0.65rem] font-semibold uppercase leading-normal tracking-[0.2em] text-cream/80 [text-shadow:0_1px_14px_rgba(20,12,6,0.6)] sm:mt-8 sm:text-[0.7rem] sm:tracking-[0.24em]">
            <span className="sr-only">{h.values}</span>
            <span
              aria-hidden="true"
              className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5"
            >
              {values.map((value, index) => (
                <span key={value} className="inline-flex items-center gap-2.5">
                  {value}
                  {index < values.length - 1 && (
                    <span className="h-1 w-1 rounded-full bg-gold-bright" />
                  )}
                </span>
              ))}
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
