"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useReducedMotion } from "motion/react";
import { SectionHeader } from "@/components/ui/section-header";
import { Reveal } from "@/components/ui/reveal";
import { BEFORE_AFTER } from "@/lib/images";
import { cn } from "@/lib/utils";
import type { Dictionary, Locale } from "@/lib/i18n";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Before / after: real client results, one matched pair at a time, large
 * enough to read. Side-by-side rather than a drag slider, because the shots
 * are handheld at slightly different angles. Stacks on narrow screens so each
 * photo keeps its width. Every pair loads eagerly at low priority, so
 * switching tabs never shows an empty frame.
 */
export function BeforeAfter({ dict }: { locale: Locale; dict: Dictionary }) {
  const b = dict.beforeAfter;
  const pairs = BEFORE_AFTER;
  const n = pairs.length;

  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();
  const touchX = useRef<number | null>(null);

  const go = useCallback((d: number) => setIndex((p) => (p + d + n) % n), [n]);

  const onTouchStart = (e: React.TouchEvent) => {
    touchX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    if (Math.abs(dx) > 45) go(dx < 0 ? 1 : -1);
    touchX.current = null;
  };
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(-1);
    }
    if (e.key === "ArrowRight") {
      e.preventDefault();
      go(1);
    }
  };

  return (
    <section className="bg-cream-deep py-16 lg:py-24">
      <div className="mx-auto max-w-[88rem] px-5 lg:px-8">
        <div className="flex flex-col gap-7 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeader
            align="left"
            eyebrow={b.eyebrow}
            title={b.title}
            subtitle={b.subtitle}
          />

          <div className="flex items-center gap-3 sm:pb-1">
            <span className="mr-1 font-mono text-[0.7rem] tracking-[0.14em] text-obsidian">
              {pad(index + 1)}
              <span className="text-stone-light"> / {pad(n)}</span>
            </span>
            <button
              onClick={() => go(-1)}
              aria-label={b.prev}
              className="grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-line-strong bg-cream/80 text-obsidian transition-colors duration-200 hover:border-gold hover:bg-gold active:scale-95"
            >
              <ArrowLeft size={17} />
            </button>
            <button
              onClick={() => go(1)}
              aria-label={b.next}
              className="grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-line-strong bg-cream/80 text-obsidian transition-colors duration-200 hover:border-gold hover:bg-gold active:scale-95"
            >
              <ArrowRight size={17} />
            </button>
          </div>
        </div>

        <Reveal className="mt-8 lg:mt-10">
          <div className="relative">
            <div
              className="overflow-hidden rounded-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60"
              onTouchStart={onTouchStart}
              onTouchEnd={onTouchEnd}
              onKeyDown={onKeyDown}
              tabIndex={0}
              role="group"
              aria-roledescription="carousel"
            >
              <div
                className={cn(
                  "flex",
                  !reduce &&
                    "transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)]",
                )}
                style={{ transform: `translate3d(-${index * 100}%, 0, 0)` }}
              >
                {pairs.map((pair, i) => (
                  <div
                    key={pair.before}
                    className="w-full shrink-0"
                    aria-hidden={i !== index}
                  >
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <figure className="relative aspect-[4/3] overflow-hidden rounded-card bg-silk">
                        <Image
                          src={pair.before}
                          alt={`${b.before} ${i + 1}`}
                          fill
                          priority={i === 0}
                          loading={i === 0 ? undefined : "eager"}
                          fetchPriority={i === 0 ? undefined : "low"}
                          sizes="(max-width: 640px) 100vw, 45vw"
                          className="object-cover"
                        />
                        <span className="absolute left-3 top-3 rounded-pill bg-cream/90 px-3 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-obsidian ring-1 ring-inset ring-line backdrop-blur-sm">
                          {b.before}
                        </span>
                      </figure>

                      <figure className="relative aspect-[4/3] overflow-hidden rounded-card bg-silk">
                        <Image
                          src={pair.after}
                          alt={`${b.after} ${i + 1}`}
                          fill
                          priority={i === 0}
                          loading={i === 0 ? undefined : "eager"}
                          fetchPriority={i === 0 ? undefined : "low"}
                          sizes="(max-width: 640px) 100vw, 45vw"
                          className="object-cover"
                        />
                        <span className="absolute left-3 top-3 rounded-pill bg-gold px-3 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-obsidian">
                          {b.after}
                        </span>
                      </figure>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* seam marker between the two frames */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 hidden h-10 w-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-gold text-obsidian shadow-soft sm:grid"
            >
              <ArrowRight size={16} />
            </span>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
            <div className="flex items-center gap-1">
              {pairs.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  aria-label={`${i + 1} / ${n}`}
                  aria-current={i === index}
                  className="group relative grid h-9 cursor-pointer place-items-center px-2.5"
                >
                  <span
                    className={cn(
                      "font-mono text-[0.7rem] tracking-[0.12em] transition-colors duration-200",
                      i === index
                        ? "text-obsidian"
                        : "text-stone-light group-hover:text-obsidian",
                    )}
                  >
                    {pad(i + 1)}
                  </span>
                  <span
                    className={cn(
                      "absolute inset-x-1 bottom-0 h-[2px] rounded-full transition-colors duration-200",
                      i === index ? "bg-gold" : "bg-transparent",
                    )}
                  />
                </button>
              ))}
            </div>

            <p className="text-xs text-stone-light">{b.disclaimer}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
