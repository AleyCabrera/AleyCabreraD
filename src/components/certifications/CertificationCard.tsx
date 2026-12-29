import { Link } from "react-router-dom";
import { CREDENTIAL_TYPES, KNOWLEDGE_AREAS, type Certification } from "@/types/certification";
import { track } from "@/lib/analytics";

export function CertificationCard({ cert }: { cert: Certification }) {
  const isAcademic = cert.type === "academic";

  return (
    <article
      className={`group relative flex flex-col gap-3 rounded-lg border bg-surface p-5 transition-colors hover:border-[#b9d0f7]/30 ${
        isAcademic ? "border-hairline border-l-2 border-l-[#b9d0f7]" : "border-hairline"
      }`}
    >
      {/* Encabezado */}
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-hairline bg-[#0B1120] text-[#b9d0f7]">
          <i className={`${cert.icon} text-lg`} aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <span className="block truncate font-mono text-xs uppercase tracking-[0.06em] text-mute">
            {cert.issuer}
          </span>
          {cert.platform && (
            <span className="block truncate font-mono text-[11px] text-mute/70">
              vía {cert.platform}
            </span>
          )}
        </div>
        <span className="rounded border border-[#b9d0f7]/30 px-2 py-0.5 font-mono text-xs text-[#b9d0f7]">
          {cert.year}
        </span>
      </div>

      {/* Título */}
      <h3 className="m-0 text-base font-medium leading-snug text-ink">{cert.name}</h3>

      {/* Tipo + áreas */}
      <div className="flex flex-wrap items-center gap-1.5">
        <span
          className={`rounded px-2 py-0.5 font-mono text-[11px] ${
            isAcademic ? "bg-[#b9d0f7]/15 text-[#b9d0f7]" : "bg-[#0B1120] text-mute"
          }`}
        >
          {CREDENTIAL_TYPES[cert.type]}
        </span>
        {cert.areas.map((a) => (
          <span key={a} className="font-mono text-[11px] text-mute">
            · {KNOWLEDGE_AREAS[a]}
          </span>
        ))}
      </div>

      {/* Tags */}
      <ul className="m-0 flex list-none flex-wrap gap-1.5 p-0">
        {cert.tags.map((tag) => (
          <li
            key={tag}
            className="rounded border border-hairline px-2 py-0.5 font-mono text-[11px] text-mute"
          >
            {tag}
          </li>
        ))}
      </ul>

      {/* Acción */}
      <Link
        to={`/credencial/${cert.credentialId}`}
        onClick={() =>
          track("view_credential", {
            credential_id: cert.credentialId,
            issuer: cert.issuer,
          })
        }
        className="mt-auto inline-flex items-center gap-1.5 pt-2 font-mono text-xs text-[#b9d0f7] transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b9d0f7]/60"
        aria-label={`Verificar credencial: ${cert.name}`}
      >
        <i className="fas fa-check-circle" aria-hidden="true" />
        Verificar credencial
        <span className="ml-auto text-[10px] text-mute">{cert.credentialId}</span>
      </Link>
    </article>
  );
}