interface PdfViewerProps {
  url: string;
  title?: string;
}

export function PdfViewer({ url, title = "Credencial" }: PdfViewerProps) {
  return (
    <div className="relative w-full">
      {/* Visor nativo del navegador: renderiza el PDF sin PDF.js ni worker */}
      <iframe
        src={url}
        title={title}
        loading="lazy"
        className="w-full h-[calc(100vh-260px)] min-h-[640px] rounded-md border border-hairline bg-surface"
        style={{ border: 0 }}
      />

      {/* Fallback: si el navegador no muestra el PDF, el usuario puede abrirlo/descargarlo */}
      <div className="mt-3 flex items-center justify-center gap-4 font-mono text-xs text-mute">
        <span>¿No ves el documento?</span>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#b9d0f7] hover:text-ink underline"
        >
          Abrir en pestaña nueva
        </a>
        <a
          href={url}
          download
          className="text-[#b9d0f7] hover:text-ink underline"
        >
          Descargar PDF
        </a>
      </div>
    </div>
  );
}