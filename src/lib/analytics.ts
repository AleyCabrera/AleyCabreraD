/**
 * Integración con Google Analytics vía GTM.
 * Tipos TS para que el compilador te avise si envías un evento mal escrito.
 */

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: (command: string, ...args: unknown[]) => void;
  }
}

// Catálogo de eventos que tu portafolio dispara.
// Agrega aquí los nuevos para tener autocompletado en toda la app.
export type AnalyticsEvent =
  | { name: "page_view"; params: { page_title: string; page_path: string } }
  | { name: "view_credential"; params: { credential_id: string; issuer: string } }
  | { name: "download_cv"; params: { file: string } }
  | { name: "filter_change"; params: { dimension: string; value: string } }
  | { name: "click_project"; params: { project_id: string; cta: string } }
  | { name: "click_contact"; params: { channel: string } };

/**
 * Envía un evento a GA4 vía GTM.
 * Si GTM no cargó (adblock, offline), falla en silencio.
 */
export function track<T extends AnalyticsEvent>(
  event: T["name"],
  params: T["params"],
): void {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", event, params);
}

/**
 * Hook para trackear vistas de página automáticamente con React Router.
 * Úsalo UNA VEZ en App.tsx o en el layout raíz.
 */
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export function usePageViewTracking(): void {
  const { pathname, search } = useLocation();

  useEffect(() => {
    track("page_view", {
      page_title: document.title,
      page_path: pathname + search,
    });
  }, [pathname, search]);
}