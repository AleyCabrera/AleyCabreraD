import { Link } from "react-router-dom";
import { certifications } from "@/data/education";
import { education } from "@/data/education";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";

export function Education() {
  return (
    <>
      <Eyebrow>07 · Educación</Eyebrow>
      <Heading>Formación</Heading>

      <div className="mt-6">
        {education.map((item) => (
          <div
            key={`${item.title}-${item.institution}`}
            className="flex flex-col gap-1.5 py-5 sm:flex-row sm:flex-wrap sm:gap-x-8 sm:gap-y-3 sm:py-[22px] border-t border-hairline"
          >
            <div className="font-mono text-xs tracking-[0.06em] text-mute uppercase sm:basis-[190px] sm:shrink-0">
              {item.date}
            </div>
            <div className="min-w-0 sm:basis-[360px] sm:flex-1">
              <div className="font-semibold text-[15px] sm:text-base">
                {item.title} · {item.institution}
              </div>
              {item.detail && (
                <div className="mt-1 text-[15px] sm:text-base text-mute">{item.detail}</div>
              )}
            </div>
          </div>
        ))}

        <div className="flex flex-col gap-1.5 py-5 sm:flex-row sm:flex-wrap sm:gap-x-8 sm:gap-y-3 sm:py-[22px] border-t border-hairline">
          <div className="font-mono text-xs tracking-[0.06em] text-mute uppercase sm:basis-[190px] sm:shrink-0">
            Certificaciones
          </div>
          <div className="min-w-0 sm:basis-[360px] sm:flex-1 text-[15px] sm:text-base leading-[1.7] text-mute">
            {certifications}
          </div>
          <Link
              to="/certificaciones"
              className="group mt-2.5 inline-flex w-fit items-center gap-1.5 font-mono text-xs tracking-[0.06em] uppercase text-[#b9d0f7] hover:text-ink transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b9d0f7]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#070B14] rounded-sm"
            >
              <span className="relative">
                Ver certificaciones
                <span
                  aria-hidden="true"
                  className="absolute -bottom-0.5 left-0 h-px w-0 bg-current transition-all duration-300 ease-out group-hover:w-full"
                />
              </span>
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="transition-transform duration-200 ease-out group-hover:translate-x-0.5"
              >
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </Link>
        </div>
      </div>
    </>
  );
}