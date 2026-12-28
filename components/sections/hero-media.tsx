"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { HERO_VIDEO, HERO_POSTER } from "@/lib/images";
import { cn } from "@/lib/utils";

/**
 * The studio's own footage, full frame.
 *
 * Motion rules:
 * - No autoplay attribute. The video starts only when it is at least a quarter
 *   in view, so a below-fold hero does not download 4.5MB for nothing.
 * - Under prefers-reduced-motion the video is paused and never started; the
 *   poster image is shown instead.
 * - A keyboard-accessible pause/play control satisfies WCAG 2.2.2.
 *
 * Both media elements are always rendered, so server and client markup match.
 */
export function HeroMedia({
  alt,
  pauseLabel,
  playLabel,
  controlClassName,
}: {
  alt: string;
  pauseLabel: string;
  playLabel: string;
  controlClassName?: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const manual = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.pause();
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!manual.current) {
            video
              .play()
              .then(() => setPlaying(true))
              .catch(() => {});
          }
        } else {
          video.pause();
          setPlaying(false);
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    manual.current = true;
    if (video.paused) {
      video
        .play()
        .then(() => setPlaying(true))
        .catch(() => {});
    } else {
      video.pause();
      setPlaying(false);
    }
  };

  return (
    <>
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        preload="none"
        poster={HERO_POSTER}
        aria-label={alt}
        onError={() => setFailed(true)}
        className={cn(
          "absolute inset-0 h-full w-full object-cover object-center brightness-[0.86] contrast-[1.06] saturate-[0.82] sepia-[0.12] motion-reduce:hidden",
          failed && "hidden",
        )}
      >
        <source src={HERO_VIDEO} type="video/mp4" />
      </video>

      <Image
        src={HERO_POSTER}
        alt={alt}
        fill
        sizes="100vw"
        className={cn(
          "hidden object-cover object-center brightness-[0.86] contrast-[1.06] saturate-[0.82] sepia-[0.12] motion-reduce:block",
          failed && "block",
        )}
      />

      {!failed && (
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? pauseLabel : playLabel}
          className={cn(
            "absolute z-10 grid h-11 w-11 place-items-center rounded-full bg-[#1b1108]/70 text-cream ring-1 ring-inset ring-cream/35 transition-colors duration-200 hover:bg-[#1b1108]/90 hover:ring-cream/70 focus-visible:outline-cream motion-reduce:hidden",
            controlClassName ?? "bottom-2 right-2",
          )}
        >
          {playing ? (
            <Pause size={15} strokeWidth={2} aria-hidden="true" />
          ) : (
            <Play size={15} strokeWidth={2} aria-hidden="true" />
          )}
        </button>
      )}
    </>
  );
}
