"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

type Category = "pez-vela" | "dorado" | "marlin" | "a-bordo";

const photos: { src: string; alt: string; category: Category }[] = [
  { src: "/images/gallery/03-sailfish-crew.jpg", alt: "Tripulación del Luckiest II con un pez vela recién capturado", category: "pez-vela" },
  { src: "/images/gallery/01-mahi-pair.jpg", alt: "Pareja de pescadores con un dorado en el Luckiest II", category: "dorado" },
  { src: "/images/gallery/09-marlin-group.jpg", alt: "Grupo de amigos con un marlín capturado", category: "marlin" },
  { src: "/images/gallery/07-sailfish-release.jpg", alt: "Liberando un pez vela a bordo del Luckiest II", category: "pez-vela" },
  { src: "/images/gallery/02-double-mahi.jpg", alt: "Pescador sosteniendo dos dorados", category: "dorado" },
  { src: "/images/gallery/10-marlin-dock.jpg", alt: "Marlín descargado en el muelle de Manzanillo", category: "marlin" },
  { src: "/images/gallery/04-family-mahi.jpg", alt: "Familia celebrando la captura de un dorado", category: "dorado" },
  { src: "/images/gallery/13-sailfish-crew-blue.jpg", alt: "Tripulación con camisas azules y un pez vela", category: "pez-vela" },
  { src: "/images/gallery/08-ceviche-lifestyle.jpg", alt: "Ceviche fresco y bebida a bordo", category: "a-bordo" },
  { src: "/images/gallery/06-group-mahi.jpg", alt: "Grupo celebrando la pesca de un dorado", category: "dorado" },
  { src: "/images/gallery/15-sailfish-catch.jpg", alt: "Captura de un pez vela", category: "pez-vela" },
  { src: "/images/gallery/11-mahi-solo.jpg", alt: "Pescador posando con un dorado", category: "dorado" },
  { src: "/images/gallery/12-tackle-rods.jpg", alt: "Caña y equipo de pesca a bordo", category: "a-bordo" },
  { src: "/images/gallery/05-press-feature.jpg", alt: "Luckiest Fishing en una publicación de pesca", category: "a-bordo" },
];

const filters: { id: Category | "todo"; label: string }[] = [
  { id: "todo", label: "Todo" },
  { id: "pez-vela", label: "Pez vela" },
  { id: "dorado", label: "Dorado" },
  { id: "marlin", label: "Marlín" },
  { id: "a-bordo", label: "A bordo" },
];

// Bento rhythm: every 7th tile starting at 0 is a large feature tile.
const isFeature = (i: number) => i % 7 === 0;

