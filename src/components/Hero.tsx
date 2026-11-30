import Image from "next/image";
import { WHATSAPP_URL } from "./Header";

export default function Hero() {
  return (
    <section id="top" className="relative h-[100svh] min-h-[560px] w-full">
      <Image
        src="/images/gallery/07-sailfish-release.jpg"
        alt="Liberando un pez vela a bordo del Luckiest II en Manzanillo"
        fill
        priority
        className="object-cover object-[65%_center]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/60 to-navy-deep/20" />
      <div className="absolute inset-0 bg-gradient-to-r from-navy-deep/80 via-navy-deep/20 to-transparent" />

      <div className="relative z-10 mx-auto flex h-full max-w-6xl flex-col justify-end px-5 pb-20 sm:px-8 sm:pb-28">
        <p className="mb-3 text-sm font-bold tracking-[0.3em] text-gold uppercase">
          Manzanillo · Colima · México
        </p>
        <h1 className="max-w-2xl text-4xl font-extrabold leading-[1.05] text-white sm:text-6xl">
          Vive la pesca deportiva a bordo del Luckiest&nbsp;II
        </h1>
        <p className="mt-5 max-w-xl text-lg text-white/85">
          Charters de pesca, paseos de snorkel y avistamiento de ballenas en
          el puerto de Manzanillo. Capitán local, equipo profesional y
          experiencias para toda la familia.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-gold px-7 py-3.5 text-base font-bold text-navy-deep hover:bg-gold-light transition-colors"
          >
            Reserva por WhatsApp
          </a>
          <a
            href="#servicios"
            className="inline-flex items-center justify-center rounded-full border border-white/40 px-7 py-3.5 text-base font-semibold text-white hover:bg-white/10 transition-colors"
          >
            Ver servicios
          </a>
        </div>
      </div>
    </section>
  );
}
