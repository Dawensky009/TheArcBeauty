import Image from "next/image";
import { SectionHeader } from "@/components/ui/section-header";
import { Reveal } from "@/components/ui/reveal";
import { BEFORE_AFTER } from "@/lib/images";
import { cn } from "@/lib/utils";
import type { Dictionary, Locale } from "@/lib/i18n";

/**
 * Before / after — real client results, shown as labelled pairs.
 * (Side-by-side rather than a drag-slider: the shots are handheld at
 * slightly different angles, so a slider would read as misaligned.)
 */
export function BeforeAfter({ dict }: { locale: Locale; dict: Dictionary }) {
  const b = dict.beforeAfter;

  return (
    <section className="py-14 lg:py-28">
      <div className="mx-auto max-w-[88rem] px-5 lg:px-8">
        <SectionHeader eyebrow={b.eyebrow} title={b.title} subtitle={b.subtitle} />

        <div className="mt-10 grid gap-5 md:grid-cols-3 lg:mt-14 lg:gap-6">
          {BEFORE_AFTER.map((pair, i) => (
            <Reveal key={pair.before} delay={i * 0.06}>
              <figure className="overflow-hidden rounded-card bg-ivory p-2 shadow-soft ring-1 ring-inset ring-line">
                <div className="grid grid-cols-2 gap-1.5">
                  {(
                    [
                      ["before", pair.before, b.before],
                      ["after", pair.after, b.after],
                    ] as const
                  ).map(([kind, src, label]) => (
                    <div key={kind} className="relative aspect-[3/4] overflow-hidden rounded-xl">
                      <Image
                        src={src}
                        alt={label}
                        fill
                        sizes="(max-width: 768px) 45vw, 18vw"
                        className="object-cover"
                      />
                      <span
                        className={cn(
                          "absolute left-2 top-2 rounded-pill px-2.5 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.12em] backdrop-blur-sm",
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
                <figcaption className="sr-only">
                  {b.before} / {b.after} — {i + 1}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <p className="mt-8 text-center text-xs text-stone-light">{b.disclaimer}</p>
      </div>
    </section>
  );
}
