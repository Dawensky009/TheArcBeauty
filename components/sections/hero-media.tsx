"use client";

import Image from "next/image";
import { useReducedMotion } from "motion/react";
import { HERO_VIDEO, HERO_POSTER } from "@/lib/images";

/**
 * Full-bleed hero background: the studio's own footage, muted + looping.
 * Under prefers-reduced-motion we render the poster frame instead, so the
 * hero never animates for motion-sensitive visitors.
 */
export function HeroMedia({ alt }: { alt: string }) {
  const reduce = useReducedMotion();

  if (reduce) {
    return (
      <Image
        src={HERO_POSTER}
        alt={alt}
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
    );
  }

  return (
    <video
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      poster={HERO_POSTER}
      aria-label={alt}
      className="absolute inset-0 h-full w-full object-cover object-center"
    >
      <source src={HERO_VIDEO} type="video/mp4" />
    </video>
  );
}
