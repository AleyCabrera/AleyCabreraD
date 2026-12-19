import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { certifications, type Certification } from "@/data/certifications";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";

const CATEGORIES = [
  { key: "all", label: "Todas" },
  { key: "profesional", label: "Profesional" },
  { key: "cisco", label: "CISCO" },
  { key: "google", label: "Google" },
  { key: "sena", label: "SENA" },
  { key: "platzi", label: "Platzi" },
  { key: "coursera", label: "Coursera" },
  { key: "otros", label: "Otros" },
] as const;

type CategoryKey = (typeof CATEGORIES)[number]["key"];

function sortByDateDesc(list: Certification[]) {
  return [...list].sort((a, b) => parseInt(b.date) - parseInt(a.date));
}

export function Certifications() {
  const [filter, setFilter] = useState<CategoryKey>("all");

  const counts = useMemo(() => {
    const base: Record<CategoryKey, number> = {
      all: certifications.length,
      profesional: 0,
      cisco: 0,
      google: 0,
      sena: 0,
      platzi: 0,
      coursera: 0,
      otros: 0,
    };
    certifications.forEach((c) => {
      base[c.category as CategoryKey] += 1;
    });
    return base;
  }, []);

  const filtered = useMemo(() => {
    const list =
      filter === "all"
        ? certifications
        : certifications.filter((c) => c.category === filter);
    return sortByDateDesc(list);
  }, [filter]);

  const institutions = new Set(certifications.map((c) => c.institution)).size;
  const areas = 5; // Según tu diseño original

  return (
    <main className="min-h-screen bg-[#070B14] text-ink">
      <div className="max-w-[1120px] mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-20">
        {/* Volver */}
        <Link
          to="/"
          className="group inline-flex items-center gap-1.5 font-mono text-xs tracking-[0.06em] uppercase text-mute hover:text-[#b9d0f7] transition-colors"
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="transition-transform duration-200 ease-out group-hover:-translate-x-0.5">
            <line x1="19" y1="12" x2="5" y2="12" />
            <polyline points="12 19 5 12 12 5" />
          </svg>
          Volver al portafolio
        </Link>

        {/* Hero */}
        <section className="mt-10 text-center border-b border-hairline pb-10">
          <Eyebrow>Certificaciones</Eyebrow>
          <div className="mt-3">
            <Heading>Certificaciones <span className="text-[#b9d0f7]">Profesionales</span></Heading>
          </div>
          <p className="mt-4 max-w-[640px] mx-auto text-[15px] sm:text-[17px] leading-[1.65] text-mute font-mono">
            Formación continua en ciberseguridad, redes, programación y soporte técnico
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-8 sm:gap-14">
            <Stat value={certifications.length} label="CERTIFICACIONES" />
            <Stat value={institutions} label="INSTITUCIONES" />
            <Stat value={areas} label="ÁREAS DE CONOCIMIENTO" />
          </div>
        </section>

        {/* Filtros */}
        <div className="mt-8 flex flex-wrap justify-center gap-2 sm:gap-3">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.key}
              type="button"
              onClick={() => setFilter(cat.key)}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-mono text-xs uppercase tracking-[0.06em] transition-colors ${
                filter === cat.key
                  ? "bg-[#b9d0f7] text-[#070B14] border border-[#b9d0f7]"
                  : "bg-[#0B1120] text-mute border border-hairline hover:text-ink"
              }`}
            >
              {cat.label}
              <span
                className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                  filter === cat.key
                    ? "bg-[#070B14]/15 text-[#070B14]"
                    : "bg-[#b9d0f7]/10 text-[#b9d0f7]"
                }`}
              >
                {counts[cat.key]}
              </span>
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((cert) => (
            <CertCard key={cert.credentialId} cert={cert} />
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="mt-12 text-center text-mute font-mono text-sm">
            No hay certificaciones en esta categoría.
          </p>
        )}
      </div>
    </main>
  );
}

function Stat({ value, label }: { value: number; label: string }) {
  return (
    <div className="text-center">
      <span className="block text-4xl sm:text-5xl font-light text-[#b9d0f7] font-mono">
        {value}
      </span>
      <span className="mt-1 block text-xs uppercase tracking-[0.1em] text-mute">
        {label}
      </span>
    </div>
  );
}

function CertCard({ cert }: { cert: Certification }) {
  return (
    <article className="group relative flex flex-col gap-3 rounded-lg border border-hairline bg-surface p-5 hover:border-[#b9d0f7]/30 transition-colors">
      {/* Header */}
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-hairline bg-[#0B1120] text-[#b9d0f7]">
          <i className={`${cert.icon} text-lg`} aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <span className="block truncate font-mono text-xs uppercase tracking-[0.06em] text-mute">
            {cert.institution}
          </span>
        </div>
        <span className="font-mono text-xs text-[#b9d0f7] border border-[#b9d0f7]/30 rounded px-2 py-0.5">
          {cert.date}
        </span>
      </div>

      {/* Título */}
      <h3 className="m-0 text-base font-medium leading-snug text-ink">
        {cert.name}
      </h3>

      {/* Fecha */}
      <div className="flex items-center gap-1.5 text-xs text-mute font-mono">
        <i className="far fa-calendar-alt" aria-hidden="true" />
        {cert.date}
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5">
        {cert.tags.map((tag) => (
          <span
            key={tag}
            className="rounded border border-hairline px-2 py-0.5 font-mono text-[11px] text-mute"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Acción */}
      <a
        href={cert.link}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-auto inline-flex items-center gap-1.5 pt-2 font-mono text-xs text-[#b9d0f7] hover:text-ink transition-colors"
        title="Verificar credencial"
      >
        <i className="fas fa-check-circle" aria-hidden="true" />
        Verificar credencial
        <span className="ml-auto text-[10px] text-mute">
          {cert.credentialId}
        </span>
      </a>
    </article>
  );
}