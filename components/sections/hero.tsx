import Link from "next/link";
import { HeroMedia } from "./hero-media";
import { cn } from "@/lib/utils";
import type { Dictionary, Locale } from "@/lib/i18n";

/**
 * Home hero: the studio's own film, full frame.
 *
 * The footage is colour-graded warm and lit like the room at dusk so the
 * white-walled studio sits inside the brand palette instead of glaring
 * against it. The copy is plain and direct: the exact headline opens the
 * block, followed by the subtitle, Book then Explore, and the client's
 * values line as a sentence. No kicker, no icons, no entrance animation,
 * no glass: the film and its scrims do the work.
 */
export function Hero({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const h = dict.hero;
  const isEs = locale === "es";

  return (
    <section className="relative -mt-20 min-h-[100svh] w-full overflow-hidden bg-obsidian">
      {/* full-bleed studio footage (poster frame under reduced motion) */}
      <HeroMedia
        alt={h.studioCaption}
        pauseLabel={h.videoPause}
        playLabel={h.videoPlay}
        controlClassName="bottom-5 right-5 sm:bottom-7 sm:right-8 lg:bottom-8 lg:right-10"
      />

      {/* warm grade: unifies the fluorescent studio with the espresso palette */}
      <div className="pointer-events-none absolute inset-0 bg-[#c9822e]/20 mix-blend-multiply" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#1b1108]/38 via-transparent to-[#1b1108]/50" />

      {/* legibility scrims: full-frame wash on phones, deeper left wash from 640px up */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#1b1108]/82 via-[#1b1108]/58 to-[#1b1108]/78 sm:hidden" />
      <div className="absolute inset-0 hidden bg-gradient-to-r from-[#1b1108]/92 via-[#1b1108]/62 to-[#1b1108]/40 sm:block" />
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#1b1108]/72 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#1b1108]/70 via-[#1b1108]/22 to-transparent" />

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-[100rem] flex-col px-5 pb-[4.5rem] pt-24 sm:px-8 sm:pb-6 lg:px-14 lg:pb-10 lg:pt-28">
        {/* headline */}
        <div className="my-auto max-w-4xl py-3 sm:py-5 [@media(max-height:700px)]:py-1.5">
          <h1
            className={cn(
              "font-display max-w-[16ch] text-balance leading-[0.93] tracking-[-0.03em] text-cream",
              isEs
                ? "text-[clamp(2.2rem,4.2vw,3.9rem)]"
                : "text-[clamp(2.35rem,5.4vw,5rem)]",
            )}
          >
            {h.title}
          </h1>

          <p className="mt-5 max-w-[34rem] text-pretty text-[0.95rem] leading-relaxed text-cream/90 sm:mt-6 sm:text-lg [@media(max-height:700px)]:mt-4">
            {h.subtitle}
          </p>

          {/* CTAs: book first, treatments second */}
          <div className="mt-7 flex flex-col gap-2.5 sm:mt-9 sm:flex-row sm:items-center sm:gap-3 [@media(max-height:700px)]:mt-5">
            <Link
              href={`/${locale}/book`}
              className="inline-flex items-center justify-center rounded-pill bg-gold px-7 py-3.5 text-[0.95rem] font-semibold text-obsidian transition-colors duration-200 hover:bg-gold-bright focus-visible:outline-cream active:bg-gold sm:px-8 sm:py-4"
            >
              {h.bookCta}
            </Link>
            <Link
              href={`/${locale}/treatments`}
              className="inline-flex items-center justify-center rounded-pill px-6 py-3.5 text-[0.95rem] font-semibold text-cream ring-1 ring-inset ring-cream/45 transition-colors duration-200 hover:bg-cream/10 hover:ring-cream/75 focus-visible:outline-cream active:bg-cream/15 sm:px-7 sm:py-4"
            >
              {h.cta}
            </Link>
          </div>

          <p className="mt-5 max-w-xl text-[0.9375rem] leading-relaxed text-cream/80 sm:mt-7 [@media(max-height:700px)]:mt-4">
            {h.values}
          </p>
        </div>
      </div>
    </section>
  );
}
