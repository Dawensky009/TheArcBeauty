import Image from "next/image";
import { BadgeCheck } from "lucide-react";
import { FOUNDER_IMAGE } from "@/lib/images";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";
import type { Dictionary, Locale } from "@/lib/i18n";

/**
 * Founder section — Patricia Dumeus, Licensed Esthetician & owner of
 * The Arc Beauty Services. Portrait + bio, specialties, credentials,
 * mission quote. Copy lives in lib/dictionaries.
 */
export function Founder({
  locale,
  dict,
  variant = "full",
}: {
  locale: Locale;
  dict: Dictionary;
  /** `compact` trims the bio for the home page; `full` shows everything. */
  variant?: "full" | "compact";
}) {
  const f = dict.founder;
  const full = variant === "full";

  return (
    <section className="relative overflow-hidden bg-ivory py-14 lg:py-24">
      <div className="halo-gold pointer-events-none absolute -right-32 top-8 h-[36rem] w-[36rem]" />

      <div className="mx-auto grid max-w-[88rem] items-start gap-10 px-5 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:px-8">
        {/* portrait */}
        <Reveal y={28}>
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-card shadow-soft lg:max-w-none">
            <Image
              src={FOUNDER_IMAGE}
              alt={f.name}
              fill
              sizes="(max-width: 1024px) 90vw, 40vw"
              className="object-cover object-top"
            />
            {/* name plate */}
            <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-2xl bg-cream/85 px-5 py-3 backdrop-blur-md">
              <span className="font-display text-xl text-obsidian">{f.name}</span>
              <span className="max-w-[52%] text-right text-[0.6rem] uppercase leading-tight tracking-[0.12em] text-gold-ink">
                {f.role}
              </span>
            </div>
          </div>
        </Reveal>

        {/* text */}
        <div>
          <Reveal delay={0.05}>
            <p className="eyebrow">{f.eyebrow}</p>
            <h2 className="font-display mt-4 text-4xl leading-[1.02] md:text-6xl">{f.name}</h2>
            <p className="mt-3 text-sm uppercase tracking-[0.16em] text-stone">{f.role}</p>
          </Reveal>

          <Reveal delay={0.12} className="mt-7 space-y-4 leading-relaxed text-obsidian/85">
            <p>{f.p1}</p>
            {full && <p>{f.p2}</p>}
            {full && <p>{f.p3}</p>}
          </Reveal>

          {/* specialties */}
          <Reveal delay={0.16} className={cn("mt-8", !full && "hidden")}>
            <p className="eyebrow text-stone">{f.specialtiesLabel}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {f.specialties.map((s) => (
                <span
                  key={s}
                  className="rounded-pill bg-cream px-4 py-1.5 text-sm text-obsidian ring-1 ring-inset ring-line"
                >
                  {s}
                </span>
              ))}
            </div>
          </Reveal>

          {/* credentials */}
          <Reveal delay={0.2} className="mt-7">
            <p className="eyebrow text-stone">{f.credentialsLabel}</p>
            <ul className="mt-3 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
              {f.credentials.map((c) => (
                <li key={c} className="flex items-center gap-2.5 text-sm text-obsidian/90">
                  <BadgeCheck size={17} className="shrink-0 text-gold-ink" /> {c}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.24}>
            <blockquote className="mt-9 border-l-2 border-gold pl-5 font-display text-2xl leading-snug text-gold-ink">
              “{f.quote}”
            </blockquote>
            <div className="mt-8">
              <ButtonLink href={`/${locale}/book`} size="lg">
                {f.cta}
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
