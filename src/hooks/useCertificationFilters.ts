import { useCallback, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { CREDENTIAL_TYPES, KNOWLEDGE_AREAS, type Certification } from "@/types/certification";
import {
  DEFAULT_FILTERS,
  SORT_LABELS,
  applyFilters,
  getAreas,
  getFacetCounts,
  getIssuers,
  sortCertifications,
  type Filters,
} from "@/lib/certifications";

const isKey = <T extends object>(obj: T, key: string | null): key is Extract<keyof T, string> =>
  key !== null && Object.keys(obj).includes(key);

function parseFilters(params: URLSearchParams, issuers: string[]): Filters {
  const area = params.get("area");
  const type = params.get("type");
  const issuer = params.get("issuer");
  const sort = params.get("sort");

  return {
    q: params.get("q") ?? "",
    area: isKey(KNOWLEDGE_AREAS, area) ? area : "all",
    type: isKey(CREDENTIAL_TYPES, type) ? type : "all",
    issuer: issuer && issuers.includes(issuer) ? issuer : "all",
    sort: isKey(SORT_LABELS, sort) ? sort : "recent",
  };
}

export function useCertificationFilters(items: Certification[]) {
  const [params, setParams] = useSearchParams();

  const issuers = useMemo(() => getIssuers(items), [items]);
  const areas = useMemo(() => getAreas(items), [items]);
  const filters = useMemo(() => parseFilters(params, issuers), [params, issuers]);

  const setFilter = useCallback(
    <K extends keyof Filters>(key: K, value: Filters[K]) => {
      setParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          if (value === DEFAULT_FILTERS[key]) next.delete(key);
          else next.set(key, String(value));
          return next;
        },
        { replace: true },
      );
    },
    [setParams],
  );

  const reset = useCallback(() => setParams({}, { replace: true }), [setParams]);

  const results = useMemo(
    () => sortCertifications(applyFilters(items, filters), filters.sort),
    [items, filters],
  );

  const counts = useMemo(() => getFacetCounts(items, filters), [items, filters]);

  // "sort" no cuenta como filtro activo: ordenar no oculta resultados.
  const hasActiveFilters =
    filters.q !== "" ||
    filters.area !== "all" ||
    filters.issuer !== "all" ||
    filters.type !== "all";

  return { filters, setFilter, reset, results, counts, issuers, areas, hasActiveFilters };
}