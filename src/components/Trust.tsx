const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Luckiest+Sport+Fishing+Tours+Manzanillo";

export default function Trust() {
  return (
    <section className="border-y border-navy-deep/10 bg-white py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-5 text-center sm:px-8">
        <div className="flex items-center gap-1 text-gold">
          {"★★★★".split("").map((s, i) => (
            <span key={i}>{s}</span>
          ))}
          <span className="text-navy-deep/30">★</span>
        </div>
        <a
          href={MAPS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-semibold text-navy-deep/80 hover:text-teal"
        >
          4.3 de calificación · 19 opiniones en Google
        </a>
      </div>
    </section>
  );
}
