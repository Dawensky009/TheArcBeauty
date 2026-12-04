import Image from "next/image";
import { SectionHeader } from "@/components/ui/section-header";
import { Reveal } from "@/components/ui/reveal";
import { GoogleReviewsButton } from "@/components/ui/google-reviews-button";
import { HAPPY_IMAGES, HAPPY_VIDEO } from "@/lib/images";
import { getSettings } from "@/lib/data";
import type { Dictionary, Locale } from "@/lib/i18n";

/**
 * Happy clients: real photos and a testimonial clip from the studio.
 * The video is click-to-play (poster + controls) so nothing autoplays.
 */
export function HappyCustomers({ dict }: { locale: Locale; dict: Dictionary }) {
  const h = dict.happy;
  const s = getSettings();

  return (
    <section className="bg-cream-deep py-14 lg:py-28">
      <div className="mx-auto max-w-[88rem] px-5 lg:px-8">
        <SectionHeader eyebrow={h.eyebrow} title={h.title} subtitle={h.subtitle} />

        <div className="mt-10 grid gap-5 lg:mt-14 lg:grid-cols-[0.72fr_1.28fr] lg:gap-6">
          {/* testimonial clip */}
          <Reveal>
            <figure className="overflow-hidden rounded-card bg-ivory shadow-soft ring-1 ring-inset ring-line">
              <video
                controls
                playsInline
                preload="none"
                poster="/media/happy/testimonial-poster.jpg"
                className="aspect-[9/16] w-full bg-obsidian/5 object-cover"
              >
                <source src={HAPPY_VIDEO} type="video/mp4" />
              </video>
              <figcaption className="flex items-center justify-between gap-3 px-5 py-4">
                <span className="text-sm text-stone">{h.videoCaption}</span>
              </figcaption>
            </figure>
          </Reveal>

          {/* client photos */}
          <div className="grid grid-cols-2 gap-4 lg:gap-6">
            {HAPPY_IMAGES.map((src, i) => (
              <Reveal key={src} delay={i * 0.06}>
                <div className="group relative aspect-[4/5] overflow-hidden rounded-card shadow-soft ring-1 ring-inset ring-line">
                  <Image
                    src={src}
                    alt={h.photoAlt}
                    fill
                    sizes="(max-width: 1024px) 45vw, 30vw"
                    className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)]:group-hover:scale-[1.05]"
                  />
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mt-10 flex justify-center lg:mt-14">
          <GoogleReviewsButton href={s.mapsUrl} label={h.googleCta} />
        </div>
      </div>
    </section>
  );
}
