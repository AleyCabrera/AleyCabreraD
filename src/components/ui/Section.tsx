import type { ReactNode } from "react";

interface SectionProps {
  id?: string;
  band?: boolean;
  pb?: number;
  children: ReactNode;
}

export function Section({ id, band, pb = 72, children }: SectionProps) {
  const inner = (
    <div
      className="max-w-[1120px] mx-auto px-5 sm:px-8 border-t border-hairline"
      style={{
        paddingTop: "clamp(56px, 8vw, 72px)",
        paddingBottom: `clamp(56px, 8vw, ${pb}px)`,
      }}
    >
      {children}
    </div>
  );

  return band ? (
    <section id={id} className="bg-band scroll-mt-20 sm:scroll-mt-24">
      {inner}
    </section>
  ) : (
    <section id={id} className="scroll-mt-20 sm:scroll-mt-24">
      {inner}
    </section>
  );
}