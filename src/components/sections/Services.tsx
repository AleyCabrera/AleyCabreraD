import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";

const SERVICES = [
  {
    n: "01",
    title: "Web y backend",
    body: "Diseño y desarrollo de aplicaciones web Full Stack, sistemas backend y APIs REST. Construcción de portales empresariales, integración de servicios, gestión de bases de datos y automatización de procesos digitales mediante Node.js, Python, PHP y WordPress.",
  },
  {
    n: "02",
    title: "IA aplicada y automatización",
    body: "Desarrollo de asistentes inteligentes, agentes de IA y sistemas RAG conectados a documentación y fuentes de información empresarial. Automatización de procesos, consultas y flujos de trabajo mediante modelos de IA generativa e integración de servicios.",
  },
  {
    n: "03",
    title: "IoT y sistemas conectados",
    body: "Desarrollo de soluciones IoT para capturar, transmitir y visualizar datos de sensores y dispositivos electrónicos. Integración de ESP32, plataformas cloud y dashboards web para supervisar variables, operaciones y condiciones de mantenimiento.",
  },
];

export function Services() {
  return (
    <>
      <Eyebrow>03 · Qué hago</Eyebrow>
      <Heading>Servicios</Heading>
      <p className="m-0 mb-6 sm:mb-8 max-w-[640px] text-[15px] sm:text-base leading-[1.6] text-mute">
        Desarrollamos soluciones tecnológicas para digitalizar procesos, optimizar operaciones y generar resultados reales en empresas y negocios.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {SERVICES.map((s) => (
          <article
            key={s.n}
            className="border border-hairline rounded-lg p-6 sm:p-7 bg-surface transition-[transform,border-color] duration-200 hover:-translate-y-[3px] hover:border-[#2C3F66]"
          >
            <div className="font-mono text-[13px] text-accent">{s.n}</div>
            <h3 className="mt-3 mb-2.5 text-lg sm:text-xl font-medium">{s.title}</h3>
            <p className="m-0 text-[15px] leading-[1.65] text-mute">{s.body}</p>
          </article>
        ))}
      </div>
    </>
  );
}