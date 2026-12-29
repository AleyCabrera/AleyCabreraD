import { CREDENTIAL_TYPES, KNOWLEDGE_AREAS, type KnowledgeArea } from "@/types/certification";
import { SORT_LABELS, type FacetCounts, type Filters, type SortKey } from "@/lib/certifications";
import { track } from "@/lib/analytics";

interface Props {
  filters: Filters;
  onChange: <K extends keyof Filters>(key: K, value: Filters[K]) => void;
  onReset: () => void;
  hasActiveFilters: boolean;
  counts: FacetCounts;
  issuers: string[];
  areas: KnowledgeArea[];
}

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b9d0f7]/60";

export function CertificationFilters({
  filters,
  onChange,
  onReset,
  hasActiveFilters,
  counts,
  issuers,
  areas,
}: Props) {
  // Wrapper que trackea el cambio de filtro (excepto sort)
  const handleChange = <K extends keyof Filters>(key: K, value: Filters[K]) => {
    onChange(key, value);

    // No trackear sort: solo reordena, no filtra
    if (key === "sort") return;

    // Trackear búsqueda, área, institución y tipo
    if (key === "q" && typeof value === "string") {
      track("filter_change", { dimension: "search", value: value || "(vacío)" });
    } else if (key === "area" && typeof value === "string") {
      track("filter_change", { dimension: "area", value });
    } else if (key === "issuer" && typeof value === "string") {
      track("filter_change", { dimension: "issuer", value });
    } else if (key === "type" && typeof value === "string") {
      track("filter_change", { dimension: "type", value });
    }
  };

  // Wrapper para el reset
  const handleReset = () => {
    onReset();
    track("filter_change", { dimension: "reset", value: "all" });
  };

  return (
    <div role="search" aria-label="Filtrar certificaciones" className="mt-8 space-y-5">
      {/* Búsqueda */}
      <div className="relative mx-auto max-w-[560px]">
        <label htmlFor="cert-search" className="sr-only">
          Buscar certificaciones
        </label>
        <input
          id="cert-search"
          type="search"
          value={filters.q}
          onChange={(e) => handleChange("q", e.target.value)}
          placeholder="Buscar por nombre, institución o tecnología..."
          autoComplete="off"
          className={`w-full rounded-lg border border-hairline bg-[#0B1120] px-4 py-3 font-mono text-sm text-ink placeholder:text-mute ${focusRing}`}
        />
      </div>

      {/* Áreas */}
      <div
        role="group"
        aria-label="Área de conocimiento"
        className="flex flex-wrap justify-center gap-2 sm:gap-3"
      >
        <AreaChip
          label="Todas"
          count={counts.area.all ?? 0}
          active={filters.area === "all"}
          onClick={() => handleChange("area", "all")}
        />
        {areas.map((area) => {
          const count = counts.area[area] ?? 0;
          const active = filters.area === area;
          return (
            <AreaChip
              key={area}
              label={KNOWLEDGE_AREAS[area]}
              count={count}
              active={active}
              disabled={count === 0 && !active}
              onClick={() => handleChange("area", area)}
            />
          );
        })}
      </div>

      {/* Selects */}
      <div className="flex flex-wrap items-end justify-center gap-4">
        <Select
          id="cert-issuer"
          label="Institución"
          value={filters.issuer}
          onChange={(v) => handleChange("issuer", v)}
          options={[
            { value: "all", label: `Todas (${counts.issuer.all ?? 0})` },
            ...issuers.map((i) => {
              const n = counts.issuer[i] ?? 0;
              return { value: i, label: `${i} (${n})`, disabled: n === 0 && filters.issuer !== i };
            }),
          ]}
        />
        <Select
          id="cert-type"
          label="Tipo de credencial"
          value={filters.type}
          onChange={(v) => handleChange("type", v as Filters["type"])}
          options={[
            { value: "all", label: `Todos (${counts.type.all ?? 0})` },
            ...(Object.keys(CREDENTIAL_TYPES) as (keyof typeof CREDENTIAL_TYPES)[]).map((t) => {
              const n = counts.type[t] ?? 0;
              return {
                value: t,
                label: `${CREDENTIAL_TYPES[t]} (${n})`,
                disabled: n === 0 && filters.type !== t,
              };
            }),
          ]}
        />
        <Select
          id="cert-sort"
          label="Ordenar por"
          value={filters.sort}
          onChange={(v) => handleChange("sort", v as SortKey)}
          options={(Object.keys(SORT_LABELS) as SortKey[]).map((s) => ({
            value: s,
            label: SORT_LABELS[s],
          }))}
        />
        {hasActiveFilters && (
          <button
            type="button"
            onClick={handleReset}
            className={`rounded-lg border border-hairline px-4 py-2 font-mono text-xs uppercase tracking-[0.06em] text-mute transition-colors hover:text-ink ${focusRing}`}
          >
            Limpiar filtros
          </button>
        )}
      </div>
    </div>
  );
}

function AreaChip({
  label,
  count,
  active,
  disabled,
  onClick,
}: {
  label: string;
  count: number;
  active: boolean;
  disabled?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      disabled={disabled}
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 font-mono text-xs uppercase tracking-[0.06em] transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${focusRing} ${
        active
          ? "border-[#b9d0f7] bg-[#b9d0f7] text-[#070B14]"
          : "border-hairline bg-[#0B1120] text-mute hover:text-ink"
      }`}
    >
      {label}
      <span
        className={`rounded-full px-1.5 py-0.5 text-[10px] ${
          active ? "bg-[#070B14]/15 text-[#070B14]" : "bg-[#b9d0f7]/10 text-[#b9d0f7]"
        }`}
      >
        {count}
      </span>
    </button>
  );
}

function Select({
  id,
  label,
  value,
  onChange,
  options,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string; disabled?: boolean }[];
}) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="font-mono text-[11px] uppercase tracking-[0.08em] text-mute">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`rounded-lg border border-hairline bg-[#0B1120] px-3 py-2 font-mono text-xs text-ink ${focusRing}`}
      >
        {options.map((o) => (
          <option key={o.value} value={o.value} disabled={o.disabled}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}