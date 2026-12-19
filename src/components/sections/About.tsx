import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";

export function About() {
  return (
    <div className="flex flex-col lg:flex-row gap-8 lg:gap-14 items-start">
      <div className="w-full lg:flex-1 lg:basis-[500px] min-w-0">
        <Eyebrow>01 · Sobre mí</Eyebrow>
        <Heading>Una trayectoria que une infraestructura y software</Heading>
        <p className="mt-0 mb-4 text-[15px] sm:text-base leading-[1.7] text-mute">
          Soy Tecnólogo en Análisis y Desarrollo de Software y Tecnólogo en Obras Civiles, con más de cinco años de experiencia coordinando proyectos, contratistas, presupuestos y procesos de licitación en el sector de infraestructura. Esta trayectoria me ha permitido desarrollar una visión integral de la gestión de proyectos, los procesos operativos y las necesidades de las organizaciones.
        </p>
        <p className="m-0 text-[15px] sm:text-base leading-[1.7] text-mute">
          Actualmente enfoco mi desarrollo profesional en la ingeniería de software, diseñando y construyendo aplicaciones web, soluciones Full Stack, APIs e integraciones entre sistemas, explorando también tecnologías IoT e inteligencia artificial aplicada. Me interesa desarrollar soluciones tecnológicas robustas, escalables y orientadas a resolver problemas reales de negocio.
        </p>
        <p className="mt-4 mb-0 text-[15px] sm:text-base leading-[1.7] text-mute">
          Complemento mi formación con estudios en Mantenimiento Electrónico Industrial, ampliando mis conocimientos sobre sistemas electrónicos, mantenimiento y entornos industriales. Mi objetivo es integrar la ingeniería de software con las necesidades de los sectores empresarial e industrial, transformando procesos y conectando el mundo físico con las soluciones digitales.
        </p>
      </div>

      <div
        className="w-full max-w-[300px] mx-auto lg:mx-0 h-[280px] sm:h-[360px] overflow-hidden rounded-lg bg-surface border border-hairline"
        aria-label="Fotografía profesional"
      >
        <img
          src="/assets/image/AleyPhoto.jpeg"  // ✅ Ruta absoluta desde public/
          alt="Fotografía profesional de Aley Cabrera D."
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover object-center"
        />
      </div>
    </div>
  );
}