"use client";

import { useState } from "react";
import { useBooking } from "./booking/BookingContext";

const links = [
  { href: "#servicios", label: "Servicios" },
  { href: "#barco", label: "El Barco" },
  { href: "#galeria", label: "Galería" },
  { href: "#contacto", label: "Contacto" },
];

const WHATSAPP_URL =
  "https://wa.me/523143571044?text=Hola%2C%20quiero%20reservar%20un%20viaje%20de%20pesca";

export default function Header() {
  const [open, setOpen] = useState(false);
  const { openBooking } = useBooking();

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-navy-deep/90 backdrop-blur border-b border-white/10">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 flex h-16 items-center justify-between">
        <a href="#top" className="flex items-baseline gap-2">
          <span className="text-xl font-extrabold tracking-wide text-white">
            LUCKIEST
          </span>
          <span className="text-xs font-semibold text-gold tracking-widest">
            FISHING
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-white/80 hover:text-white transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => openBooking()}
          className="hidden md:inline-flex items-center rounded-full bg-gold px-5 py-2 text-sm font-bold text-navy-deep hover:bg-gold-light transition-colors"
        >
          Reserva tu Viaje
        </button>

        <button
          aria-label="Abrir menú"
          className="md:hidden text-white"
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
            <path
              d="M4 7h16M4 12h16M4 17h16"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-white/10 bg-navy-deep px-5 py-4 flex flex-col gap-4">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="text-white/90 font-medium"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              openBooking();
            }}
            className="inline-flex items-center justify-center rounded-full bg-gold px-5 py-2 text-sm font-bold text-navy-deep"
          >
            Reserva tu Viaje
          </button>
        </div>
      )}
    </header>
  );
}

export { WHATSAPP_URL };
