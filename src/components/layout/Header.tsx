import { useEffect, useState } from "react";
import logoImg from "@/assets/image/logo_aley.png"; // ✅ Import como módulo

const NAV = [
  { href: "#sobre-mi", label: "Sobre mí" },
  { href: "#experiencia", label: "Experiencia" },
  { href: "#servicios", label: "Servicios" },
  { href: "#proyectos", label: "Proyectos" },
  { href: "#formacion", label: "Formación" },
  { href: "#contacto", label: "Contacto" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return;
    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) setOpen(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <header className="sticky top-0 z-40 isolate border-b border-[#121a2b] bg-[#070B14] sm:bg-[rgba(7,11,20,0.82)] sm:backdrop-blur-[10px]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-4 sm:py-5 lg:py-[22px] flex items-center justify-between gap-4">

        <a
          href="#"
          aria-label="Aley Cabrera — Inicio"
          className="group inline-flex items-center gap-2.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b9d0f7]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#070B14]"
        >
          <img
            src={logoImg} // ✅ Usamos la variable importada, NO el string
            alt=""
            className="h-8 sm:h-9 w-auto select-none mix-blend-screen
                      filter-[invert(1)_hue-rotate(180deg)_brightness(1.25)_saturate(1.15)]
                      group-hover:filter-[invert(1)_hue-rotate(180deg)_brightness(1.45)_saturate(1.15)]
                      transition-[transform,filter] duration-300 ease-out group-hover:scale-[1.03]"
          />
          <span className="hidden sm:inline font-semibold text-base sm:text-lg tracking-[-0.01em] text-ink">
            ALEY CABRERA D
          </span>
        </a>

        {!open && (
          <nav className="hidden md:flex flex-wrap items-center gap-5 lg:gap-7 text-sm">
            {NAV.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-mute hover:text-[#b9d0f7] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
        )}

        <button
          type="button"
          className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-md border border-hairline text-mute hover:text-ink transition-colors"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          aria-controls={open ? "mobile-nav" : undefined}
          onClick={() => setOpen((v) => !v)}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            {open ? (
              <>
                <line x1="6" y1="6" x2="18" y2="18" />
                <line x1="6" y1="18" x2="18" y2="6" />
              </>
            ) : (
              <>
                <line x1="4" y1="7" x2="20" y2="7" />
                <line x1="4" y1="12" x2="20" y2="12" />
                <line x1="4" y1="17" x2="20" y2="17" />
              </>
            )}
          </svg>
        </button>
      </div>

      {open && (
        <>
          <div
            aria-hidden="true"
            className="fixed inset-0 z-30 bg-black/60 md:hidden"
            onClick={() => setOpen(false)}
          />
          <nav
            id="mobile-nav"
            aria-label="Principal móvil"
            className="absolute top-full left-0 right-0 z-40 border-b border-hairline bg-canvas px-5 py-3 shadow-2xl md:hidden"
          >
            {NAV.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="block py-3 text-base text-mute hover:text-[#b9d0f7] border-b border-hairline last:border-b-0"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </>
      )}
    </header>
  );
}