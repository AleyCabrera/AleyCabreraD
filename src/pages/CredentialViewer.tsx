import { useParams, Link, useNavigate } from "react-router-dom";
import { certifications } from "@/data/certifications";

export function CredentialViewer() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const cert = certifications.find((c) => c.credentialId === id);

  // Si no existe la credencial, redirige a certificaciones
  if (!cert) {
    return (
      <div className="min-h-screen bg-[#070B14] text-ink flex items-center justify-center">
        <div className="text-center">
          <p className="text-mute font-mono text-sm mb-4">Credencial no encontrada</p>
          <Link
            to="/certificaciones"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-[#b9d0f7] hover:text-ink transition-colors"
          >
            ← Volver a certificaciones
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#070B14] text-ink flex flex-col">
      {/* Header fijo */}
      <header className="sticky top-0 z-40 border-b border-[#121a2b] bg-[#070B14]/95 backdrop-blur-sm">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 py-4 flex items-center justify-between gap-4">
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-1.5 font-mono text-xs text-mute hover:text-[#b9d0f7] transition-colors"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
            Volver
          </button>

          <div className="text-right min-w-0">
            <div className="truncate font-mono text-xs text-mute">{cert.institution}</div>
            <div className="truncate text-sm font-medium text-ink">{cert.name}</div>
          </div>

          <a
            href={cert.link}
            download
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-hairline bg-[#0B1120] text-mute font-mono text-xs hover:text-ink hover:border-[#b9d0f7]/40 transition-colors"
            title="Descargar PDF"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            PDF
          </a>
        </div>
      </header>

      {/* Visor del PDF */}
      <main className="flex-1 flex flex-col">
        <div className="max-w-5xl mx-auto w-full px-5 sm:px-8 py-6">
          {/* Info de la credencial */}
          <div className="mb-4 flex flex-wrap items-center gap-3 font-mono text-xs text-mute">
            <span className="inline-flex items-center gap-1.5">
              <i className="fas fa-id-card text-[#b9d0f7]" />
              {cert.credentialId}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <i className="far fa-calendar-alt text-[#b9d0f7]" />
              {cert.date}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <i className="fas fa-award text-[#b9d0f7]" />
              {cert.category}
            </span>
          </div>

          {/* PDF embebido */}
          <div className="rounded-lg border border-hairline bg-surface overflow-hidden shadow-2xl">
            <iframe
              src={cert.link}
              title={`Credencial: ${cert.name}`}
              className="w-full h-[calc(100vh-220px)] min-h-[600px]"
              style={{ border: 0 }}
            />
          </div>
        </div>
      </main>
    </div>
  );
}