import type { ReactNode } from "react";

export function Heading({ children }: { children: ReactNode }) {
  return (
    <h2 className="font-sans text-[32px] sm:text-[40px] font-normal leading-[1.15] text-ink mt-2.5 mb-3 sm:mb-4">
      {children}
    </h2>
  );
}