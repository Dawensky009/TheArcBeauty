import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FOUNDER_IMAGE } from "@/lib/images";
import { Reveal } from "@/components/ui/reveal";
import type { Dictionary, Locale } from "@/lib/i18n";

export function HomeStory({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const h = dict.home;
  const f = dict.founder;

  return (
    <section className="border-t border-line bg-cream">
      <div className="mx-auto grid max-w-[88rem] gap-10 px-5 py-16 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20 lg:px-8 lg:py-28">
        <Reveal>
          <figure>
            <div className="relative aspect-[4/5] overflow-hidden rounded-card bg-silk">
              <Image
                src={FOUNDER_IMAGE}
                alt={f.name}
                fill
                sizes="(max-width: 1024px) 90vw, 36vw"
                className="object-cover object-top"
              />
            </div>
            <figcaption className="mt-4 border-t border-line pt-4 text-[0.7rem] font-semibold uppercase tracking-[0.16em]">
              <span className="block text-stone">{f.name}</span>
              <span className="mt-1 block text-gold-ink">{f.role}</span>
            </figcaption>
          </figure>
        </Reveal>

        <Reveal delay={0.06} className="lg:pt-12">
          <h2 className="font-display max-w-[12ch] text-4xl leading-[0.98] tracking-[-0.02em] sm:text-5xl lg:text-6xl">
            {h.storyTitle}
          </h2>
          <p className="mt-7 max-w-xl text-base leading-relaxed text-obsidian/85">
            {f.p1}
          </p>

          <p className="mt-8 text-[0.7rem] font-semibold uppercase leading-relaxed tracking-[0.14em] text-stone">
            {f.credentials.map((credential, i) => (
              <span key={credential}>
                {credential}
                {i < f.credentials.length - 1 && (
                  <span aria-hidden="true" className="text-gold">{"\u00A0·"}</span>
                )}
                {" "}
              </span>
            ))}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link
              href={`/${locale}/maison`}
              className="group inline-flex items-center gap-2 border-b border-gold pb-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-gold-ink transition-colors hover:text-obsidian"
            >
              {h.storyLink}
              <ArrowUpRight
                size={14}
                className="transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
            <Link
              href={`/${locale}/book`}
              className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-obsidian underline decoration-line decoration-1 underline-offset-8 transition-colors hover:text-gold-ink"
            >
              {dict.founder.cta}
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
