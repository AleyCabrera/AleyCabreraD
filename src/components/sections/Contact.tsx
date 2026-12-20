import { Eyebrow } from "@/components/ui/Eyebrow";

const FOOTER_NAV = [
  { href: "#sobre-mi", label: "Sobre mí" },
  { href: "#experiencia", label: "Experiencia" },
  { href: "#proyectos", label: "Proyectos" },
  { href: "#formacion", label: "Formación" },
];

const FOOTER_SERVICES = ["Web y backend", "IA aplicada", "IoT y sistemas conectados"];

export function Contact() {
  return (
    <>
      <Eyebrow>08 · Conectemos</Eyebrow>
      <h2 className="font-sans font-light leading-[1.15] text-ink max-w-[760px] mt-2 sm:mt-3.5 mb-4 sm:mb-5 text-[clamp(32px,8vw,64px)]">
        Construyamos algo sólido.
      </h2>
      <p className="m-0 mb-7 sm:mb-8 max-w-[560px] text-[15px] sm:text-base leading-[1.65] text-mute">
        ¿Tienes un proyecto, una oportunidad laboral o una propuesta de colaboración? Cuéntame qué necesitas y conversemos sobre cómo puedo ayudarte.
      </p>

      <div className="flex flex-col sm:flex-row gap-3 mb-10 sm:mb-[72px]">
        <a
          href="https://wa.me/573234737757"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center w-full sm:w-auto min-h-11 sm:min-h-12 px-5 sm:px-7 rounded-md bg-[#F2F5FA] text-[#070B14] font-medium text-sm sm:text-[15px]"
        >
          Escribirme por WhatsApp
        </a>
        <a
          href="/public/documents/CV/cv_acabrera.pdf"
          download
          title="Descargar CV"
          onClick={() => {
            // Google Analytics event
            (window as Window & {
              gtag?: (command: string, ...args: unknown[]) => void;
            }).gtag?.('event', 'download', {
              event_category: 'CV',
              event_label: 'cv-aley-cabrera-es.pdf',
            });
          }}
          className="inline-flex items-center justify-center w-full sm:w-auto min-h-11 sm:min-h-12 px-5 sm:px-7 rounded-md border border-[#1E2A44] bg-[#0B1120] text-mute font-medium text-sm sm:text-[15px]"
        >
          Descargar CV
        </a>
      </div>

      <div className="border-t border-hairline pt-8 sm:pt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
        <div>
          <div className="font-semibold mb-2.5">Aley Cabrera D</div>
          <p className="m-0 text-sm leading-[1.6] text-mute">
            Desarrollador Full Stack.
          </p>
          <p className="m-0 text-sm leading-[1.6] text-mute">
            Barranquilla, Colombia.
          </p>
        </div>

        <div>
          <div className="font-mono text-xs tracking-[0.1em] uppercase text-mute mb-2.5">
            Navegación
          </div>
          {FOOTER_NAV.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="block text-sm leading-loose text-mute hover:text-[#b9d0f7] transition-colors"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div>
          <div className="font-mono text-xs tracking-[0.1em] uppercase text-mute mb-2.5">
            Servicios
          </div>
          {FOOTER_SERVICES.map((s) => (
            <div key={s} className="font-mono text-xs sm:text-[13px] leading-loose text-mute">
              {s}
            </div>
          ))}
        </div>

        <div>
          <div className="font-mono text-xs tracking-[0.1em] uppercase text-mute mb-2.5">
            Contacto
          </div>

          <a
            href="mailto:contacto@aleycabrera.com?subject=Hola%20Aley"
            className="block font-mono text-xs sm:text-[13px] leading-loose text-mute hover:text-[#b9d0f7] transition-colors break-all"
          >
            contacto@aleycabrera.com
          </a>

          <a
            href="https://wa.me/573234737757"
            target="_blank"
            rel="noopener noreferrer"
            className="block font-mono text-xs sm:text-[13px] leading-loose text-mute hover:text-[#b9d0f7] transition-colors"
          >
            +57 323 473 7757
          </a>

          <a
            href="https://www.linkedin.com/in/aley-cabrera/"
            target="_blank"
            rel="noopener noreferrer"
            className="block text-sm leading-loose text-mute hover:text-[#b9d0f7] transition-colors"
          >
            LinkedIn
          </a>

          <a
            href="https://github.com/AleyCabrera"
            target="_blank"
            rel="noopener noreferrer"
            className="block text-sm leading-loose text-mute hover:text-[#b9d0f7] transition-colors"
          >
            GitHub
          </a>
        </div>
      </div>

      <div className="mt-10 sm:mt-12 text-[13px] text-mute">© 2026 Aley Cabrera D</div>
    </>
  );
}