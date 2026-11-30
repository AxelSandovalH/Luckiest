import Link from "next/link";

export const metadata = {
  title: "Reserva cancelada — Luckiest Fishing",
};

export default function ReservaCanceladaPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-sand px-5 py-20 text-center">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-navy-deep/5 text-3xl">
        ↩
      </div>
      <h1 className="mt-6 font-display text-4xl font-extrabold uppercase text-navy-deep sm:text-5xl">
        Pago cancelado
      </h1>
      <p className="mx-auto mt-4 max-w-md text-navy-deep/70">
        No se realizó ningún cargo. Puedes intentarlo de nuevo cuando quieras.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center justify-center rounded-full bg-navy-deep px-7 py-3.5 text-base font-bold text-white hover:bg-navy transition-colors"
      >
        Volver al inicio
      </Link>
    </main>
  );
}
