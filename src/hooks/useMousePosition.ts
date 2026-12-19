// src/hooks/useMousePosition.ts
import { useCallback, useState } from "react";
import type { MouseEvent } from "react";

export interface MousePosition {
  x: number;
  y: number;
  width: number;
  height: number;
}

export function useMousePosition() {
    const [pos, setPos] = useState<MousePosition | null>(null);

    const onMouseMove = useCallback((e: MouseEvent<HTMLElement>) => {
        const r = e.currentTarget.getBoundingClientRect();
        setPos({
        x: Math.round(e.clientX - r.left),
        y: Math.round(e.clientY - r.top),
        width: r.width || 1,
        height: r.height || 1,
        });
    }, []);

    const onMouseLeave = useCallback(() => setPos(null), []);

    return { pos, onMouseMove, onMouseLeave };
}