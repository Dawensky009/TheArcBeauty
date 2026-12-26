import { notFound } from "next/navigation";
import { getDictionary, isLocale, type Locale } from "@/lib/i18n";
import { getTreatments, treatmentCategoryLabels, treatmentCategoryIntros, treatmentCategoryTaglines } from "@/lib/data";
import { loc } from "@/lib/utils";
import { PageHero } from "@/components/ui/page-hero";
import { TreatmentsBrowser } from "@/components/commerce/treatments-browser";

export default async function TreatmentsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const l = locale as Locale;
  const all = getTreatments();

  const groups = Object.entries(treatmentCategoryLabels).map(([key, label]) => {
    const kind = key as keyof typeof treatmentCategoryLabels;
    return {
      key,
      label: loc(label, l),
      intro: treatmentCategoryIntros[kind] ? loc(treatmentCategoryIntros[kind]!, l) : null,
      tagline: treatmentCategoryTaglines[kind] ? loc(treatmentCategoryTaglines[kind]!, l) : null,
    };
  });

  return (
    <>
      <PageHero
        eyebrow={dict.popular.eyebrow}
        title={dict.nav.treatments}
        subtitle={dict.hero.subtitle}
      />

      <div className="mx-auto max-w-[88rem] px-5 py-12 lg:px-8 lg:py-24">
        <TreatmentsBrowser
          treatments={all}
          groups={groups}
          locale={l}
          dict={dict}
        />
      </div>
    </>
  );
}
