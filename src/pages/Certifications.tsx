import { Link } from "react-router-dom";
import { certifications } from "@/data/certifications";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { CertificationCard } from "@/components/certifications/CertificationCard";
import { CertificationFilters } from "@/components/certifications/CertificationFilters";
import { useCertificationFilters } from "@/hooks/useCertificationFilters";

const totalIssuers = new Set(certifications.map((c) => c.issuer)).size;
const totalAreas = new Set(certifications.flatMap((c) => c.areas)).size;

export function Certifications() {
  const { filters, setFilter, reset, results, counts, issuers, areas, hasActiveFilters } =
    useCertificationFilters(certifications);

  return (
    <main className="min-h-screen bg-[#070B14] text-ink">
      <div className="mx-auto max-w-[1120px] px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
        <Link
          to="/"
          className="group inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.06em] text-mute transition-colors hover:text-[#b9d0f7]"
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="transition-transform duration-200 ease-out group-hover:-translate-x-0.5">
            <line x1="19" y1="12" x2="5" y2="12" />
            <polyline points="12 19 5 12 12 5" />
          </svg>
          Volver al portafolio
        </Link>

        {/* Hero */}
        <section className="mt-10 border-b border-hairline pb-10 text-center">
          <Eyebrow>Certificaciones</Eyebrow>
          <div className="mt-3">
            <Heading>
              Certificaciones <span className="text-[#b9d0f7]">Profesionales</span>
            </Heading>
          </div>
          <p className="mx-auto mt-4 max-w-[640px] font-mono text-[15px] leading-[1.65] text-mute sm:text-[17px]">
            Formación continua en ciberseguridad, redes, programación y soporte técnico
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-8 sm:gap-14">
            <Stat value={certifications.length} label="CERTIFICACIONES" />
            <Stat value={totalIssuers} label="INSTITUCIONES" />
            <Stat value={totalAreas} label="ÁREAS DE CONOCIMIENTO" />
          </div>
        </section>

        <CertificationFilters
          filters={filters}
          onChange={setFilter}
          onReset={reset}
          hasActiveFilters={hasActiveFilters}
          counts={counts}
          issuers={issuers}
          areas={areas}
        />

        <p
          aria-live="polite"
          className="mt-8 text-center font-mono text-xs uppercase tracking-[0.06em] text-mute"
        >
          {results.length} de {certifications.length} certificaciones
        </p>

        {results.length > 0 ? (
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {results.map((cert) => (
              <CertificationCard key={cert.credentialId} cert={cert} />
            ))}
          </div>
        ) : (
          <div className="mt-12 text-center">
            <p className="font-mono text-sm text-mute">
              Ninguna certificación coincide con esos filtros.
            </p>
            <button
              type="button"
              onClick={reset}
              className="mt-4 rounded-lg border border-[#b9d0f7]/40 px-4 py-2 font-mono text-xs uppercase tracking-[0.06em] text-[#b9d0f7] transition-colors hover:bg-[#b9d0f7]/10"
            >
              Limpiar filtros
            </button>
          </div>
        )}
      </div>
    </main>
  );
}

function Stat({ value, label }: { value: number; label: string }) {
  return (
    <div className="text-center">
      <span className="block font-mono text-4xl font-light text-[#b9d0f7] sm:text-5xl">{value}</span>
      <span className="mt-1 block text-xs uppercase tracking-[0.1em] text-mute">{label}</span>
    </div>
  );
}