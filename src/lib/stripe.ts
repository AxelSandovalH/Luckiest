import "server-only";
import Stripe from "stripe";

const secretKey = process.env.STRIPE_SECRET_KEY;

if (!secretKey) {
  throw new Error(
    "Falta STRIPE_SECRET_KEY. Defínela en .env.local (desarrollo) o en las variables de entorno de Vercel.",
  );
}

export const stripe = new Stripe(secretKey);
