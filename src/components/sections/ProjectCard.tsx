import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useMousePosition } from "@/hooks/useMousePosition";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useHoverCapable } from "@/hooks/useHoverCapable";
import type { Project } from "@/types/portfolio";

// Cuadrado con diagonales saliendo de los vértices (crop marks)
const EXPAND_CURSOR_SVG = `<svg xmlns='http://www.w3.org/2000/svg' width='32' height='32' viewBox='0 0 32 32'><g fill='none' stroke='#B9D0F7' stroke-width='1.6' stroke-linecap='square'><rect x='10' y='10' width='12' height='12'/><path d='M10 10L3 3M22 10L29 3M10 22L3 29M22 22L29 29'/></g></svg>`;

const EXPAND_CURSOR = `url("data:image/svg+xml;utf8,${encodeURIComponent(
  EXPAND_CURSOR_SVG
)}") 16 16, crosshair`;

export function ProjectCard({ project }: { project: Project }) {
  const { pos, onMouseMove, onMouseLeave } = useMousePosition();
  const reduced = useReducedMotion();
  const hoverCapable = useHoverCapable();

  const [isOpen, setIsOpen] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const hasImage = Boolean(project.image);
  const showGlow = hoverCapable && pos !== null && !isOpen;

  const transform =
    showGlow && !reduced && pos
      ? `perspective(900px) rotateX(${((pos.y / pos.height) - 0.5) * -6}deg) rotateY(${((pos.x / pos.width) - 0.5) * 6}deg)`
      : "none";

  const glowStyle =
    showGlow && pos
      ? {
          opacity: 1,
          background: `radial-gradient(260px circle at ${pos.x}px ${pos.y}px, rgba(143,179,240,0.16), transparent 65%)`,
        }
      : { opacity: 0 };

    // Bloqueo de scroll + Escape + foco al abrir el lightbox
  useEffect(() => {
    if (!isOpen) return;

    // 1. Capturamos el valor actual del ref en una variable local al momento de abrir
    const currentTrigger = triggerRef.current;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("keydown", onKey);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const raf = requestAnimationFrame(() => closeBtnRef.current?.focus());

    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      
      // 2. Usamos la variable local en la limpieza, NO triggerRef.current
      currentTrigger?.focus?.();
    };
  }, [isOpen]);

  return (
    <>
      <article
        className="group relative overflow-hidden bg-surface border border-hairline rounded-[10px] flex flex-col min-w-0 w-full"
        style={{
          transform: isOpen ? "none" : transform,
          transition: "transform .15s ease-out, border-color .2s",
          borderColor: showGlow ? "#2C3F66" : undefined,
        }}
        onMouseMove={hoverCapable ? onMouseMove : undefined}
        onMouseLeave={hoverCapable ? onMouseLeave : undefined}
      >
        {/* Imagen / fallback con grid */}
        <button
          ref={triggerRef}
          type="button"
          disabled={!hasImage}
          onClick={() => setIsOpen(true)}
          aria-label={
            hasImage
              ? `Ampliar imagen del proyecto: ${project.title}`
              : undefined
          }
          aria-haspopup="dialog"
          className="relative z-0 flex h-[140px] sm:h-[170px] w-full items-center justify-center overflow-hidden border-b border-hairline bg-[#0A1222] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#b9d0f7]/60 disabled:cursor-default"
          style={{
            cursor: hasImage ? EXPAND_CURSOR : undefined,
            backgroundImage:
              "linear-gradient(rgba(143,179,240,.07) 1px, transparent 1px), linear-gradient(90deg, rgba(143,179,240,.07) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        >
          {hasImage ? (
            <>
              <img
                src={project.image}
                alt={project.imageAlt ?? project.title}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
              />

              {/* Degradado inferior para fundir la imagen con la tarjeta */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#0A1222] to-transparent"
              />

              {/* Pista visual de "ampliar" al hacer hover */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-2 bottom-2 inline-flex items-center gap-1.5 rounded-md border border-hairline bg-[#070B14]/80 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-mute opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100"
              >
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="15 3 21 3 21 9" />
                  <polyline points="9 21 3 21 3 15" />
                  <line x1="21" y1="3" x2="14" y2="10" />
                  <line x1="3" y1="21" x2="10" y2="14" />
                </svg>
                Ampliar
              </span>
            </>
          ) : (
            <span className="font-mono text-xs text-mute">
              [CAPTURA DEL PROYECTO]
            </span>
          )}
        </button>

        {/* Glow del mouse: encima de la imagen, debajo del texto */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-10 pointer-events-none transition-opacity duration-[250ms]"
          style={glowStyle}
        />

        {/* Contenido */}
        <div className="relative z-20 p-5 sm:p-6 flex flex-col gap-3">
          <div className="font-mono text-xs tracking-[0.1em] uppercase text-mute">
            {project.status}
          </div>
          <h3 className="m-0 text-lg sm:text-xl font-medium">
            {project.title}
          </h3>
          <p className="m-0 text-[15px] leading-[1.6] text-mute">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-2">
            {project.tags.map((t) => (
              <span
                key={t}
                className="font-mono text-[11px] sm:text-xs text-mute border border-hairline rounded px-2 py-1 sm:px-[9px] sm:py-[3px]"
              >
                {t}
              </span>
            ))}
          </div>

          <a
            href={project.href}
            className="text-sm font-medium"
            target={project.href.startsWith("http") ? "_blank" : undefined}
            rel={
              project.href.startsWith("http")
                ? "noopener noreferrer"
                : undefined
            }
          >
            {project.cta}
          </a>
        </div>
      </article>

      {/* Lightbox (portal a body para escapar del transform del tilt) */}
      {isOpen &&
        hasImage &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Vista ampliada: ${project.title}`}
            className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-8"
            onClick={() => setIsOpen(false)}
          >
            <style>{`
              @keyframes pc-modal-fade { from { opacity: 0 } to { opacity: 1 } }
              @keyframes pc-modal-zoom { from { opacity: 0; transform: scale(.96) } to { opacity: 1; transform: scale(1) } }
            `}</style>

            {/* Backdrop */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[#070B14]/92 backdrop-blur-sm"
              style={{ animation: "pc-modal-fade .2s ease-out both" }}
            />

            {/* Contenido */}
            <div
              className="relative z-10 flex max-h-[90vh] max-w-[92vw] flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={project.image}
                alt={project.imageAlt ?? project.title}
                className="max-h-[82vh] w-auto max-w-[92vw] rounded-lg border border-hairline object-contain shadow-[0_24px_80px_-20px_rgba(0,0,0,0.8)]"
                style={
                  reduced
                    ? undefined
                    : {
                        animation:
                          "pc-modal-zoom .25s cubic-bezier(.2,.8,.2,1) both",
                      }
                }
              />

              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Cerrar vista ampliada"
                className="absolute -right-2 -top-2 sm:-right-3 sm:-top-3 inline-flex h-10 w-10 items-center justify-center rounded-full border border-hairline bg-[#0B1120] text-mute hover:text-ink hover:border-[#b9d0f7]/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b9d0f7]/60"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <line x1="6" y1="6" x2="18" y2="18" />
                  <line x1="6" y1="18" x2="18" y2="6" />
                </svg>
              </button>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}