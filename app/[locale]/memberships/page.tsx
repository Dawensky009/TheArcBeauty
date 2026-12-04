import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { isLocale, type Locale } from "@/lib/i18n";
import { PageHero } from "@/components/ui/page-hero";
import { Memberships } from "@/components/sections/memberships";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return {
    title: locale === "es" ? "Membresías" : "Memberships",
    description:
      locale === "es"
        ? "Los niveles de membresía de The Arc Society en The Arc Beauty Services, Boca Raton."
        : "The Arc Society membership tiers at The Arc Beauty Services in Boca Raton.",
  };
}

export default async function MembershipsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const l = locale as Locale;

  return (
    <>
      <PageHero
        eyebrow={l === "es" ? "Membresías" : "Memberships"}
        title="The Arc Society"
        subtitle={
          l === "es"
            ? "Dos niveles de cuidado continuo, con precios y privilegios para miembros."
            : "Two tiers of ongoing care, with member pricing and privileges."
        }
      />
      <Memberships locale={l} />
    </>
  );
}
