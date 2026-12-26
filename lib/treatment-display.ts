export interface TreatmentDisplayInput {
  price: number | null;
  durationMin: number | null;
  durationMaxMin?: number | null;
  priceFrom?: boolean;
  sessions?: number;
}

export function treatmentPrice(treatment: TreatmentDisplayInput, locale: string): string {
  const es = locale === "es";
  if (treatment.price === null) return es ? "Precio a consultar" : "Price on request";
  const price = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2, minimumFractionDigits: 0 }).format(treatment.price);
  const prefix = treatment.priceFrom ? (es ? "Desde " : "From ") : "";
  const sessions = treatment.sessions && treatment.sessions > 1
    ? ` · ${treatment.sessions} ${es ? "sesiones" : "sessions"}` : "";
  return `${prefix}${price}${sessions}`;
}

export function treatmentDuration(treatment: TreatmentDisplayInput, locale: string): string {
  const es = locale === "es";
  if (treatment.durationMin === null) return es ? "Duración por confirmar" : "Duration to confirm";
  const max = treatment.durationMaxMin;
  const range = typeof max === "number" && max > treatment.durationMin ? `–${max}` : "";
  return `${treatment.durationMin}${range} min${treatment.sessions && treatment.sessions > 1 ? (es ? " / sesión" : " / session") : ""}`;
}
