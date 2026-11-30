import Image from "next/image";
import { WHATSAPP_URL } from "./Header";

export default function Boat() {
  return (
    <section id="barco" className="bg-navy-deep py-20 text-white sm:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2">
        <div className="relative aspect-[4/5] overflow-hidden rounded-2xl lg:order-2">
          <Image
            src="/images/gallery/14-boat-luckiest-ii.jpg"
            alt="El Luckiest II atracado en el puerto de Manzanillo"
            fill
            className="object-cover"
          />
        </div>

        <div className="lg:order-1">
          <p className="text-sm font-bold tracking-[0.3em] text-gold uppercase">
            Tu embarcación
          </p>
          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
            El Luckiest&nbsp;II
          </h2>
          <p className="mt-5 max-w-lg text-white/75">
            Una embarcación familiar, equipada y lista para la pesca, el
            snorkel o un día tranquilo en el mar. Operamos desde el Malecón
            del Espíritu Santo, en el corazón de Manzanillo, Colima.
          </p>

          <ul className="mt-7 space-y-3 text-white/85">
            <li className="flex gap-3">
              <span className="text-gold">⚓</span> Capitán y tripulación
              locales con experiencia en estas aguas
            </li>
            <li className="flex gap-3">
              <span className="text-gold">🎣</span> Equipo de pesca
              profesional incluido
            </li>
            <li className="flex gap-3">
              <span className="text-gold">📍</span> Salidas desde el Malecón
              del Espíritu Santo, Manzanillo Centro
            </li>
          </ul>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center justify-center rounded-full bg-gold px-7 py-3.5 text-base font-bold text-navy-deep hover:bg-gold-light transition-colors"
          >
            Pregunta por disponibilidad
          </a>
        </div>
      </div>
    </section>
  );
}
