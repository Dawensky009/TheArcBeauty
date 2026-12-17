import { notFound } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { getDictionary, isLocale, type Locale } from "@/lib/i18n";
import { getPopularTreatments } from "@/lib/data";
import { booksyBookingUrl } from "@/lib/booksy-catalog";
import { bookingPolicies } from "@/lib/client-policies";
import { PageHero } from "@/components/ui/page-hero";
import { BookingEmbed } from "@/components/commerce/booking-embed";
import { BookingPolicy } from "@/components/commerce/booking-policy";
import { TreatmentCard } from "@/components/commerce/treatment-card";
import { Reveal } from "@/components/ui/reveal";

export default async function BookPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const l = locale as Locale;
  const bookingUrl = booksyBookingUrl(l);
  const popular = getPopularTreatments().slice(0, 4);
  const policy = bookingPolicies[locale];
  const keyRules = policy.rules.filter((rule) =>
    ["Cancellations", "No-shows", "Late arrivals", "Cancelaciones", "Ausencias", "Llegadas tarde"].includes(rule.title),
  );

  return (
    <>
      <PageHero
        compact
        eyebrow={dict.popular.eyebrow}
        title={dict.treatment.bookTitle}
        subtitle={bookingUrl ? dict.treatment.bookSubtitle : dict.booking.unavailableBody}
      />

      <section className="mx-auto max-w-5xl px-5 pb-14 pt-8 lg:px-8 lg:pb-20 lg:pt-10">
        <BookingEmbed dict={dict} locale={l} />

        <div className="mt-10">
          <p className="eyebrow">{dict.booking.beforeTitle}</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {keyRules.map((rule) => (
              <div key={rule.title} className="rounded-card border border-line bg-cream p-5">
                <p className="text-sm font-medium text-obsidian">{rule.title}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-stone">{rule.text}</p>
              </div>
            ))}
          </div>
        </div>

        <details className="group mt-6 rounded-card border border-line bg-cream">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-5 py-4 text-sm font-medium text-obsidian lg:px-7 [&::-webkit-details-marker]:hidden">
            {dict.booking.fullPolicy}
            <ChevronDown
              size={16}
              className="shrink-0 text-stone transition-transform duration-200 group-open:rotate-180"
            />
          </summary>
          <div className="border-t border-line px-5 pb-6 pt-6 lg:px-7">
            <BookingPolicy locale={locale} />
          </div>
        </details>
      </section>

      <section className="mx-auto max-w-[88rem] border-t border-line px-5 py-14 lg:px-8 lg:py-20">
        <h2 className="font-display mb-10 text-3xl md:text-4xl">{dict.popular.title}</h2>
        <div className="grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-4">
          {popular.map((t, i) => (
            <Reveal key={t.slug} delay={(i % 4) * 0.05}>
              <TreatmentCard treatment={t} locale={l} dict={dict} shape="tile" />
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
