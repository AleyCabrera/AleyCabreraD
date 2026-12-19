import { useMousePosition } from "@/hooks/useMousePosition";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useHoverCapable } from "@/hooks/useHoverCapable";

const STATS = [
  { value: "5+", label: "años en proyectos e infraestructura" },
  { value: "2+", label: "años en desarrollo de software" },
  { value: "7 / 8", label: "semestres de Ingeniería de Software" },
];

// Ajusta estas rutas a tus archivos reales
const HERO_VIDEO_WEBM = "/src/assets/video/hero-bg.webm";
const HERO_VIDEO_MP4 = "/src/assets/video/SoftwareEngieneer.mp4";
const HERO_POSTER = "/src/assets/image/hero-poster.jpg";

export function Hero() {
  const { pos, onMouseMove, onMouseLeave } = useMousePosition();
  const reduced = useReducedMotion();
  const hoverCapable = useHoverCapable();

  const glowStyle =
    pos && hoverCapable && !reduced
      ? {
          opacity: 1,
          background: `radial-gradient(420px circle at ${pos.x}px ${pos.y}px, rgba(143,179,240,0.14), transparent 70%)`,
        }
      : { opacity: 0 };

  return (
    <div
      className="relative overflow-hidden bg-[#070B14]"
      onMouseMove={hoverCapable ? onMouseMove : undefined}
      onMouseLeave={hoverCapable ? onMouseLeave : undefined}
    >
      {/* 1) VIDEO DE FONDO */}
      {!reduced ? (
        <video
          aria-hidden="true"
          tabIndex={-1}
          className="absolute inset-0 h-full w-full object-cover object-center pointer-events-none select-none opacity-[0.7]"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={HERO_POSTER}
          disablePictureInPicture
          // Refuerza muted para autoplay en iOS/Safari
          ref={(el) => {
            if (el) el.muted = true;
          }}
        >
          <source src={HERO_VIDEO_WEBM} type="video/webm" />
          <source src={HERO_VIDEO_MP4} type="video/mp4" />
        </video>
      ) : (
        // Movimiento reducido: fondo estático en vez de video
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none bg-center bg-cover bg-no-repeat opacity-[0.6]"
          style={{ backgroundImage: `url(${HERO_POSTER})` }}
        />
      )}

      {/* 2) SCRIM: oscurece detrás del título, funde bordes con #070B14 */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background: [
            // Foco oscuro detrás del título para legibilidad
            "radial-gradient(ellipse 55% 42% at 50% 28%, rgba(7,11,20,0.72) 0%, rgba(7,11,20,0.25) 60%, rgba(7,11,20,0) 85%)",
            // Viñeta que funde los bordes con el fondo de la página
            "radial-gradient(ellipse 95% 85% at 50% 50%, rgba(7,11,20,0) 45%, rgba(7,11,20,0.85) 100%)",
            // Degradado vertical: más oscuro arriba (header) y abajo (transición)
            "linear-gradient(180deg, rgba(7,11,20,0.92) 0%, rgba(7,11,20,0.45) 20%, rgba(7,11,20,0.45) 75%, rgba(7,11,20,0.98) 100%)",
          ].join(", "),
        }}
      />

      {/* 3) GRID EXISTENTE */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(143,179,240,.07) 1px, transparent 1px), linear-gradient(90deg, rgba(143,179,240,.07) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 60% at 50% 40%, #000 30%, transparent 100%)",
          maskImage:
            "radial-gradient(ellipse 70% 60% at 50% 40%, #000 30%, transparent 100%)",
        }}
      />

      {/* 4) GLOW DEL MOUSE */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none transition-opacity duration-[250ms]"
        style={glowStyle}
      />

      {/* 5) CONTENIDO */}
      <section className="relative z-10 max-w-[1120px] mx-auto px-5 sm:px-8 pt-16 pb-16 sm:pt-[112px] sm:pb-[104px] text-center">
        <h1
          className="m-0 font-light text-[clamp(48px,11vw,120px)] leading-[1.02] tracking-[-0.02em]"
          style={{
            background: "linear-gradient(180deg, #F2F5FA 20%, #5B6A85 100%)",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            WebkitTextFillColor: "transparent",
            color: "transparent",
          }}
        >
          <span className="block">Aley</span>
          <span className="block">Cabrera D.</span>
        </h1>

        <div className="mt-6 sm:mt-9 mb-3.5 text-base sm:text-[22px] font-normal text-ink">
          Desarrollador Full Stack · Gestión de Proyectos e Infraestructura
        </div>
        <p className="mx-auto mb-8 sm:mb-11 max-w-[600px] text-[15px] sm:text-[17px] leading-[1.65] text-mute">
          Más de 5 años liderando proyectos de infraestructura. Hoy construyo
          software, IoT e IA aplicada.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-3">
          <a
            href="#proyectos"
            className="inline-flex items-center justify-center w-full sm:w-auto min-h-11 sm:min-h-12 px-5 sm:px-7 rounded-md bg-[#F2F5FA] text-[#070B14] font-medium text-sm sm:text-[15px]"
          >
            Ver proyectos ↓
          </a>
          <a
            href="#contacto"
            className="inline-flex items-center justify-center w-full sm:w-auto min-h-11 sm:min-h-12 px-5 sm:px-7 rounded-md border border-[#1E2A44] bg-[#0B1120] text-mute font-medium text-sm sm:text-[15px]"
          >
            Contacto
          </a>
        </div>

        <div className="max-w-[760px] mx-auto mt-14 sm:mt-24 grid grid-cols-1 min-[420px]:grid-cols-3 gap-6 sm:gap-8">
          {STATS.map((s) => (
            <div key={s.label}>
              <div className="text-3xl sm:text-[44px] font-light text-[#F2F5FA]">
                {s.value}
              </div>
              <div className="mt-1.5 text-sm leading-[1.5] text-mute">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}