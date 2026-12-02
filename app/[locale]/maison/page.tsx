import { notFound } from "next/navigation";
import Image from "next/image";
import type { Metadata } from "next";
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { FOUNDER_IMAGE, HERO_POSTER, treatmentImage } from "@/lib/images";
import { getDictionary, isLocale, type Locale } from "@/lib/i18n";
import { getSettings } from "@/lib/data";
import { loc } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { ContactForm } from "@/components/contact-form";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return {
    title: dict.story.title,
    description: dict.story.subtitle,
  };
}

export default async function MaisonPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const l = locale as Locale;
  const m = dict.maison;
  const s = dict.story;
  const f = dict.founder;
  const settings = getSettings();

  const studioImages = [
    { src: HERO_POSTER, alt: s.studioCaption },
    {
      src: treatmentImage("signature-hydrafacial")!,
      alt: locale === "es" ? "HydraFacial en el estudio" : "HydraFacial at the studio",
    },
    {
      src: treatmentImage("back-hydrafacial")!,
      alt: locale === "es" ? "Tratamiento de espalda en el estudio" : "Back treatment at the studio",
    },
  ];

  return (
    <>
      {/* story hero */}
      <section className="relative overflow-hidden border-b border-line bg-cream">
        <div className="halo-gold pointer-events-none absolute -top-56 left-1/2 h-[48rem] w-[48rem] -translate-x-1/2" />
        <div className="relative mx-auto grid max-w-[88rem] gap-12 px-5 pb-14 pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16 lg:px-8 lg:pb-20 lg:pt-20">
          <Reveal>
            <h1
              className={`font-display max-w-[12ch] text-5xl leading-[0.96] tracking-[-0.02em] sm:text-6xl ${
                l === "es" ? "md:text-6xl" : "md:text-7xl"
              }`}
            >
              {s.title}
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-stone sm:text-lg">
              {s.subtitle}
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <ButtonLink href={`/${locale}/book`} size="lg">
                {dict.hero.bookCta}
              </ButtonLink>
              <ButtonLink href="#founder" variant="outline" size="lg">
                {s.heroCta}
              </ButtonLink>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <figure className="mx-auto w-full max-w-md lg:mr-0">
              <div className="relative aspect-[4/5] overflow-hidden rounded-card bg-silk shadow-soft">
                <Image
                  src={FOUNDER_IMAGE}
                  alt={f.name}
                  fill
                  priority
                  sizes="(max-width: 1024px) 90vw, 38vw"
                  className="object-cover object-top"
                />
              </div>
              <figcaption className="mt-4 border-t border-line pt-4 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-stone">
                {s.portraitCaption}
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* founder */}
      <section id="founder" className="border-b border-line bg-cream">
        <div className="mx-auto grid max-w-[88rem] gap-10 px-5 py-16 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20 lg:px-8 lg:py-28">
          <Reveal>
            <h2 className="font-display text-4xl leading-[1.0] tracking-[-0.02em] sm:text-5xl">
              {s.bioTitle}
            </h2>
            <p className="font-display mt-8 text-2xl text-obsidian">{f.name}</p>
            <p className="mt-2 text-xs font-semibold uppercase tracking-[0.16em] text-gold-ink">
              {f.role}
            </p>
          </Reveal>

          <Reveal delay={0.06}>
            <div className="max-w-xl space-y-5 text-base leading-relaxed text-obsidian/85">
              <p>{f.p1}</p>
              <p>{f.p2}</p>
              <p>{f.p3}</p>
            </div>

            <blockquote className="mt-10 max-w-xl border-l-2 border-gold pl-5 font-display text-2xl leading-snug text-gold-ink md:text-3xl">
              “{f.quote}”
            </blockquote>

            <div className="mt-10 grid gap-8 border-t border-line pt-8 sm:grid-cols-2">
              <div>
                <p className="eyebrow text-stone">{f.specialtiesLabel}</p>
                <ul className="mt-4 space-y-2 text-sm text-obsidian/85">
                  {f.specialties.map((specialty) => (
                    <li key={specialty}>{specialty}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="eyebrow text-stone">{f.credentialsLabel}</p>
                <ul className="mt-4 space-y-2 text-sm text-obsidian/85">
                  {f.credentials.map((credential) => (
                    <li key={credential}>{credential}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-10">
              <ButtonLink href={`/${locale}/book`}>{f.cta}</ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>

      {/* studio */}
      <section className="border-b border-line bg-cream-deep">
        <div className="mx-auto max-w-[88rem] px-5 py-16 lg:px-8 lg:py-28">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <Reveal>
              <h2 className="font-display max-w-[13ch] text-4xl leading-[1.0] tracking-[-0.02em] sm:text-5xl md:text-6xl">
                {s.studioTitle}
              </h2>
            </Reveal>
            <Reveal delay={0.06}>
              <p className="max-w-md text-base leading-relaxed text-stone">{s.studioBody}</p>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="mt-12 grid gap-3 lg:grid-cols-[1.4fr_1fr] lg:grid-rows-2">
            <div className="relative min-h-72 overflow-hidden rounded-card lg:row-span-2">
              <Image
                src={studioImages[0].src}
                alt={studioImages[0].alt}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
            </div>
            {studioImages.slice(1).map((image) => (
              <div
                key={image.src}
                className="relative aspect-[4/3] overflow-hidden rounded-card lg:aspect-auto"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            ))}
          </Reveal>

          <p className="mt-4 text-xs uppercase tracking-[0.16em] text-stone-light">{s.studioCaption}</p>
        </div>
      </section>

      {/* values */}
      <section className="border-b border-line bg-cream">
        <div className="mx-auto max-w-[88rem] px-5 py-16 lg:px-8 lg:py-28">
          <Reveal>
            <h2 className="font-display max-w-[18ch] text-4xl leading-[1.0] tracking-[-0.02em] sm:text-5xl md:text-6xl">
              {s.valuesTitle}
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-8 md:grid-cols-3 md:gap-10">
            {s.values.map((value, i) => (
              <Reveal key={value.title} delay={i * 0.06} className="border-t border-line pt-5">
                <span className="font-mono text-xs text-gold-ink">0{i + 1}</span>
                <h3 className="font-display mt-4 text-2xl leading-tight">{value.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-stone">{value.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* visit and contact */}
      <section className="bg-cream-deep">
        <div className="mx-auto grid max-w-[88rem] gap-12 px-5 py-16 lg:grid-cols-2 lg:gap-20 lg:px-8 lg:py-28">
          <Reveal>
            <h2 className="font-display text-4xl leading-[1.0] tracking-[-0.02em] sm:text-5xl">
              {m.visitTitle}
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-stone">{m.visitBody}</p>

            <div className="mt-8 space-y-5 text-sm text-obsidian/90">
              <p className="flex items-start gap-3">
                <MapPin size={18} className="mt-0.5 shrink-0 text-gold-ink" />
                <span>{settings.address}</span>
              </p>
              <a
                href={settings.phoneHref}
                className="flex items-center gap-3 transition-colors hover:text-gold-ink"
              >
                <Phone size={18} className="shrink-0 text-gold-ink" />
                {settings.phone}
              </a>
              <a
                href={`mailto:${settings.email}`}
                className="flex items-center gap-3 transition-colors hover:text-gold-ink"
              >
                <Mail size={18} className="shrink-0 text-gold-ink" />
                {settings.email}
              </a>
              <div className="flex items-start gap-3">
                <Clock size={18} className="mt-0.5 shrink-0 text-gold-ink" />
                <ul className="space-y-1.5">
                  {settings.hours.map((h, i) => (
                    <li key={i} className="flex gap-4">
                      <span className="w-20 text-stone">{loc(h.label, l)}</span>
                      <span>{loc(h.value, l)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <a
              href={settings.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-1.5 rounded-pill border border-line px-5 py-2.5 text-sm text-obsidian transition-colors hover:border-gold/50 hover:text-gold-ink"
            >
              {dict.footer.directions} <ArrowUpRight size={14} />
            </a>
          </Reveal>

          <Reveal delay={0.06}>
            <div className="rounded-card border border-line bg-cream p-6 lg:p-9">
              <h2 className="font-display text-2xl md:text-3xl">{m.formTitle}</h2>
              <p className="mt-2 text-sm leading-relaxed text-stone">{s.contactBody}</p>
              <div className="mt-7">
                <ContactForm dict={dict} />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
