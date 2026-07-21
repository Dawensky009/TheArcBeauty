"use client";

import Image from "next/image";
import { useState, useRef, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

interface Pair {
  before: string;
  after: string;
}

/**
 * Before / after carousel — one matched pair at a time, swipeable.
 * Keeps the section compact instead of stacking every pair.
 */
export function BeforeAfterCarousel({
  pairs,
  beforeLabel,
  afterLabel,
  prevLabel,
  nextLabel,
}: {
  pairs: Pair[];
  beforeLabel: string;
  afterLabel: string;
  prevLabel: string;
  nextLabel: string;
}) {
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();
  const touchX = useRef<number | null>(null);
  const n = pairs.length;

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

  return (
    <div className="mx-auto max-w-3xl">
      {/* viewport */}
      <div
        className="relative overflow-hidden rounded-card"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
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
            <div key={pair.before} className="w-full shrink-0 px-0.5">
              <div className="grid grid-cols-2 gap-2 rounded-card bg-ivory p-2 shadow-soft ring-1 ring-inset ring-line">
                {(
                  [
                    ["before", pair.before, beforeLabel],
                    ["after", pair.after, afterLabel],
                  ] as const
                ).map(([kind, src, label]) => (
                  <div key={kind} className="relative aspect-[3/4] overflow-hidden rounded-xl">
                    <Image
                      src={src}
                      alt={`${label} — ${i + 1}`}
                      fill
                      priority={i === 0}
                      sizes="(max-width: 768px) 45vw, 340px"
                      className="object-cover"
                    />
                    <span
                      className={cn(
                        "absolute left-2.5 top-2.5 rounded-pill px-3 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.12em] backdrop-blur-sm",
                        kind === "after"
                          ? "bg-gold text-obsidian"
                          : "bg-obsidian/65 text-cream",
                      )}
                    >
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* arrows */}
        <button
          onClick={() => go(-1)}
          aria-label={prevLabel}
          className="glass absolute left-3 top-1/2 grid h-11 w-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full text-obsidian transition-colors duration-200 hover:text-gold-ink active:scale-95"
        >
          <ChevronLeft size={18} />
        </button>
        <button
          onClick={() => go(1)}
          aria-label={nextLabel}
          className="glass absolute right-3 top-1/2 grid h-11 w-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full text-obsidian transition-colors duration-200 hover:text-gold-ink active:scale-95"
        >
          <ChevronRight size={18} />
        </button>
      </div>

      {/* dots */}
      <div className="mt-5 flex items-center justify-center gap-2">
        {pairs.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            aria-label={`${i + 1} / ${n}`}
            aria-current={i === index}
            className="grid h-11 w-6 cursor-pointer place-items-center"
          >
            <span
              className={cn(
                "block h-1.5 rounded-full transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)]",
                i === index ? "w-6 bg-gold-ink" : "w-1.5 bg-obsidian/25",
              )}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
