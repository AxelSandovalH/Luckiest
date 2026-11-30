import type { ServiceId } from "./services";

export type DurationId = "medio-dia" | "dia-completo" | "estandar";

export type DurationOption = {
  id: DurationId;
  label: string;
  hours: string;
  amountCents: number;
};

/**
 * Precio por viaje (no por persona), en USD. Edita estos montos para
 * ajustar las tarifas reales del negocio — no requieren nada en Stripe,
 * el Checkout Session se genera con este precio al momento de la compra.
 */
export const PRICING: Record<ServiceId, DurationOption[]> = {
  pesca: [
    { id: "medio-dia", label: "Medio día", hours: "4 horas · sale 6:30 am", amountCents: 70000 },
    { id: "dia-completo", label: "Día completo", hours: "8 horas · sale 6:30 am", amountCents: 120000 },
  ],
  snorkel: [
    { id: "estandar", label: "Paseo de snorkel", hours: "~2.5 horas", amountCents: 45000 },
  ],
  ballenas: [
    { id: "estandar", label: "Avistamiento de ballenas", hours: "~2 horas", amountCents: 50000 },
  ],
};

export const CURRENCY = (process.env.STRIPE_CURRENCY || "usd").toLowerCase();

export function durationsFor(service: ServiceId): DurationOption[] {
  return PRICING[service];
}

export function findPrice(service: ServiceId, duration: DurationId): DurationOption | undefined {
  return PRICING[service]?.find((d) => d.id === duration);
}

export function formatUSD(amountCents: number) {
  return (amountCents / 100).toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });
}
