import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { HeroMedia } from "./hero-media";
import { cn } from "@/lib/utils";
import type { Dictionary, Locale } from "@/lib/i18n";

/** The three brand values, set as a tracked-caps line. No separators to dangle
 *  at a line break; the gap between items carries the pause instead. */
function ValuesLine({ values, className }: { values: string[]; className?: string }) {
  return (
    <p
      className={cn(
        "flex flex-wrap gap-x-3 gap-y-1 text-[0.7rem] font-semibold uppercase leading-relaxed tracking-[0.16em] text-stone",
        className,
      )}
    >
      {values.map((value) => (
        <span key={value}>{value}</span>
      ))}
    </p>
  );
}

/**
 * Home hero · The Consulting Room.
 *
 * The page is a private practice seen once: an ivory wall with Patricia's brass
 * plaque, the exact client headline set into it, a letterpress appointment card
 * as the primary action, and the studio video seen through a tall arched brass
 * doorway. The doorway opens once on load; nothing loops decoratively.
 */
export function Hero({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const h = dict.hero;
  const values = h.values
    .split("·")
    .map((value) => value.trim())
    .filter(Boolean);

  return (
    <section className="relative -mt-16 overflow-hidden bg-cream">
      {/* ivory wall: a soft mustard bloom and the hairline where wall meets room */}
      <div className="halo-gold pointer-events-none absolute -left-48 top-4 h-[42rem] w-[42rem] opacity-70" />
      <div className="pointer-events-none absolute bottom-0 left-[41%] top-16 hidden w-px bg-line lg:block" />

      <div className="relative mx-auto grid min-h-[100svh] max-w-[100rem] grid-cols-1 gap-6 px-5 pb-10 pt-20 sm:gap-8 sm:px-8 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:items-center lg:gap-14 lg:px-14 lg:pb-12 lg:pt-28">
        {/* ---------- left: the practice wall ---------- */}
        <div className="max-w-xl">
          {/* brass plaque: practice, practitioner, credential */}
          <div className="brass relative inline-flex items-center gap-3 rounded-[3px] px-4 py-2.5 ring-1 ring-inset ring-[#7d611c]/50 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.3),inset_0_1px_0_rgba(255,255,255,0.5),inset_0_-1px_0_rgba(74,53,12,0.22),0_2px_6px_-2px_rgba(44,27,16,0.3)]">
            <span className="flex flex-col leading-tight">
              <span className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-[#1f1403] [text-shadow:0_1px_0_rgba(255,255,255,0.35)]">
                {h.eyebrow}
              </span>
              <span className="mt-1 font-serif text-[1.05rem] leading-none text-obsidian [text-shadow:0_1px_0_rgba(255,255,255,0.4)]">
                {h.plaqueName}
              </span>
              <span className="mt-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-[#1f1403] [text-shadow:0_1px_0_rgba(255,255,255,0.35)]">
                {h.plaqueRole}
              </span>
            </span>
          </div>

          <h1 className="mt-6 font-display text-[clamp(2.15rem,4vw,3.9rem)] font-medium leading-[1] tracking-[-0.03em] text-obsidian">
            {h.title}
          </h1>

          <p className="mt-4 max-w-md text-[0.95rem] leading-relaxed text-stone sm:text-[1.05rem]">
            {h.subtitle}
          </p>

          {/* appointment card: letterpress stock, squared, no drop shadow */}
          <div className="mt-6 max-w-md border border-line bg-ivory [border-radius:3px]">
            <div className="h-[3px] bg-gold" aria-hidden="true" />
            <div className="p-4 sm:p-6">
              <div className="flex items-baseline justify-between gap-3">
                <p className="eyebrow">{h.visitLabel}</p>
                <span className="font-display text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-gold-ink">
                  No. 01
                </span>
              </div>
              <h2 className="mt-2 font-display text-lg leading-snug tracking-[-0.01em] text-obsidian sm:text-xl">
                {h.visitTitle}
              </h2>
              <p className="mt-1 text-sm leading-snug text-stone">{h.visitMeta}</p>

              <div className="mt-4 h-px bg-line" aria-hidden="true" />

              <div className="mt-4 flex flex-col gap-2.5">
                <Link
                  href={`/${locale}/book`}
                  className="group inline-flex w-full items-center justify-center gap-2.5 border border-[#a8842a] bg-gold px-6 py-3.5 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-obsidian [border-radius:2px] transition-colors duration-200 hover:bg-gold-bright"
                >
                  {h.bookCta}
                  <ArrowRight
                    size={15}
                    className="transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-1"
                  />
                </Link>
                <Link
                  href={`/${locale}/treatments`}
                  className="group inline-flex w-full items-center justify-center gap-1.5 px-2 py-2 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-obsidian transition-colors duration-200 hover:text-gold-ink"
                >
                  {h.cta}
                  <ArrowUpRight
                    size={14}
                    className="transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </Link>
              </div>
            </div>
          </div>

          <ValuesLine values={values} className="mt-5 hidden lg:flex" />
        </div>

        {/* ---------- right: the arched doorway ---------- */}
        <div className="relative">
          <div className="door-open relative mx-auto w-full max-w-[46rem] lg:max-w-none">
            <div className="arch-window brass relative p-2 ring-1 ring-[#7d611c]/40 shadow-[0_30px_60px_-45px_rgba(44,27,16,0.6)] sm:p-2.5">
              <div className="arch-window relative h-[34svh] w-full overflow-hidden bg-cream-deep ring-1 ring-inset ring-[#2c1b10]/25 sm:h-[46svh] lg:h-[74svh]">
                <HeroMedia
                  alt={`${h.studioCaption} · The Arc Beauty Services`}
                  pauseLabel={h.videoPause}
                  playLabel={h.videoPlay}
                />

                {/* warm grade + soft vignette, so the footage sits in the ivory room */}
                <div
                  className="pointer-events-none absolute inset-0 bg-[#c3a033]/10 mix-blend-multiply"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2c1b10]/22 via-transparent to-transparent"
                  aria-hidden="true"
                />

                {/* live caption: top on mobile so it lands above the fold */}
                <div className="absolute left-3 top-3 inline-flex items-center gap-2 bg-cream/95 px-3 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-obsidian [border-radius:2px] shadow-soft lg:bottom-4 lg:left-4 lg:top-auto">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-gold"
                    aria-hidden="true"
                  />
                  {h.studioCaption}
                </div>
              </div>
            </div>
          </div>
        </div>

        <ValuesLine values={values} className="lg:hidden" />
      </div>
    </section>
  );
}
