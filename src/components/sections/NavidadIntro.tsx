import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

export default function NavidadIntro({
  desktopSrc = "/public/assets/video/Feliza_Navidad.mp4",
  mobileSrc = "/public/assets/video/Feliza_Navidad_Mobile.mp4",
  expiresAfter = "2027-01-07", // Se desactiva solo después de Reyes
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [visible, setVisible] = useState(() => {
    if (typeof window === "undefined") return false;
    if (new Date() > new Date(expiresAfter)) return false;
    return !sessionStorage.getItem("ac_navidad_2026_visto");
  });
  const [fading, setFading] = useState(false);

  const isMobile =
    typeof window !== "undefined" &&
    window.matchMedia("(max-width: 768px)").matches;

  const closeIntro = () => {
    if (fading) return;
    sessionStorage.setItem("ac_navidad_2026_visto", "1");
    setFading(true);
    setTimeout(() => setVisible(false), 600);
  };

  useEffect(() => {
    if (!visible) return;

    const video = videoRef.current;
    if (video) {
      video.play().catch(() => {
        // Si el navegador bloquea el autoplay, libera el portafolio de inmediato
        closeIntro();
      });
    }

    // Respaldo de seguridad por si la red tarda demasiado en cargar el video
    const fallbackTimer = setTimeout(closeIntro, 10000);
    return () => clearTimeout(fallbackTimer);
  }, [visible]);

  if (!visible) return null;

  return createPortal(
    <div
      aria-hidden="true"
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
        onEnded={closeIntro}
        onError={closeIntro}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />

      <button
        type="button"
        onClick={closeIntro}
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