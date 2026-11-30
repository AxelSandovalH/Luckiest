const services = [
  {
    icon: "🎣",
    title: "Charters de Pesca Deportiva",
    description:
      "Sal a buscar marlin, pez vela, dorado y más en las aguas de Manzanillo. Equipo profesional y rumbos conocidos por nuestro capitán.",
  },
  {
    icon: "🤿",
    title: "Snorkel y Paseos Escénicos",
    description:
      "Recorre la bahía, explora rincones escondidos y disfruta el snorkel en aguas tranquilas. Ideal para familias y grupos.",
  },
  {
    icon: "🐋",
    title: "Avistamiento de Ballenas",
    description:
      "Temporada de ballenas en Manzanillo: un paseo inolvidable para ver a estos gigantes del Pacífico de cerca, de forma responsable.",
  },
];

export default function Services() {
  return (
    <section id="servicios" className="bg-sand py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <p className="text-sm font-bold tracking-[0.3em] text-teal uppercase">
          Qué hacemos
        </p>
        <h2 className="mt-3 max-w-xl text-3xl font-extrabold text-navy-deep sm:text-4xl">
          Tres formas de vivir el mar en Manzanillo
        </h2>

        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className="rounded-2xl border border-navy-deep/10 bg-white p-7 shadow-sm"
            >
              <div className="text-4xl">{service.icon}</div>
              <h3 className="mt-5 text-lg font-bold text-navy-deep">
                {service.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-navy-deep/70">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
