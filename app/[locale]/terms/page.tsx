import { notFound } from "next/navigation";
import { getDictionary, isLocale } from "@/lib/i18n";
import { getSettings } from "@/lib/data";
import { PageHero } from "@/components/ui/page-hero";
import { BookingPolicy } from "@/components/commerce/booking-policy";

export default async function TermsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const s = getSettings();

  return (
    <>
      <PageHero eyebrow={s.name} title={dict.footer.terms} />
      <div className="mx-auto max-w-3xl space-y-10 px-5 py-12 lg:px-8 lg:py-24">
        <BookingPolicy locale={locale} />
      </div>
    </>
  );
}
