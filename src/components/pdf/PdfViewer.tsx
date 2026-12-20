import { useEffect, useState } from "react";

interface PdfViewerProps {
  url: string;
  title?: string;
}

export function PdfViewer({ url, title = "Credencial" }: PdfViewerProps) {
  const [src, setSrc] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let objectUrl: string | null = null;
    let cancelled = false;

    (async () => {
      try {
        setError(null);
        setSrc(null);

        // fetch() NO es una navegación → el SW no aplica navigateFallback
        const res = await fetch(url);
        if (!res.ok) throw new Error(`El servidor respondió ${res.status}`);

        const type = res.headers.get("content-type") ?? "";
        if (!type.includes("pdf")) {
          throw new Error(
            `La URL no devolvió un PDF (recibió "${type}"). Revisa el Service Worker o el nombre del archivo.`
          );
        }

        const blob = await res.blob();
        objectUrl = URL.createObjectURL(blob);
        if (!cancelled) setSrc(objectUrl);
      } catch (e) {
        if (!cancelled) setError(e instanceof Error ? e.message : "Error desconocido");
      }
    })();

    return () => {
      cancelled = true;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [url]);

  if (error) {
    return (
      <div className="py-16 text-center text-mute font-mono text-sm px-4">
        <i className="fas fa-exclamation-triangle text-amber-400 mb-2 block text-lg" />
        <p className="mb-2">No se pudo cargar el PDF</p>
        <p className="text-xs text-[#b9d0f7]/70 break-all">{error}</p>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block mt-4 font-mono text-xs text-[#b9d0f7] hover:text-ink underline"
        >
          Abrir en pestaña nueva →
        </a>
      </div>
    );
  }

  if (!src) {
    return (
      <div className="py-20 text-center text-mute font-mono text-sm">
        <i className="fas fa-spinner fa-spin text-[#b9d0f7] mb-2 block text-lg" />
        Cargando credencial…
      </div>
    );
  }

  return (
    <iframe
      src={src}
      title={title}
      className="w-full h-[calc(100vh-260px)] min-h-[640px] rounded-md bg-surface"
      style={{ border: 0 }}
    />
  );
}