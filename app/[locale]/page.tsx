import { notFound } from "next/navigation";
import { getDictionary, isLocale, type Locale } from "@/lib/i18n";
import { Hero } from "@/components/sections/hero";
import { TreatmentCategories } from "@/components/sections/treatment-categories";
import { Bestsellers } from "@/components/sections/bestsellers";
import { BeforeAfter } from "@/components/sections/before-after";
import { HappyCustomers } from "@/components/sections/happy-customers";
import { Founder } from "@/components/sections/founder";
import { MembershipTeaser } from "@/components/sections/membership-teaser";
import { ClosingCta } from "@/components/sections/closing-cta";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const l = locale as Locale;

  return (
    <>
      <Hero locale={l} dict={dict} />
      <TreatmentCategories locale={l} dict={dict} />
      <BeforeAfter locale={l} dict={dict} />
      <HappyCustomers locale={l} dict={dict} />
      <Founder locale={l} dict={dict} variant="compact" />
      <Bestsellers locale={l} dict={dict} />
      <MembershipTeaser locale={l} />
      <ClosingCta locale={l} dict={dict} />
    </>
  );
}
