import Image from "next/image";
import { WHATSAPP_URL } from "./Header";

const highlights = [
  { value: "Manzanillo", label: "Puerto de salida" },
  { value: "Pez vela · Dorado · Marlín", label: "Especies" },
  { value: "Equipo profesional", label: "Incluido en tu viaje" },
];

export default function Hero() {
  return (
    <section
      id="top"
      className="relative isolate flex w-full flex-col overflow-hidden bg-navy-deep sm:min-h-[100svh] sm:justify-end"
    >
      {/* Mobile: photo on top, copy below. sm+: full-bleed photo behind the copy. */}
      <div className="relative h-[62svh] min-h-[420px] sm:absolute sm:inset-0 sm:-z-10 sm:h-auto sm:min-h-0">
        <Image
          src="/images/hero/hero-main.jpg"
          alt="El Luckiest II navegando al amanecer frente a Manzanillo"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[75%_center]"
        />
        {/* Legibility: darken the bottom and the left, where the copy sits */}
        <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/10 to-navy-deep/35" />
        <div className="absolute inset-0 hidden bg-gradient-to-r from-navy-deep/75 via-navy-deep/15 to-transparent sm:block" />
      </div>

      <div className="relative mx-auto -mt-20 w-full max-w-6xl px-5 pb-12 sm:mt-0 sm:px-8 sm:pb-14 sm:pt-32">
        <p className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-gold sm:text-sm sm:tracking-[0.35em]">
          <span className="h-px w-8 bg-gold" />
          Pesca deportiva en Manzanillo
        </p>

        <h1 className="max-w-2xl font-display text-[3.25rem] font-extrabold uppercase leading-[0.9] tracking-tight text-white drop-shadow-[0_2px_24px_rgba(6,24,43,0.45)] sm:text-8xl lg:text-[7.25rem]">
          Zarpa a bordo del Luckiest&nbsp;II
        </h1>

        <p className="mt-6 max-w-xl text-base text-white/85 sm:text-lg">
          Charters de pesca, snorkel y avistamiento de ballenas con capitán
          local. Tú pones las ganas; nosotros te llevamos al pez.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-8 py-4 font-display text-lg font-bold uppercase tracking-wider text-navy-deep transition-colors hover:bg-gold-light"
          >
            Reserva tu charter
            <span aria-hidden>→</span>
          </a>
          <a
            href="#servicios"
            className="inline-flex items-center justify-center rounded-full border border-white/40 px-8 py-4 font-display text-lg font-bold uppercase tracking-wider text-white transition-colors hover:bg-white/10"
          >
            Ver servicios
          </a>
        </div>

        <dl className="mt-12 hidden grid-cols-3 gap-8 border-t border-white/15 pt-6 sm:grid">
          {highlights.map((item) => (
            <div key={item.label}>
              <dt className="text-xs uppercase tracking-[0.25em] text-white/55">
                {item.label}
              </dt>
              <dd className="mt-1 font-display text-2xl font-bold uppercase tracking-wide text-white">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
