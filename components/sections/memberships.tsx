import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import { memberships, membershipTerms } from "@/lib/client-policies";

export function Memberships({ locale }: { locale: Locale }) {
  const es = locale === "es";
  return (
    <section className="mx-auto max-w-[88rem] border-t border-line px-5 py-14 lg:px-8 lg:py-20" aria-labelledby="arc-society-title">
      <p className="mb-3 text-xs uppercase tracking-widest text-stone">{es ? "Membresías" : "Memberships"}</p>
      <h2 id="arc-society-title" className="font-display text-3xl text-obsidian md:text-4xl">The Arc Society</h2>
      <div className="mt-10 grid gap-8 md:grid-cols-2">
        {memberships[locale].map((membership) => (
          <article key={membership.name} className="border border-line p-6 lg:p-8">
            <h3 className="font-display text-2xl text-obsidian">{membership.name}</h3>
            <p className="mt-2 text-sm leading-relaxed text-stone">{membership.tagline}</p>
            <p className="mt-3 text-xl text-obsidian">${membership.monthlyPrice}<span className="text-sm text-stone">{es ? "/mes" : "/month"}</span></p>
            <ul className="mt-6 list-disc space-y-3 pl-5 text-sm leading-relaxed text-stone">
              {membership.benefits.map((benefit) => <li key={benefit}>{benefit}</li>)}
            </ul>
            {membership.included && <p className="mt-6 text-sm leading-relaxed text-stone">{membership.included}</p>}
            <p className="mt-4 text-sm font-medium text-gold-ink">{membership.closing}</p>
            <Link href={`/${locale}/maison`} className="mt-8 inline-block border-b border-obsidian pb-1 text-sm text-obsidian">
              {es ? `Consultar sobre ${membership.name}` : `Enquire about ${membership.name}`}
            </Link>
          </article>
        ))}
      </div>
      <h3 className="mt-8 font-display text-xl text-obsidian">{es ? "Términos de membresía" : "Membership terms"}</h3>
      <p className="mt-3 text-sm leading-relaxed text-stone">{membershipTerms[locale]}</p>
      <p className="mt-4 text-sm leading-relaxed text-stone">{es
        ? "Contacta al salón para consultar la elegibilidad, los detalles y la inscripción. No se activa ninguna suscripción ni se realiza ningún pago en este sitio web. Los resultados varían; los tratamientos se adaptan a tus necesidades."
        : "Contact the salon to enquire about eligibility, details, and enrollment. No subscription or payment is activated on this website. Results vary; treatments are tailored to your needs."}</p>
    </section>
  );
}
