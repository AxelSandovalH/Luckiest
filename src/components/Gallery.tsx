import Image from "next/image";

const photos = [
  { src: "/images/gallery/01-mahi-pair.jpg", alt: "Pareja de pescadores con un dorado en el Luckiest II" },
  { src: "/images/gallery/02-double-mahi.jpg", alt: "Pescador sosteniendo dos dorados" },
  { src: "/images/gallery/04-family-mahi.jpg", alt: "Familia celebrando la captura de un dorado" },
  { src: "/images/gallery/09-marlin-group.jpg", alt: "Grupo de amigos con un marlin capturado" },
  { src: "/images/gallery/07-sailfish-release.jpg", alt: "Liberando un pez vela a bordo del Luckiest II" },
  { src: "/images/gallery/10-marlin-dock.jpg", alt: "Marlin descargado en el muelle de Manzanillo" },
  { src: "/images/gallery/06-group-mahi.jpg", alt: "Grupo celebrando la pesca de un dorado" },
  { src: "/images/gallery/13-sailfish-crew-blue.jpg", alt: "Tripulación con camisas azules y un pez vela" },
  { src: "/images/gallery/08-ceviche-lifestyle.jpg", alt: "Ceviche fresco y bebida a bordo" },
  { src: "/images/gallery/11-mahi-solo.jpg", alt: "Pescador posando con un dorado" },
  { src: "/images/gallery/12-tackle-rods.jpg", alt: "Caña y equipo de pesca a bordo" },
  { src: "/images/gallery/15-sailfish-catch.jpg", alt: "Captura de un pez vela" },
  { src: "/images/gallery/05-press-feature.jpg", alt: "Luckiest Fishing en una publicación de pesca" },
];

export default function Gallery() {
  return (
    <section id="galeria" className="bg-sand py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <p className="text-sm font-bold tracking-[0.3em] text-teal uppercase">
          Galería
        </p>
        <h2 className="mt-3 max-w-xl text-3xl font-extrabold text-navy-deep sm:text-4xl">
          Momentos a bordo del Luckiest&nbsp;II
        </h2>
        <p className="mt-4 max-w-xl text-navy-deep/70">
          Fotos reales de nuestros viajes, directo desde{" "}
          <a
            href="https://www.instagram.com/luckiestfishing"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-teal underline underline-offset-2"
          >
            @luckiestfishing
          </a>
          .
        </p>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
          {photos.map((photo) => (
            <div
              key={photo.src}
              className="relative aspect-[4/5] overflow-hidden rounded-xl bg-navy/5"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(min-width: 1024px) 23vw, (min-width: 640px) 31vw, 46vw"
                className="object-cover transition-transform duration-300 hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