export default function Gallery() {
  const [filter, setFilter] = useState<Category | "todo">("todo");
  const [active, setActive] = useState<number | null>(null);

  const visible = useMemo(
    () => (filter === "todo" ? photos : photos.filter((p) => p.category === filter)),
    [filter],
  );

  const counts = useMemo(() => {
    const c: Record<string, number> = { todo: photos.length };
    for (const p of photos) c[p.category] = (c[p.category] ?? 0) + 1;
    return c;
  }, []);

  return (
    <section id="galeria" className="bg-navy py-20 text-white sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.35em] text-gold sm:text-sm">
              <span className="h-px w-8 bg-gold" />
              Directo del agua
            </p>
            <h2 className="mt-3 font-display text-4xl font-extrabold uppercase leading-[0.95] min-[400px]:text-5xl sm:text-6xl">
              Momentos a bordo
            </h2>
            <p className="mt-4 max-w-md text-white/70">
              Capturas reales de nuestros clientes. Más en{" "}
              <a
                href="https://www.instagram.com/luckiestfishing"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-gold underline underline-offset-2"
              >
                @luckiestfishing
              </a>
              .
            </p>
          </div>

          <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
            {filters.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                aria-pressed={filter === f.id}
                className={`shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
                  filter === f.id
                    ? "border-gold bg-gold text-navy-deep"
                    : "border-white/20 text-white/80 hover:border-white/50 hover:text-white"
                }`}
              >
                {f.label}
                <span className={filter === f.id ? "ml-1.5 text-navy-deep/60" : "ml-1.5 text-white/40"}>
                  {counts[f.id]}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid auto-rows-[160px] grid-cols-2 gap-3 sm:auto-rows-[200px] sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
          {visible.map((photo, i) => (
            <button
              key={photo.src}
              type="button"
              onClick={() => setActive(i)}
              className={`group relative overflow-hidden rounded-2xl bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold ${
                isFeature(i) ? "col-span-2 row-span-2" : ""
              }`}
              aria-label={`Ver foto: ${photo.alt}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes={isFeature(i) ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, 50vw"}
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-navy-deep/80 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <span className="absolute inset-x-3 bottom-3 translate-y-2 text-left text-xs font-medium text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                {photo.alt}
              </span>
              <span className="absolute right-3 top-3 flex h-8 w-8 scale-75 items-center justify-center rounded-full bg-white/90 text-navy-deep opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <path d="M4 10V4h6M20 14v6h-6M4 4l7 7M20 20l-7-7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                </svg>
              </span>
            </button>
          ))}
        </div>
      </div>

      {active !== null && (
        <Lightbox photos={visible} index={active} onIndex={setActive} onClose={() => setActive(null)} />
      )}
    </section>
  );
}

function Lightbox({
  photos,
  index,
  onIndex,
  onClose,
}: {
  photos: { src: string; alt: string }[];
  index: number;
  onIndex: React.Dispatch<React.SetStateAction<number | null>>;
  onClose: () => void;
}) {
  const touchX = useRef<number | null>(null);
  const thumbsRef = useRef<HTMLDivElement>(null);
  const count = photos.length;
  const photo = photos[index];

  const go = useCallback(
    (delta: number) => onIndex((i) => ((i ?? 0) + delta + count) % count),
    [count, onIndex],
  );

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [go, onClose]);

  // Keep the active thumbnail in view.
  useEffect(() => {
    thumbsRef.current
      ?.querySelector<HTMLElement>(`[data-i="${index}"]`)
      ?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }, [index]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Galería de fotos"
      className="fixed inset-0 z-[70] flex flex-col bg-black/95"
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
        touchX.current = null;
      }}
    >
      <div className="flex items-center justify-between px-5 py-4 text-white">
        <span className="font-display text-lg font-bold tracking-widest">
          {index + 1} <span className="text-white/40">/ {count}</span>
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar galería"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-white/20"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      <div className="relative flex-1" onClick={onClose}>
        <Image
          key={photo.src}
          src={photo.src}
          alt={photo.alt}
          fill
          sizes="100vw"
          className="animate-[fadeIn_250ms_ease-out] object-contain"
          onClick={(e) => e.stopPropagation()}
        />
        {count > 1 && (
          <>
            <button
              type="button"
              aria-label="Foto anterior"
              onClick={(e) => {
                e.stopPropagation();
                go(-1);
              }}
              className="absolute left-3 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-2xl text-white hover:bg-white/25 sm:flex"
            >
              ‹
            </button>
            <button
              type="button"
              aria-label="Foto siguiente"
              onClick={(e) => {
                e.stopPropagation();
                go(1);
              }}
              className="absolute right-3 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-2xl text-white hover:bg-white/25 sm:flex"
            >
              ›
            </button>
          </>
        )}
      </div>

      <p className="px-5 pt-3 text-center text-sm text-white/75">{photo.alt}</p>

      <div ref={thumbsRef} className="flex gap-2 overflow-x-auto px-5 py-4">
        {photos.map((p, i) => (
          <button
            key={p.src}
            type="button"
            data-i={i}
            onClick={() => onIndex(i)}
            aria-label={`Ir a la foto ${i + 1}`}
            className={`relative h-14 w-14 shrink-0 overflow-hidden rounded-lg transition-all ${
              i === index ? "ring-2 ring-gold" : "opacity-50 hover:opacity-100"
            }`}
          >
            <Image src={p.src} alt="" fill sizes="56px" className="object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}
