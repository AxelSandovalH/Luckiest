import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import type Stripe from "stripe";

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

/**
 * Recibe los eventos de Stripe (configurado en el Dashboard → Developers →
 * Webhooks, o con `stripe listen` en desarrollo). Aquí es donde se debe
 * agregar la lógica de confirmación real: enviar un WhatsApp/email al
 * cliente y al negocio, guardar la reserva en una base de datos, etc.
 * Por ahora solo valida la firma y deja un registro en los logs.
 */
export async function POST(req: NextRequest) {
  if (!webhookSecret) {
    console.error("[stripe webhook] Falta STRIPE_WEBHOOK_SECRET.");
    return NextResponse.json({ error: "Webhook no configurado." }, { status: 500 });
  }

  const signature = req.headers.get("stripe-signature");
  if (!signature) {
    return NextResponse.json({ error: "Falta la firma de Stripe." }, { status: 400 });
  }

  const payload = await req.text();

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(payload, signature, webhookSecret);
  } catch (err) {
    console.error("[stripe webhook] Firma inválida:", err);
    return NextResponse.json({ error: "Firma inválida." }, { status: 400 });
  }

  switch (event.type) {
    case "checkout.session.completed": {
      const session = event.data.object as Stripe.Checkout.Session;
      console.log("[stripe webhook] Pago confirmado:", {
        sessionId: session.id,
        amount: session.amount_total,
        currency: session.currency,
        metadata: session.metadata,
      });
      // TODO: notificar al negocio (WhatsApp/email) y guardar la reserva.
      break;
    }
    default:
      break;
  }

  return NextResponse.json({ received: true });
}
