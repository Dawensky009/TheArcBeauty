import { Check } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { memberships } from "@/lib/client-policies";
import type { Locale } from "@/lib/i18n";

export function MembershipTeaser({ locale }: { locale: Locale }) {
  const es = locale === "es";
  const tiers = memberships[locale];

  return (
    <section className="bg-cream-deep py-14 lg:py-24">
      <div className="mx-auto grid max-w-[88rem] gap-10 px-5 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16 lg:px-8">
        <Reveal>
          <p className="eyebrow">{es ? "Membresías" : "Memberships"}</p>
          <h2 className="font-display mt-4 text-4xl leading-[1.02] sm:text-5xl">
            The Arc Society
          </h2>
          <p className="mt-5 max-w-md text-stone">
            {es
              ? "Dos niveles de cuidado continuo, con precios y privilegios para miembros."
              : "Two tiers of ongoing care, with member pricing and privileges."}
          </p>
          <div className="mt-8">
            <ButtonLink href={`/${locale}/memberships`} size="lg">
              {es ? "Ver membresías" : "Explore memberships"}
            </ButtonLink>
          </div>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2">
          {tiers.map((tier, i) => (
            <Reveal key={tier.name} delay={0.06 + i * 0.06}>
              <article className="flex h-full flex-col rounded-card border border-line bg-ivory p-6 shadow-soft">
                <h3 className="font-display text-2xl text-obsidian">{tier.name}</h3>
                <p className="mt-3 font-display text-4xl text-gold-ink">
                  ${tier.monthlyPrice}
                  <span className="ml-1 font-sans text-sm text-stone">
                    {es ? "/mes" : "/month"}
                  </span>
                </p>
                <p className="mt-5 flex gap-2.5 text-sm leading-relaxed text-stone">
                  <Check size={16} className="mt-0.5 shrink-0 text-gold-ink" />
                  <span>{tier.benefits[0]}</span>
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
