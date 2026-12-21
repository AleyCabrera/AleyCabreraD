import { useEffect, useRef, useState } from "react";
import type { PDFDocumentProxy, RenderTask } from "pdfjs-dist";
import * as pdfjs from "pdfjs-dist/legacy/build/pdf.mjs";
import workerUrl from "pdfjs-dist/legacy/build/pdf.worker.min.mjs?url";

pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;

const MIN_ZOOM = 0.75;
const MAX_ZOOM = 3;
const ZOOM_STEP = 0.25;
const MAX_CANVAS_PIXELS = 12_000_000; // seguro para iOS/Android de gama media

function describeError(err: unknown): string {
  const name = (err as { name?: string })?.name;
  if (name === "MissingPDFException") return "No se encontró el archivo PDF en el servidor.";
  if (name === "InvalidPDFException")
    return "El archivo no es un PDF válido. Suele pasar cuando la ruta no existe y el servidor devuelve la página principal.";
  if (name === "UnexpectedResponseException")
    return "El servidor respondió con un error al pedir el PDF.";
  return "No se pudo cargar el documento.";
}

function useElementWidth<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let timer: number | undefined;
    const observer = new ResizeObserver(([entry]) => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setWidth(Math.floor(entry.contentRect.width)), 120);
    });
    observer.observe(el);
    setWidth(Math.floor(el.clientWidth));
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, []);

  return [ref, width] as const;
}

interface PdfViewerProps {
  url: string;
  title: string;
}

export function PdfViewer({ url, title }: PdfViewerProps) {
  const [containerRef, width] = useElementWidth<HTMLDivElement>();
  const [documentState, setDocumentState] = useState<{
    url: string;
    pdf: PDFDocumentProxy | null;
    error: string | null;
  }>({ url, pdf: null, error: null });
  const [zoomState, setZoomState] = useState({ url, value: 1 });
  const currentDocument = documentState.url === url ? documentState : null;
  const pdf = currentDocument?.pdf ?? null;
  const error = currentDocument?.error ?? null;
  const zoom = zoomState.url === url ? zoomState.value : 1;

  const updateZoom = (updater: (value: number) => number) => {
    setZoomState({ url, value: updater(zoom) });
  };

  useEffect(() => {
    let cancelled = false;
    const task = pdfjs.getDocument({ url });
    task.promise
      .then((doc) => {
        if (!cancelled) setDocumentState({ url, pdf: doc, error: null });
      })
      .catch((err) => {
        if (!cancelled) {
          console.error("[PdfViewer]", url, err);
          setDocumentState({ url, pdf: null, error: describeError(err) });
        }
      });

    return () => {
      cancelled = true;
      task.destroy();
    };
  }, [url]);

  if (error) {
    return (
      <div role="alert" className="rounded-md border border-hairline bg-[#0B1120] p-6 text-center">
        <p className="font-mono text-sm text-ink">{error}</p>
        {import.meta.env.DEV && (
          <p className="mt-2 break-all font-mono text-xs text-mute">Ruta intentada: {url}</p>
        )}
        <p className="mt-3 font-mono text-xs text-mute">
          Puedes intentar abrirlo directamente con los enlaces de abajo.
        </p>
      </div>
    );
  }

  const percent = Math.round(zoom * 100);

  return (
    <div>
      {/* Barra de controles */}
      <div className="mb-3 flex items-center justify-between gap-3 font-mono text-xs text-mute">
        <span>{pdf ? `${pdf.numPages} ${pdf.numPages === 1 ? "página" : "páginas"}` : "Cargando…"}</span>
        <div className="flex items-center gap-2">
          <ZoomButton
            label="Alejar"
            onClick={() => updateZoom((z) => Math.max(MIN_ZOOM, z - ZOOM_STEP))}
            disabled={zoom <= MIN_ZOOM}
          >
            −
          </ZoomButton>
          <button
            type="button"
            onClick={() => updateZoom(() => 1)}
            aria-label="Ajustar al ancho"
            className="min-w-[3.5rem] rounded-md border border-hairline px-2 py-1.5 text-center hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b9d0f7]/60"
          >
            {percent}%
          </button>
          <ZoomButton
            label="Acercar"
            onClick={() => updateZoom((z) => Math.min(MAX_ZOOM, z + ZOOM_STEP))}
            disabled={zoom >= MAX_ZOOM}
          >
            +
          </ZoomButton>
        </div>
      </div>

      {/* Documento */}
      <div
        ref={containerRef}
        className="max-h-[75vh] overflow-auto rounded-md bg-[#0B1120] p-2 sm:p-3"
        aria-busy={!pdf}
      >
        {!pdf && (
          <div className="flex h-64 items-center justify-center font-mono text-xs text-mute">
            Cargando documento…
          </div>
        )}
        {pdf && width > 0 && (
          <div className="flex w-max min-w-full flex-col gap-3">
            {Array.from({ length: pdf.numPages }, (_, i) => (
              <PdfPage
                key={i}
                pdf={pdf}
                pageNumber={i + 1}
                cssWidth={Math.max(120, (width - 16) * zoom)}
                label={`${title}, página ${i + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function ZoomButton({
  children,
  label,
  onClick,
  disabled,
}: {
  children: React.ReactNode;
  label: string;
  onClick: () => void;
  disabled: boolean;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      disabled={disabled}
      className="h-8 w-8 rounded-md border border-hairline text-base leading-none hover:text-ink disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b9d0f7]/60"
    >
      {children}
    </button>
  );
}

interface PdfPageProps {
  pdf: PDFDocumentProxy;
  pageNumber: number;
  cssWidth: number;
  label: string;
}

function PdfPage({ pdf, pageNumber, cssWidth, label }: PdfPageProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let cancelled = false;
    let renderTask: RenderTask | undefined;

    (async () => {
      const page = await pdf.getPage(pageNumber);
      if (cancelled) return;

      const base = page.getViewport({ scale: 1 });
      const cssHeight = cssWidth * (base.height / base.width);

      // Nitidez: devicePixelRatio (máx. 2), reducido si el canvas sería demasiado grande.
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const maxByPixels = Math.sqrt(MAX_CANVAS_PIXELS / (cssWidth * cssHeight));
      const outputScale = Math.min(dpr, maxByPixels);

      const viewport = page.getViewport({ scale: (cssWidth / base.width) * outputScale });
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext("2d");
      if (!canvas || !ctx) return;

      canvas.width = Math.floor(viewport.width);
      canvas.height = Math.floor(viewport.height);
      canvas.style.width = `${cssWidth}px`;
      canvas.style.height = `${cssHeight}px`;

      renderTask = page.render({ canvasContext: ctx, viewport });
      await renderTask.promise;
    })().catch((err) => {
      if (err?.name !== "RenderingCancelledException") console.error("[PdfPage]", err);
    });

    return () => {
      cancelled = true;
      renderTask?.cancel();
    };
  }, [pdf, pageNumber, cssWidth]);

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label={label}
      className="mx-auto block bg-white shadow-lg"
    />
  );
}