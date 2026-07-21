import { SectionHeader } from "@/components/ui/section-header";
import { Reveal } from "@/components/ui/reveal";
import { BEFORE_AFTER } from "@/lib/images";
import { BeforeAfterCarousel } from "./before-after-carousel";
import type { Dictionary, Locale } from "@/lib/i18n";

/**
 * Before / after — real client results in a compact, swipeable carousel.
 * (Side-by-side pairs rather than a drag-slider: the shots are handheld at
 * slightly different angles, so a slider would read as misaligned.)
 */
export function BeforeAfter({ dict }: { locale: Locale; dict: Dictionary }) {
  const b = dict.beforeAfter;

  return (
    <section className="py-14 lg:py-24">
      <div className="mx-auto max-w-[88rem] px-5 lg:px-8">
        <SectionHeader eyebrow={b.eyebrow} title={b.title} subtitle={b.subtitle} />

        <Reveal className="mt-10 lg:mt-12">
          <BeforeAfterCarousel
            pairs={BEFORE_AFTER}
            beforeLabel={b.before}
            afterLabel={b.after}
            prevLabel={b.prev}
            nextLabel={b.next}
          />
        </Reveal>

        <p className="mt-7 text-center text-xs text-stone-light">{b.disclaimer}</p>
      </div>
    </section>
  );
}
