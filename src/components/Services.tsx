import Image from "next/image";
import BookButton from "./booking/BookButton";
import type { ServiceId } from "./booking/services";

const services: {
  id: ServiceId;
  title: string;
  description: string;
  tags: string[];
  image: string;
  alt: string;
}[] = [
  {
    id: "pesca",
    title: "Pesca deportiva",
    description:
      "Manzanillo es la Capital Mundial del Pez Vela. Sal a buscar pez vela, marlín y dorado con equipo profesional y los rumbos que conoce nuestro capitán.",
    tags: ["Pez vela", "Marlín", "Dorado"],
    image: "/images/services/pesca-deportiva.jpg",
    alt: "Un pez vela salta junto al Luckiest II mientras un pescador lo combate desde la popa",
  },
  {
    id: "snorkel",
    title: "Snorkel y paseo por la bahía",
    description:
      "Fondeamos en aguas tranquilas y transparentes para nadar entre peces de colores. Ideal para familias, parejas y grupos.",
    tags: ["Familias", "Aguas tranquilas", "Bahía"],
    image: "/images/services/snorkel.jpg",
    alt: "Familia haciendo snorkel junto al Luckiest II en una caleta de agua turquesa en Manzanillo",
  },
  {
    id: "ballenas",
    title: "Avistamiento de ballenas",
    description:
      "En temporada de invierno las ballenas jorobadas llegan a la costa de Colima. Sal a verlas saltar y a sus crías, siempre con respeto y sin perseguirlas.",
    tags: ["Temporada de invierno", "Ballena jorobada"],
    image: "/images/services/ballenas.jpg",
    alt: "Una ballena jorobada salta frente al Luckiest II en la bahía de Manzanillo",
  },
];

export default function Services() {
  return (
    <section id="servicios" className="bg-sand py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.35em] text-teal sm:text-sm">
              <span className="h-px w-8 bg-teal" />
              Qué hacemos
            </p>
            <h2 className="mt-3 max-w-xl font-display text-4xl font-extrabold uppercase leading-[0.95] text-navy-deep min-[400px]:text-5xl sm:text-6xl">
              Tres formas de vivir Manzanillo desde el mar
            </h2>
          </div>
          <p className="max-w-sm text-navy-deep/70">
            Todas las salidas son a bordo del Luckiest&nbsp;II desde el Malecón
            del Espíritu Santo, con capitán y tripulación locales.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {services.map((service, i) => (
            <article
              key={service.id}
              className="group relative flex aspect-[3/4] flex-col md:aspect-[3/4.4] justify-end overflow-hidden rounded-3xl bg-navy-deep text-white shadow-lg shadow-navy-deep/10"
            >
              <Image
                src={service.image}
                alt={service.alt}
                fill
                sizes="(min-width: 768px) 33vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-deep from-10% via-navy-deep/70 via-40% to-transparent to-65%" />

              <span className="absolute left-5 top-5 font-display text-sm font-bold tracking-[0.3em] text-white/80">
                0{i + 1}
              </span>

              <div className="relative p-6">
                <div className="flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider backdrop-blur"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="mt-4 font-display text-3xl font-extrabold uppercase leading-none">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/80">
                  {service.description}
                </p>
                <BookButton
                  service={service.id}
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 font-display text-base font-bold uppercase tracking-wider text-navy-deep transition-colors hover:bg-gold-light"
                >
                  Reservar
                  <span aria-hidden className="transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </BookButton>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
