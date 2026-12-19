import { useEffect, useState } from "react";

const QUERY = "(hover: hover) and (pointer: fine)";

function getInitialCapable(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia(QUERY).matches;
}

export function useHoverCapable(): boolean {
  const [capable, setCapable] = useState<boolean>(getInitialCapable);

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return;
    }

    const mq = window.matchMedia(QUERY);
    const onChange = (e: MediaQueryListEvent) => setCapable(e.matches);

    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return capable;
}