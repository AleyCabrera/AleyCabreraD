// src/components/ui/Eyebrow.tsx
import type { ReactNode } from "react";

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <div className="font-mono text-xs tracking-[0.1em] uppercase text-accent">
      {children}
    </div>
  );
}