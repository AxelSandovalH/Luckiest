import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { SERVICES, type ServiceId } from "@/components/booking/services";
import { CURRENCY, findPrice, type DurationId } from "@/components/booking/pricing";

type CheckoutBody = {
  service?: string;
  duration?: string;
  people?: number;
  date?: string; // ISO yyyy-mm-dd
  time?: string;
  name?: string;
  phone?: string;
  notes?: string;
};

function isServiceId(value: unknown): value is ServiceId {
  return typeof value === "string" && SERVICES.some((s) => s.id === value);
}

export async function POST(req: NextRequest) {
  let body: CheckoutBody;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "JSON inválido." }, { status: 400 });
  }

  const { service, duration, people, date, time, name, phone, notes } = body;

  if (!isServiceId(service)) {
    return NextResponse.json({ error: "Servicio inválido." }, { status: 400 });
  }
  if (typeof duration !== "string") {
    return NextResponse.json({ error: "Duración inválida." }, { status: 400 });
  }

  // El precio SIEMPRE se calcula en el servidor a partir del catálogo —
  // nunca se confía en un monto enviado por el cliente.
  const price = findPrice(service, duration as DurationId);
  if (!price) {
    return NextResponse.json(
      { error: "No existe esa combinación de servicio y duración." },
      { status: 400 },
    );
  }

  const peopleCount = Number.isFinite(people) ? Math.max(1, Math.min(15, Number(people))) : 1;
  const trimmedName = (name ?? "").toString().trim().slice(0, 100);
  const trimmedPhone = (phone ?? "").toString().trim().slice(0, 30);

  if (trimmedName.length < 2) {
    return NextResponse.json({ error: "Falta el nombre." }, { status: 400 });
  }
  if (trimmedPhone.replace(/\D/g, "").length < 10) {
    return NextResponse.json({ error: "Teléfono inválido." }, { status: 400 });
  }

  const serviceInfo = SERVICES.find((s) => s.id === service)!;
  const origin = req.headers.get("origin") ?? process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

  try {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      submit_type: "book",
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: CURRENCY,
            unit_amount: price.amountCents,
            product_data: {
              // Producto generado al vuelo en cada compra — no es un
              // Product/Price pre-registrado en el dashboard de Stripe.
              name: `${serviceInfo.name} — ${price.label}`,
              description: `Luckiest II · Manzanillo · ${price.hours} · ${peopleCount} ${
                peopleCount === 1 ? "persona" : "personas"
              }`,
            },
          },
        },
      ],
      metadata: {
        service,
        serviceName: serviceInfo.name,
        duration,
        durationLabel: price.label,
        people: String(peopleCount),
        date: date ?? "",
        time: time ?? "",
        name: trimmedName,
        phone: trimmedPhone,
        notes: (notes ?? "").toString().slice(0, 500),
      },
      success_url: `${origin}/reserva-confirmada?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/reserva-cancelada`,
    });

    if (!session.url) {
      return NextResponse.json({ error: "Stripe no devolvió una URL de pago." }, { status: 502 });
    }

    return NextResponse.json({ url: session.url });
  } catch (err) {
    console.error("[checkout] Stripe error:", err);
    return NextResponse.json({ error: "No se pudo iniciar el pago. Intenta de nuevo." }, { status: 500 });
  }
}
