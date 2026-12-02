import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { HeroMedia } from "./hero-media";
import { cn } from "@/lib/utils";
import type { Dictionary, Locale } from "@/lib/i18n";

/** The three brand values. A marginal column on desktop, one wrapped line on
 *  phones. The gap carries the pause, so no separator can dangle at a break. */
function Values({ values, className }: { values: string[]; className?: string }) {
  return (
    <ul className={cn("flex flex-wrap gap-x-3 gap-y-1", className)}>
      {values.map((value) => (
        <li
          key={value}
          className="text-[0.75rem] font-semibold uppercase leading-relaxed tracking-[0.16em] text-stone"
        >
          {value}
        </li>
      ))}
    </ul>
  );
}

/**
 * Home hero · The Protocol Wall.
 *
 * A clinical poster set on unprinted stock: the exact client headline across
 * the top module, one flat mustard action block, a hairline dividing the
 * measured band, and the studio video as a captioned plate. Nothing is framed,
 * rounded or shadowed. The page is typeset once on load, then holds still.
 */
export function Hero({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const h = dict.hero;
  const isEs = locale === "es";
  const values = h.values
    .split("·")
    .map((value) => value.trim())
    .filter(Boolean);

  return (
    <section className="relative -mt-16 overflow-hidden bg-cream">
      <div className="relative mx-auto flex min-h-[100svh] max-w-[100rem] flex-col px-5 pb-8 pt-20 sm:px-8 lg:px-14 lg:pb-10 lg:pt-24">
        {/* ---------- top module: the headline and the marginal values ---------- */}
        <div className="grid grid-cols-12 items-end gap-x-6">
          <h1
            className={cn(
              "hero-unset col-span-12 text-balance font-display leading-[0.94] tracking-[-0.035em] text-obsidian lg:col-span-9",
              isEs
                ? "max-w-[22ch] text-[clamp(2.05rem,8.6vw,3rem)] lg:text-[clamp(2.9rem,4.6vw,4.4rem)]"
                : "max-w-[15ch] text-[clamp(2.35rem,10.5vw,3.6rem)] lg:text-[clamp(3.4rem,5.6vw,5.5rem)]",
            )}
          >
            {h.title}
          </h1>

          <Values
            values={values}
            className="hero-settle mt-8 hidden [animation-delay:180ms] lg:col-span-3 lg:mt-0 lg:flex lg:flex-col lg:items-end lg:gap-y-1.5 lg:text-right"
          />
        </div>

        {/* ---------- measured band: copy and action left, video plate right ---------- */}
        <div className="relative mt-8 grid grid-cols-12 gap-x-6 border-t border-line pt-5 lg:mt-10 lg:grid-rows-[auto_1fr] lg:gap-x-8 lg:pt-6">
          <div
            className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-px -translate-x-1/2 bg-line lg:block"
            aria-hidden="true"
          />

          <div className="order-1 col-span-12 lg:col-span-6 lg:row-start-1">
            <p className="hero-settle max-w-[46ch] text-[0.95rem] leading-relaxed text-stone [animation-delay:100ms] sm:text-base">
              {h.subtitle}
            </p>

            <div className="hero-settle mt-6 flex flex-col gap-3 [animation-delay:160ms] sm:flex-row sm:items-center sm:gap-6">
              <Link
                href={`/${locale}/book`}
                className="group flex h-14 w-full items-center justify-between gap-6 bg-gold px-5 text-[0.75rem] font-semibold uppercase leading-none tracking-[0.16em] text-obsidian transition-colors duration-200 hover:bg-gold-bright focus-visible:outline-gold-ink sm:w-[19rem]"
              >
                {h.bookCta}
                <ArrowRight
                  size={17}
                  strokeWidth={2}
                  className="shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-1"
                />
              </Link>

              <Link
                href={`/${locale}/treatments`}
                className="group inline-flex min-h-11 w-fit items-center gap-2 text-[0.75rem] font-semibold uppercase leading-none tracking-[0.16em] text-obsidian transition-colors duration-200 hover:text-gold-ink"
              >
                {h.cta}
                <ArrowUpRight
                  size={15}
                  strokeWidth={2}
                  className="shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
            </div>

            <dl className="hero-settle mt-5 grid grid-cols-[auto_1fr] gap-x-5 border-t border-line pt-3 [animation-delay:210ms]">
              <dt className="text-[0.75rem] font-semibold uppercase leading-relaxed tracking-[0.16em] text-gold-ink">
                {h.visitLabel}
              </dt>
              <dd className="text-[0.875rem] leading-snug text-obsidian">
                {h.visitTitle}
                <span className="mt-0.5 block text-stone">{h.visitMeta}</span>
              </dd>
            </dl>
          </div>

          {/* the studio plate: captioned above, pause control on the media */}
          <figure className="hero-settle order-2 col-span-12 mt-6 [animation-delay:120ms] lg:order-none lg:col-span-6 lg:col-start-7 lg:row-span-2 lg:row-start-1 lg:mt-0">
            <figcaption className="flex items-center gap-2 text-[0.75rem] font-semibold uppercase leading-none tracking-[0.16em] text-obsidian">
              <span className="h-2 w-2 shrink-0 bg-gold" aria-hidden="true" />
              {h.studioCaption}
            </figcaption>
            <div className="relative mt-3 aspect-[16/9] w-[calc(100%+2.5rem)] -mx-5 overflow-hidden bg-cream-deep ring-1 ring-inset ring-obsidian/10 sm:w-[calc(100%+4rem)] sm:-mx-8 lg:ml-0 lg:mr-[-3.5rem] lg:w-[calc(100%+3.5rem)]">
              <HeroMedia
                alt={`${h.studioCaption} · The Arc Beauty Services`}
                pauseLabel={h.videoPause}
                playLabel={h.videoPlay}
              />
            </div>
          </figure>

          {/* practice imprint, bottom-aligned with the plate on desktop */}
          <div className="hero-settle order-3 col-span-12 mt-6 flex flex-col [animation-delay:240ms] lg:order-none lg:col-span-6 lg:row-start-2 lg:mt-0 lg:self-end lg:pt-10">
            <Values values={values} className="lg:hidden" />
            <div className="mt-6 lg:mt-0">
              <p className="text-[0.75rem] font-semibold uppercase leading-none tracking-[0.18em] text-gold-ink">
                {h.eyebrow}
              </p>
              <p className="mt-2 text-[0.875rem] leading-snug text-obsidian">
                {h.plaqueName}
                <span className="text-stone">, {h.plaqueRole}</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
