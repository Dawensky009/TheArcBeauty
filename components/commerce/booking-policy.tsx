import type { Locale } from "@/lib/i18n";
import { bookingPolicies } from "@/lib/client-policies";

export function BookingPolicy({ locale }: { locale: Locale }) {
  const policy = bookingPolicies[locale];
  return (
    <section className="space-y-6" aria-label={policy.title}>
      <h2 className="font-display text-3xl text-obsidian">{policy.title}</h2>
      <dl className="space-y-5">
        {policy.rules.map((rule) => (
          <div key={rule.title}>
            <dt className="font-medium text-obsidian">{rule.title}</dt>
            <dd className="mt-2 text-sm leading-relaxed text-stone">{rule.text}</dd>
          </div>
        ))}
      </dl>
      <p className="border-t border-line pt-5 text-sm leading-relaxed text-stone">{policy.acknowledgement}</p>
    </section>
  );
}
