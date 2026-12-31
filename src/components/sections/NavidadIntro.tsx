// src/components/sections/NavidadIntro.tsx
import { useEffect, useRef, useState, useCallback } from "react";
import { createPortal } from "react-dom";

const STORAGE_KEY = "ac_navidad_2026_visto";

export default function NavidadIntro({
  desktopSrc = "/assets/video/feliz_ano.mp4",   // ✅ sin ñ
  mobileSrc = "/assets/video/feliz_ano.mp4",    // ✅ sin ñ
  expiresAfter = "2027-01-07T00:00:00-05:00",
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const closedRef = useRef(false);
  const [visible, setVisible] = useState(() => {
    if (typeof window === "undefined") return false;
    if (new Date() > new Date(expiresAfter)) return false;
    return !sessionStorage.getItem(STORAGE_KEY);
  });
  const [fading, setFading] = useState(false);
  const [started, setStarted] = useState(false); // ✅ controla si ya hubo interacción

  const [isMobile, setIsMobile] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(max-width: 768px)").matches;
  });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(max-width: 768px)");
    const onChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const closeIntro = useCallback((marcarVisto = true) => {
    if (closedRef.current) return;
    closedRef.current = true;
    if (marcarVisto) sessionStorage.setItem(STORAGE_KEY, "1");
    setFading(true);
    setTimeout(() => setVisible(false), 600);
  }, []);

  // ✅ Al hacer clic en el overlay: iniciar video CON sonido
  const handleStart = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;

    setStarted(true);
    video.muted = false;

    video.play().then(() => {
      // Reproducción iniciada con sonido
    }).catch((err) => {
      console.warn("NavidadIntro: play() falló", err);
      // Fallback: si aún falla, intentar muteado
      video.muted = true;
      video.play().catch(() => closeIntro(false));
    });
  }, [closeIntro]);

  if (!visible) return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Saludo de Navidad"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 99999,
        padding: "24px",
        boxSizing: "border-box",
        backgroundColor: "rgba(4, 12, 30, 0.78)",
        backdropFilter: "blur(8px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        opacity: fading ? 0 : 1,
        transition: "opacity 0.6s ease",
        pointerEvents: fading ? "none" : "auto",
      }}
    >
      <div
        style={{
          position: "relative",
          width: "min(900px, 100%)",
          maxHeight: "100%",
          overflow: "hidden",
          border: "1px solid rgba(186, 220, 255, 0.28)",
          borderRadius: "20px",
          backgroundColor: "#041247",
          boxShadow: "0 24px 80px rgba(0, 0, 0, 0.55)",
        }}
      >
        <video
          ref={videoRef}
          src={isMobile ? mobileSrc : desktopSrc}
          playsInline
          preload="auto"
          onEnded={() => closeIntro()}
          onError={(e) => {
            console.warn("NavidadIntro: error de video", (e.target as HTMLVideoElement).error);
            closeIntro(false);
          }}
          style={{
            display: "block",
            width: "100%",
            maxHeight: "calc(100dvh - 48px)",
            objectFit: "contain",
          }}
        />

        {/* ✅ Overlay "Toca para ver el saludo" */}
        {!started && (
          <button
            type="button"
            onClick={handleStart}
            aria-label="Reproducir saludo de Navidad con sonido"
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: "16px",
              background:
                "radial-gradient(ellipse at center, rgba(4,18,71,0.65) 0%, rgba(4,12,30,0.92) 100%)",
              border: "none",
              cursor: "pointer",
              color: "#ffffff",
              fontFamily: "var(--font-mono, monospace)",
              transition: "all 0.25s ease",
            }}
          >
            {/* Ícono de play */}
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                width: "84px",
                height: "84px",
                borderRadius: "999px",
                border: "2px solid rgba(186, 220, 255, 0.8)",
                backgroundColor: "rgba(186, 220, 255, 0.12)",
                backdropFilter: "blur(8px)",
                transition: "all 0.25s ease",
              }}
            >
              <svg width="36" height="36" viewBox="0 0 24 24" fill="#ffffff">
                <polygon points="8,5 19,12 8,19" />
              </svg>
            </span>

            <span
              style={{
                fontSize: "16px",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                fontWeight: 500,
              }}
            >
              Toca para ver el saludo 🎄
            </span>

            <span
              style={{
                fontSize: "12px",
                opacity: 0.7,
                letterSpacing: "0.04em",
              }}
            >
              Con sonido
            </span>
          </button>
        )}

        {/* Botón de cerrar (solo visible cuando el video ya arrancó) */}
        {started && (
          <button
            type="button"
            onClick={() => closeIntro()}
            aria-label="Cerrar saludo de Navidad"
            style={{
              position: "absolute",
              top: "14px",
              right: "14px",
              padding: "9px 14px",
              fontFamily: "var(--font-mono, monospace)",
              fontSize: "12px",
              color: "#ffffff",
              backgroundColor: "rgba(4, 18, 71, 0.82)",
              border: "1px solid rgba(186, 220, 255, 0.6)",
              borderRadius: "999px",
              cursor: "pointer",
              backdropFilter: "blur(8px)",
              transition: "all 0.2s ease",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.backgroundColor = "rgba(186, 220, 255, 0.2)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.backgroundColor = "rgba(4, 18, 71, 0.82)";
            }}
          >
            ✕
          </button>
        )}
      </div>
    </div>,
    document.body
  );
}