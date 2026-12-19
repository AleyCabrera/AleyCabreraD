import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";

const STEPS = [
  {
    n: "01",
    title: "Análisis y entendimiento",
    body: "Comprendo las necesidades del cliente, identifico el problema, defino los requisitos y establezco el alcance y los objetivos del proyecto.",
  },
  {
    n: "02",
    title: "Planificación",
    body: "Establezco prioridades, etapas, cronograma, recursos y presupuesto para mantener una ejecución organizada y transparente.",
  },
  {
    n: "03",
    title: "Desarrollo y validación",
    body: "Construyo soluciones por etapas, aplicando buenas prácticas de ingeniería, control de versiones, pruebas y seguridad desde el diseño.",
  },
  {
    n: "04",
    title: "Implementación y entrega",
    body: "Realizo el despliegue, verifico el funcionamiento, entrego documentación y facilito el acompañamiento técnico posterior.",
  },
];

export function Process() {
  return (
    <>
      <Eyebrow>05 · Cómo trabajo</Eyebrow>
      <Heading>Un proceso de infraestructura aplicado al software</Heading>

      <div className="mt-6 sm:mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
        {STEPS.map((s) => (
          <div key={s.n}>
            <div className="font-mono text-[13px] text-accent">{s.n}</div>
            <h3 className="mt-2.5 mb-2 text-base sm:text-lg font-medium">{s.title}</h3>
            <p className="m-0 text-[15px] leading-[1.6] text-mute">{s.body}</p>
          </div>
        ))}
      </div>
    </>
  );
}