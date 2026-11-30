"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { SERVICES, WHATSAPP_NUMBER, type ServiceId } from "./services";
import { durationsFor, formatUSD, type DurationId } from "./pricing";

const STEPS = ["Fecha", "Tu viaje", "Pago"] as const;
const WEEKDAYS = ["Do", "Lu", "Ma", "Mi", "Ju", "Vi", "Sá"];
const TIMES = ["Mañana", "Tarde", "Flexible"] as const;
const MAX_PEOPLE = 15;

const monthFmt = new Intl.DateTimeFormat("es-MX", { month: "long", year: "numeric" });
const longDateFmt = new Intl.DateTimeFormat("es-MX", {
  weekday: "long",
  day: "numeric",
  month: "long",
});
const shortDateFmt = new Intl.DateTimeFormat("es-MX", { day: "numeric", month: "short" });

function startOfDay(d: Date) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

function capitalize(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

export default function BookingModal({
  initialService,
  onClose,
}: {
  initialService?: ServiceId;
  onClose: () => void;
}) {
  const today = useMemo(() => startOfDay(new Date()), []);
  const [step, setStep] = useState(0);
  const [month, setMonth] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1));
  const [date, setDate] = useState<Date | null>(null);
  const [service, setService] = useState<ServiceId>(initialService ?? "pesca");
  const [duration, setDuration] = useState<DurationId>(durationsFor(service)[0].id);
  const [people, setPeople] = useState(2);
  const [time, setTime] = useState<(typeof TIMES)[number]>("Mañana");
  const [notes, setNotes] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  const options = durationsFor(service);
  const selectedPrice = options.find((o) => o.id === duration) ?? options[0];

  function selectService(next: ServiceId) {
    setService(next);
    setDuration(durationsFor(next)[0].id);
  }

  // Lock page scroll, close on Escape, and move focus into the dialog.
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const days = useMemo(() => {
    const first = month.getDay();
    const count = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
    return [
      ...Array.from({ length: first }, () => null),
      ...Array.from({ length: count }, (_, i) => new Date(month.getFullYear(), month.getMonth(), i + 1)),
    ];
  }, [month]);

  const isCurrentMonth =
    month.getFullYear() === today.getFullYear() && month.getMonth() === today.getMonth();
  const serviceInfo = SERVICES.find((s) => s.id === service)!;
  const canSend = name.trim().length > 1 && phone.replace(/\D/g, "").length >= 10;

  function askOnWhatsApp() {
    if (!date) return;
    const lines = [
      "¡Hola! Quiero preguntar por un viaje en el Luckiest II 🎣",
      "",
      `• Servicio: ${serviceInfo.name} (${selectedPrice.label})`,
      `• Fecha: ${capitalize(longDateFmt.format(date))}`,
      `• Horario preferido: ${time}`,
      `• Personas: ${people}`,
      `• Nombre: ${name.trim() || "—"}`,
      `• Teléfono: ${phone.trim() || "—"}`,
    ];
    if (notes.trim()) lines.push(`• Notas: ${notes.trim()}`);
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  async function payWithStripe() {
    if (!date || !canSend) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service,
          duration,
          people,
          date: date.toISOString().slice(0, 10),
          time,
          name: name.trim(),
          phone: phone.trim(),
          notes: notes.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.url) {
        throw new Error(data.error || "No se pudo iniciar el pago.");
      }
      window.location.href = data.url;
    } catch (err) {
      setError(err instanceof Error ? err.message : "No se pudo iniciar el pago.");
      setLoading(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-navy-deep/70 backdrop-blur-sm sm:items-center sm:p-4"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-title"
        tabIndex={-1}
        className="flex max-h-[92svh] w-full max-w-md flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl outline-none sm:rounded-3xl"
      >
        {/* Header */}
        <div className="relative bg-navy-deep px-6 pb-5 pt-6 text-white">
          <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-gold">
            Luckiest II · Manzanillo
          </p>
          <h2 id="booking-title" className="mt-1 font-display text-3xl font-extrabold uppercase">
            Reserva tu viaje
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white/80 transition-colors hover:bg-white/20 hover:text-white"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
            </svg>
          </button>

          <ol className="mt-5 flex items-center gap-2 text-xs">
              {STEPS.map((label, i) => (
                <li key={label} className="flex flex-1 items-center gap-2 last:flex-none">
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold transition-colors ${
                      i < step
                        ? "bg-gold/30 text-gold"
                        : i === step
                          ? "bg-gold text-navy-deep"
                          : "bg-white/10 text-white/50"
                    }`}
                  >
                    {i < step ? "✓" : i + 1}
                  </span>
                  <span className={i === step ? "font-semibold text-white" : "text-white/50"}>
                    {label}
                  </span>
                  {i < STEPS.length - 1 && <span className="h-px flex-1 bg-white/15" />}
                </li>
              ))}
            </ol>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {step === 0 ? (
            <div>
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  aria-label="Mes anterior"
                  disabled={isCurrentMonth}
                  onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1))}
                  className="flex h-9 w-9 items-center justify-center rounded-full text-navy-deep transition-colors hover:bg-navy-deep/5 disabled:opacity-25"
                >
                  ‹
                </button>
                <p className="font-semibold text-navy-deep">{capitalize(monthFmt.format(month))}</p>
                <button
                  type="button"
                  aria-label="Mes siguiente"
                  onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1))}
                  className="flex h-9 w-9 items-center justify-center rounded-full text-navy-deep transition-colors hover:bg-navy-deep/5"
                >
                  ›
                </button>
              </div>

              <div className="mt-3 grid grid-cols-7 gap-1 text-center">
                {WEEKDAYS.map((d) => (
                  <span key={d} className="py-1 text-[11px] font-semibold uppercase text-navy-deep/40">
                    {d}
                  </span>
                ))}
                {days.map((d, i) => {
                  if (!d) return <span key={`blank-${i}`} />;
                  const past = d < today;
                  const selected = date?.getTime() === d.getTime();
                  return (
                    <button
                      key={d.toISOString()}
                      type="button"
                      disabled={past}
                      onClick={() => setDate(d)}
                      aria-pressed={selected}
                      className={`aspect-square rounded-xl text-sm font-medium transition-colors ${
                        selected
                          ? "bg-navy-deep text-white"
                          : past
                            ? "text-navy-deep/20"
                            : "text-navy-deep hover:bg-gold/20"
                      } ${d.getTime() === today.getTime() && !selected ? "ring-1 ring-gold" : ""}`}
                    >
                      {d.getDate()}
                    </button>
                  );
                })}
              </div>
            </div>
          ) : step === 1 ? (
            <div className="space-y-6">
              <fieldset>
                <legend className="text-[11px] font-bold uppercase tracking-[0.2em] text-navy-deep/50">
                  Tipo de viaje
                </legend>
                <div className="mt-2 grid gap-2">
                  {SERVICES.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => selectService(s.id)}
                      aria-pressed={service === s.id}
                      className={`flex items-center justify-between rounded-2xl border px-4 py-3 text-left transition-colors ${
                        service === s.id
                          ? "border-teal bg-teal/5"
                          : "border-navy-deep/10 hover:border-navy-deep/25"
                      }`}
                    >
                      <span>
                        <span className="block font-semibold text-navy-deep">{s.name}</span>
                        <span className="block text-xs text-navy-deep/55">{s.short}</span>
                      </span>
                      <span
                        className={`h-5 w-5 rounded-full border-2 ${
                          service === s.id ? "border-teal bg-teal shadow-[inset_0_0_0_3px_white]" : "border-navy-deep/20"
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </fieldset>

              {options.length > 1 && (
                <fieldset>
                  <legend className="text-[11px] font-bold uppercase tracking-[0.2em] text-navy-deep/50">
                    Duración
                  </legend>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    {options.map((o) => (
                      <button
                        key={o.id}
                        type="button"
                        onClick={() => setDuration(o.id)}
                        aria-pressed={duration === o.id}
                        className={`rounded-2xl border px-3 py-2.5 text-left transition-colors ${
                          duration === o.id
                            ? "border-teal bg-teal/5"
                            : "border-navy-deep/10 hover:border-navy-deep/25"
                        }`}
                      >
                        <span className="block text-sm font-semibold text-navy-deep">{o.label}</span>
                        <span className="block text-xs text-navy-deep/55">{o.hours}</span>
                        <span className="mt-1 block font-display text-lg font-bold text-navy-deep">
                          {formatUSD(o.amountCents)}
                        </span>
                      </button>
                    ))}
                  </div>
                </fieldset>
              )}

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-navy-deep/50">
                    Personas
                  </p>
                  <div className="mt-2 flex items-center justify-between rounded-2xl border border-navy-deep/10 px-2 py-1.5">
                    <button
                      type="button"
                      aria-label="Menos personas"
                      disabled={people <= 1}
                      onClick={() => setPeople((p) => p - 1)}
                      className="h-9 w-9 rounded-full text-lg text-navy-deep hover:bg-navy-deep/5 disabled:opacity-25"
                    >
                      −
                    </button>
                    <span className="font-display text-2xl font-bold text-navy-deep">{people}</span>
                    <button
                      type="button"
                      aria-label="Más personas"
                      disabled={people >= MAX_PEOPLE}
                      onClick={() => setPeople((p) => p + 1)}
                      className="h-9 w-9 rounded-full text-lg text-navy-deep hover:bg-navy-deep/5 disabled:opacity-25"
                    >
                      +
                    </button>
                  </div>
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-navy-deep/50">
                    Horario
                  </p>
                  <select
                    value={time}
                    onChange={(e) => setTime(e.target.value as (typeof TIMES)[number])}
                    className="mt-2 w-full rounded-2xl border border-navy-deep/10 bg-white px-3 py-3 font-semibold text-navy-deep"
                  >
                    {TIMES.map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </div>
              </div>

              <label className="block">
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-navy-deep/50">
                  Notas (opcional)
                </span>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={2}
                  placeholder="Especie que buscas, niños a bordo, celebraciones…"
                  className="mt-2 w-full resize-none rounded-2xl border border-navy-deep/10 px-4 py-3 text-sm text-navy-deep placeholder:text-navy-deep/35"
                />
              </label>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="rounded-2xl bg-sand px-4 py-3 text-sm text-navy-deep">
                <p className="font-semibold">
                  {serviceInfo.name} · {selectedPrice.label}
                </p>
                <p className="text-navy-deep/65">
                  {date && capitalize(shortDateFmt.format(date))} · {time} · {people}{" "}
                  {people === 1 ? "persona" : "personas"}
                </p>
                <p className="mt-2 flex items-baseline justify-between border-t border-navy-deep/10 pt-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-navy-deep/50">
                    Total
                  </span>
                  <span className="font-display text-2xl font-bold text-navy-deep">
                    {formatUSD(selectedPrice.amountCents)}
                  </span>
                </p>
              </div>
              <label className="block">
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-navy-deep/50">
                  Nombre
                </span>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  autoComplete="name"
                  placeholder="¿Cómo te llamas?"
                  className="mt-2 w-full rounded-2xl border border-navy-deep/10 px-4 py-3 text-navy-deep placeholder:text-navy-deep/35"
                />
              </label>
              <label className="block">
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-navy-deep/50">
                  WhatsApp / Teléfono
                </span>
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  placeholder="10 dígitos"
                  className="mt-2 w-full rounded-2xl border border-navy-deep/10 px-4 py-3 text-navy-deep placeholder:text-navy-deep/35"
                />
              </label>
              {error && (
                <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-600">{error}</p>
              )}
              <p className="text-xs text-navy-deep/50">
                Pagas con tarjeta de forma segura con Stripe. ¿Prefieres preguntar
                antes?{" "}
                <button
                  type="button"
                  onClick={askOnWhatsApp}
                  className="font-semibold text-teal underline underline-offset-2"
                >
                  Escríbenos por WhatsApp
                </button>
                .
              </p>
            </div>
          )}
        </div>

        {/* Footer actions */}
        <div className="flex gap-3 border-t border-navy-deep/10 px-6 py-4">
          {step > 0 && (
            <button
              type="button"
              disabled={loading}
              onClick={() => setStep(step - 1)}
              className="rounded-full border border-navy-deep/15 px-5 py-3 text-sm font-semibold text-navy-deep hover:bg-navy-deep/5 disabled:opacity-40"
            >
              ← Atrás
            </button>
          )}
          {step < 2 ? (
            <button
              type="button"
              disabled={step === 0 && !date}
              onClick={() => setStep(step + 1)}
              className="flex-1 rounded-full bg-navy-deep px-5 py-3 font-display text-lg font-bold uppercase tracking-wider text-white transition-colors hover:bg-navy disabled:bg-navy-deep/20"
            >
              {step === 0
                ? date
                  ? `Continuar — ${shortDateFmt.format(date)}`
                  : "Elige una fecha"
                : `Continuar → ${formatUSD(selectedPrice.amountCents)}`}
            </button>
          ) : (
            <button
              type="button"
              disabled={!canSend || loading}
              onClick={payWithStripe}
              className="flex flex-1 items-center justify-center gap-2 rounded-full bg-gold px-5 py-3 font-display text-lg font-bold uppercase tracking-wider text-navy-deep transition-colors hover:bg-gold-light disabled:bg-navy-deep/20 disabled:text-white"
            >
              {loading ? "Redirigiendo…" : `Pagar ${formatUSD(selectedPrice.amountCents)}`}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
