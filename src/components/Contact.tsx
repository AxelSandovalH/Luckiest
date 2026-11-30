import { WHATSAPP_URL } from "./Header";

export default function Contact() {
  return (
    <section id="contacto" className="bg-navy-deep py-20 text-white sm:py-28">
      <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
        <p className="text-sm font-bold tracking-[0.3em] text-gold uppercase">
          Reserva tu viaje
        </p>
        <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
          ¿Listo para salir al mar?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-white/75">
          Escríbenos por WhatsApp o llámanos para confirmar fecha, número de
          personas y el tipo de viaje que buscas.
        </p>

        <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 text-base font-bold text-navy-deep hover:bg-gold-light transition-colors sm:w-auto"
          >
            WhatsApp: 314 357 1044
          </a>
          <a
            href="tel:+523143571044"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/40 px-7 py-3.5 text-base font-semibold text-white hover:bg-white/10 transition-colors sm:w-auto"
          >
            Llamar ahora
          </a>
        </div>

        <div className="mt-12 grid gap-6 text-sm text-white/75 sm:grid-cols-3">
          <div>
            <p className="font-semibold text-white">Ubicación</p>
            <p className="mt-1">
              Malecón del Espíritu Santo
              <br />
              Manzanillo Centro, Colima, 28200
            </p>
          </div>
          <div>
            <p className="font-semibold text-white">Teléfono</p>
            <p className="mt-1">+52 314 357 1044</p>
          </div>
          <div>
            <p className="font-semibold text-white">Síguenos</p>
            <p className="mt-1">
              <a
                href="https://www.instagram.com/luckiestfishing"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 hover:text-gold"
              >
                @luckiestfishing
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
