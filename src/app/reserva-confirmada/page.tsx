import { Suspense } from "react";
import Link from "next/link";
import { stripe } from "@/lib/stripe";
import { WHATSAPP_NUMBER } from "@/components/booking/services";

export const metadata = {
  title: "Reserva confirmada — Luckiest Fishing",
};

const longDateFmt = new Intl.DateTimeFormat("es-MX", {
  weekday: "long",
  day: "numeric",
  month: "long",
  timeZone: "UTC",
});

function capitalize(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

export default function ReservaConfirmadaPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>;
}) {
  return (
    <Suspense fallback={<ConfirmationShell loading />}>
      <ConfirmationContent searchParams={searchParams} />
    </Suspense>
  );
}

async function ConfirmationContent({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>;
}) {
  const { session_id } = await searchParams;

  let paid = false;
  let meta: Record<string, string> | null = null;
  let amount: number | null = null;

  if (session_id) {
    try {
      const session = await stripe.checkout.sessions.retrieve(session_id);
      paid = session.payment_status === "paid";
      meta = (session.metadata as Record<string, string>) ?? null;
      amount = session.amount_total;
    } catch (err) {
      console.error("[reserva-confirmada] no se pudo recuperar la sesión:", err);
    }
  }

  return <ConfirmationShell paid={paid} meta={meta} amount={amount} />;
}

function ConfirmationShell({
  loading = false,
  paid = false,
  meta = null,
  amount = null,
}: {
  loading?: boolean;
  paid?: boolean;
  meta?: Record<string, string> | null;
  amount?: number | null;
}) {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `¡Hola! Acabo de pagar mi reserva en el Luckiest II${
      meta ? ` (${meta.serviceName}, ${meta.date})` : ""
    }. Mi nombre es ${meta?.name ?? ""}.`,
  )}`;

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-sand px-5 py-20 text-center">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-teal/10 text-3xl">
        {loading ? "…" : paid ? "✓" : "⏳"}
      </div>

      <h1 className="mt-6 font-display text-4xl font-extrabold uppercase text-navy-deep sm:text-5xl">
        {loading ? "Confirmando…" : paid ? "¡Reserva confirmada!" : "Procesando tu pago…"}
      </h1>

      <p className="mx-auto mt-4 max-w-md text-navy-deep/70">
        {loading
          ? "Un momento mientras confirmamos tu pago."
          : paid
            ? "Tu pago se realizó con éxito. Te esperamos en el Malecón del Espíritu Santo, Manzanillo."
            : "Si acabas de pagar, dale un minuto a la confirmación o escríbenos por WhatsApp para verificarlo."}
      </p>

      {meta && (
        <div className="mt-8 w-full max-w-sm rounded-2xl border border-navy-deep/10 bg-white p-6 text-left text-sm">
          <p className="font-semibold text-navy-deep">{meta.serviceName}</p>
          <p className="mt-1 text-navy-deep/70">{meta.durationLabel}</p>
          {meta.date && (
            <p className="mt-3 text-navy-deep/70">
              {capitalize(longDateFmt.format(new Date(meta.date)))} · {meta.time}
            </p>
          )}
          <p className="mt-1 text-navy-deep/70">
            {meta.people} {meta.people === "1" ? "persona" : "personas"}
          </p>
          {amount != null && (
            <p className="mt-3 font-display text-2xl font-bold text-navy-deep">
              {(amount / 100).toLocaleString("en-US", { style: "currency", currency: "USD" })}
            </p>
          )}
        </div>
      )}

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-full bg-[#25D366] px-7 py-3.5 text-base font-bold text-white hover:bg-[#1ebe5b] transition-colors"
        >
          Avisar por WhatsApp
        </a>
        <Link
          href="/"
          className="inline-flex items-center justify-center rounded-full border border-navy-deep/20 px-7 py-3.5 text-base font-semibold text-navy-deep hover:bg-navy-deep/5 transition-colors"
        >
          Volver al inicio
        </Link>
      </div>
    </main>
  );
}
