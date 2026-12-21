import {
  KNOWLEDGE_AREAS,
  type Certification,
  type CredentialType,
  type KnowledgeArea,
} from "@/types/certification";

export type SortKey = "recent" | "oldest" | "name";

export const SORT_LABELS: Record<SortKey, string> = {
  recent: "Más recientes",
  oldest: "Más antiguas",
  name: "Nombre (A-Z)",
};

export interface Filters {
  q: string;
  area: KnowledgeArea | "all";
  issuer: string; // "all" o el nombre del emisor
  type: CredentialType | "all";
  sort: SortKey;
}

export const DEFAULT_FILTERS: Filters = {
  q: "",
  area: "all",
  issuer: "all",
  type: "all",
  sort: "recent",
};

type Facet = "area" | "issuer" | "type";
export type FacetCounts = Record<Facet, Record<string, number>>;

/** Minúsculas y sin tildes: "Electrónica" -> "electronica". */
export function normalize(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

// Texto buscable calculado una sola vez por certificación.
const haystackCache = new WeakMap<Certification, string>();

function getHaystack(c: Certification): string {
  let value = haystackCache.get(c);
  if (value === undefined) {
    value = normalize(
      [
        c.name,
        c.issuer,
        c.platform ?? "",
        ...c.tags,
        ...c.areas.map((a) => KNOWLEDGE_AREAS[a]),
      ].join(" "),
    );
    haystackCache.set(c, value);
  }
  return value;
}

/** Filtros combinados con AND. `skip` ignora una dimensión (para conteos facetados). */
export function applyFilters(
  items: Certification[],
  f: Filters,
  skip?: Facet,
): Certification[] {
  const terms = normalize(f.q).split(/\s+/).filter(Boolean);

  return items.filter((c) => {
    if (skip !== "area" && f.area !== "all" && !c.areas.includes(f.area)) return false;
    if (skip !== "issuer" && f.issuer !== "all" && c.issuer !== f.issuer) return false;
    if (skip !== "type" && f.type !== "all" && c.type !== f.type) return false;
    if (terms.length === 0) return true;
    const haystack = getHaystack(c);
    return terms.every((t) => haystack.includes(t));
  });
}

const stamp = (c: Certification) => c.year * 100 + (c.month ?? 0);

export function sortCertifications(
  items: Certification[],
  sort: SortKey,
): Certification[] {
  const list = [...items];
  switch (sort) {
    case "oldest":
      return list.sort((a, b) => stamp(a) - stamp(b) || a.name.localeCompare(b.name, "es"));
    case "name":
      return list.sort((a, b) => a.name.localeCompare(b.name, "es"));
    default:
      return list.sort((a, b) => stamp(b) - stamp(a) || a.name.localeCompare(b.name, "es"));
  }
}

/** Cuántos resultados daría cada opción con los OTROS filtros ya aplicados. */
export function getFacetCounts(items: Certification[], f: Filters): FacetCounts {
  const counts: FacetCounts = { area: {}, issuer: {}, type: {} };
  const bump = (facet: Facet, key: string) => {
    counts[facet][key] = (counts[facet][key] ?? 0) + 1;
  };

  const forArea = applyFilters(items, f, "area");
  counts.area.all = forArea.length;
  forArea.forEach((c) => c.areas.forEach((a) => bump("area", a)));

  const forIssuer = applyFilters(items, f, "issuer");
  counts.issuer.all = forIssuer.length;
  forIssuer.forEach((c) => bump("issuer", c.issuer));

  const forType = applyFilters(items, f, "type");
  counts.type.all = forType.length;
  forType.forEach((c) => bump("type", c.type));

  return counts;
}

export const getIssuers = (items: Certification[]) =>
  [...new Set(items.map((c) => c.issuer))].sort((a, b) => a.localeCompare(b, "es"));

/** Solo las áreas que realmente aparecen en tus datos, en el orden del diccionario. */
export const getAreas = (items: Certification[]) =>
  (Object.keys(KNOWLEDGE_AREAS) as KnowledgeArea[]).filter((a) =>
    items.some((c) => c.areas.includes(a)),
  );