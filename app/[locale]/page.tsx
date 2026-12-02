import { notFound } from "next/navigation";
import { getDictionary, isLocale, type Locale } from "@/lib/i18n";
import { Hero } from "@/components/sections/hero";
import { HomeStory } from "@/components/sections/home-story";
import { SignatureTreatments } from "@/components/sections/signature-treatments";
import { Proof } from "@/components/sections/proof";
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
      <HomeStory locale={l} dict={dict} />
      <SignatureTreatments locale={l} dict={dict} />
      <Proof locale={l} dict={dict} />
      <ClosingCta locale={l} dict={dict} />
    </>
  );
}
