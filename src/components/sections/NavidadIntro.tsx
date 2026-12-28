// src/components/sections/NavidadIntro.tsx
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

const STORAGE_KEY = "ac_navidad_2026_visto";

export default function NavidadIntro({
  desktopSrc = "/assets/video/Feliza_Navidad.mp4",
  mobileSrc = "/assets/video/Feliza_Navidad.mp4",
  expiresAfter = "2027-01-07T00:00:00-05:00", // Se desactiva después de Reyes (hora de Colombia)
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const closedRef = useRef(false);
  const [visible, setVisible] = useState(() => {
    if (typeof window === "undefined") return false;
    if (new Date() > new Date(expiresAfter)) return false;
    return !sessionStorage.getItem(STORAGE_KEY);
  });
  const [fading, setFading] = useState(false);

  const isMobile =
    typeof window !== "undefined" &&
    window.matchMedia("(max-width: 768px)").matches;

  const closeIntro = (marcarVisto = true) => {
    if (closedRef.current) return;
    closedRef.current = true;
    // Si el video falló no se marca como visto: se reintenta al recargar
    if (marcarVisto) sessionStorage.setItem(STORAGE_KEY, "1");
    setFading(true);
    setTimeout(() => setVisible(false), 600);
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!visible || !video) return;

    video.muted = true; // requisito para el autoplay
    video.play().catch((err) => {
      console.warn("NavidadIntro: play() falló", err);
      if (err.name !== "AbortError") closeIntro(false);
    });

    // Respaldo: solo cierra si el video nunca arrancó
    const timer = setTimeout(() => {
      if (video.currentTime === 0) closeIntro(false);
    }, 10000);
    return () => clearTimeout(timer);
  }, [visible]);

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
          autoPlay
          muted
          playsInline
          preload="auto"
          onEnded={() => closeIntro()}
          onError={() => {
            console.warn("NavidadIntro: error de video", videoRef.current?.error);
            closeIntro(false);
          }}
          style={{
            display: "block",
            width: "100%",
            maxHeight: "calc(100dvh - 48px)",
            objectFit: "contain",
          }}
        />

        <button
          type="button"
          onClick={() => closeIntro()}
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
          }}
        >
          Saltar intro ✕
        </button>
      </div>
    </div>,
    document.body
  );
}