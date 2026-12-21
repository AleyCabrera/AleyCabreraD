import { lazy, Suspense } from "react";
import { useParams, useNavigate, useLocation, Link } from "react-router-dom";
import { certifications } from "@/data/certifications";
import { CREDENTIAL_TYPES, KNOWLEDGE_AREAS } from "@/types/certification";
import { getPdfUrl } from "@/lib/pdf";

const PdfViewer = lazy(() =>
  import("@/components/pdf/PdfViewer").then((m) => ({ default: m.PdfViewer })),
);

export function CredentialViewer() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const location = useLocation();

  const cert = certifications.find((c) => c.credentialId === id);

  // "default" significa que esta es la primera página que cargó la sesión (enlace directo).
  const goBack = () => {
    if (location.key !== "default") navigate(-1);
    else navigate("/certificaciones");
  };

  if (!cert) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#070B14] text-ink">
        <div className="text-center">
          <p className="mb-4 font-mono text-sm text-mute">Credencial no encontrada</p>
          <Link to="/certificaciones" className="font-mono text-xs text-[#b9d0f7] hover:text-ink">
            ← Volver a certificaciones
          </Link>
        </div>
      </div>
    );
  }

  const pdfUrl = getPdfUrl(cert.credentialId);
  const linkClass =
    "text-[#b9d0f7] underline hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b9d0f7]/60";

  return (
    <div className="flex min-h-screen flex-col bg-[#070B14] text-ink">
      <header className="sticky top-0 z-40 border-b border-[#121a2b] bg-[#070B14]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-3 sm:px-8 sm:py-4">
          <button
            type="button"
            onClick={goBack}
            className="inline-flex items-center gap-1.5 font-mono text-xs text-mute transition-colors hover:text-[#b9d0f7]"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
            Volver
          </button>

          <a
            href={pdfUrl}
            download={`${cert.credentialId}.pdf`}
            className="inline-flex items-center gap-1.5 rounded-md border border-hairline bg-[#0B1120] px-3 py-1.5 font-mono text-xs text-mute transition-colors hover:border-[#b9d0f7]/40 hover:text-ink"
            title="Descargar PDF"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            PDF
          </a>
        </div>
      </header>

      <main className="flex-1">
        <div className="mx-auto w-full max-w-5xl px-5 py-6 sm:px-8">
          {/* Título */}
          <p className="font-mono text-xs uppercase tracking-[0.06em] text-mute">
            {cert.issuer}
            {cert.platform ? ` · vía ${cert.platform}` : ""}
          </p>
          <h1 className="mt-1 text-xl font-medium leading-snug text-ink sm:text-2xl">{cert.name}</h1>

          {/* Metadatos */}
          <div className="mb-5 mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs text-mute">
            <span className="inline-flex items-center gap-1.5">
              <i className="fas fa-id-card text-[#b9d0f7]" aria-hidden="true" /> {cert.credentialId}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <i className="far fa-calendar-alt text-[#b9d0f7]" aria-hidden="true" /> {cert.year}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <i className="fas fa-award text-[#b9d0f7]" aria-hidden="true" /> {CREDENTIAL_TYPES[cert.type]}
            </span>
            <span>{cert.areas.map((a) => KNOWLEDGE_AREAS[a]).join(" · ")}</span>
          </div>

          {/* Visor */}
          <div className="rounded-lg border border-hairline bg-surface p-3 shadow-2xl sm:p-5">
            <Suspense
              fallback={
                <div className="flex h-64 items-center justify-center font-mono text-xs text-mute">
                  Cargando visor…
                </div>
              }
            >
              <PdfViewer url={pdfUrl} title={cert.name} />
            </Suspense>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 font-mono text-xs text-mute">
            <span>¿No ves el documento?</span>
            <a href={pdfUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
              Abrir en pestaña nueva
            </a>
            <a href={pdfUrl} download={`${cert.credentialId}.pdf`} className={linkClass}>
              Descargar PDF
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}