import { Check } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { memberships, membershipTerms } from "@/lib/client-policies";
import type { Locale } from "@/lib/i18n";

export function Memberships({ locale }: { locale: Locale }) {
  const es = locale === "es";

  return (
    <section
      className="mx-auto max-w-[88rem] px-5 py-14 lg:px-8 lg:py-20"
      aria-label={es ? "Niveles de membresía" : "Membership tiers"}
    >
      <div className="grid gap-6 md:grid-cols-2">
        {memberships[locale].map((membership) => (
          <article
            key={membership.name}
            className="flex h-full flex-col rounded-card border border-line bg-ivory p-6 shadow-soft lg:p-8"
          >
            <h2 className="font-display text-2xl text-obsidian">{membership.name}</h2>
            <p className="mt-2 text-sm leading-relaxed text-stone">{membership.tagline}</p>
            <p className="mt-4 font-display text-4xl text-gold-ink">
              ${membership.monthlyPrice}
              <span className="ml-1 font-sans text-sm text-stone">
                {es ? "/mes" : "/month"}
              </span>
            </p>
            <ul className="mt-6 flex-1 space-y-3 text-sm leading-relaxed text-stone">
              {membership.benefits.map((benefit) => (
                <li key={benefit} className="flex gap-2.5">
                  <Check size={16} className="mt-0.5 shrink-0 text-gold-ink" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
            {membership.included && (
              <p className="mt-6 rounded-card bg-cream px-4 py-3 text-sm leading-relaxed text-stone">
                {membership.included}
              </p>
            )}
            <p className="mt-4 text-sm font-medium text-gold-ink">{membership.closing}</p>
            <ButtonLink
              href={`/${locale}/maison#contact`}
              variant="outline"
              className="mt-8 w-full"
            >
              {es ? "Consultar" : "Enquire"}
            </ButtonLink>
          </article>
        ))}
      </div>

      <div className="mt-10 rounded-card border border-line bg-cream p-6 lg:p-8">
        <h2 className="font-display text-xl text-obsidian">
          {es ? "Términos de membresía" : "Membership terms"}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-stone">{membershipTerms[locale]}</p>
        <p className="mt-4 text-sm leading-relaxed text-stone">
          {es
            ? "Contacta al salón para consultar la elegibilidad, los detalles y la inscripción. No se activa ninguna suscripción ni se realiza ningún pago en este sitio web. Los resultados varían; los tratamientos se adaptan a tus necesidades."
            : "Contact the salon to enquire about eligibility, details, and enrollment. No subscription or payment is activated on this website. Results vary; treatments are tailored to your needs."}
        </p>
      </div>
    </section>
  );
}
