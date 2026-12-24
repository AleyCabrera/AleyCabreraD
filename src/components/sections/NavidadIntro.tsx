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
    // closeIntro solo usa refs y setters, no necesita ser dependencia
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible]);

  if (!visible) return null;

  return createPortal(
    <div
      role="dialog"
      aria-label="Saludo de Navidad"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 99999,
        backgroundColor: "#041247",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        opacity: fading ? 0 : 1,
        transition: "opacity 0.6s ease",
        pointerEvents: fading ? "none" : "auto",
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
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />

      <button
        type="button"
        onClick={() => closeIntro()}
        style={{
          position: "absolute",
          bottom: "24px",
          right: "24px",
          padding: "8px 16px",
          fontFamily: "monospace",
          fontSize: "13px",
          color: "#ffffff",
          backgroundColor: "rgba(4, 18, 71, 0.78)",
          border: "1px solid #38bdf8",
          borderRadius: "6px",
          cursor: "pointer",
          backdropFilter: "blur(4px)",
        }}
      >
        Saltar intro ✕
      </button>
    </div>,
    document.body
  );
}