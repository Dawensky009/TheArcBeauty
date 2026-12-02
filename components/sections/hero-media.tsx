"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { HERO_VIDEO, HERO_POSTER } from "@/lib/images";
import { cn } from "@/lib/utils";

/**
 * The studio's own footage, set as the hero's photographic plate.
 *
 * Motion rules:
 * - No autoplay attribute. The video starts only when it is at least a quarter
 *   in view, so mobile does not download 4.5MB below the fold.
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
}: {
  alt: string;
  pauseLabel: string;
  playLabel: string;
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
          "absolute inset-0 h-full w-full object-cover object-center motion-reduce:hidden",
          failed && "hidden",
        )}
      >
        <source src={HERO_VIDEO} type="video/mp4" />
      </video>

      <Image
        src={HERO_POSTER}
        alt={alt}
        fill
        sizes="(max-width: 1024px) 100vw, 50vw"
        className={cn(
          "hidden object-cover object-center motion-reduce:block",
          failed && "block",
        )}
      />

      {!failed && (
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? pauseLabel : playLabel}
          className="absolute bottom-2 right-2 z-10 grid h-11 w-11 place-items-center bg-gold text-obsidian transition-colors duration-200 hover:bg-gold-bright focus-visible:outline-cream motion-reduce:hidden"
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
