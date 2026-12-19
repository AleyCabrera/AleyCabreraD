import { experience } from "@/data/experience";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";

export function Experience() {
  return (
    <>
      <Eyebrow>02 · Trayectoria</Eyebrow>
      <Heading>Experiencia</Heading>
      <div className="mt-7">
        {experience.map((item) => (
          <div
            key={`${item.company}-${item.date}`}
            className="flex flex-col gap-1.5 py-5 sm:flex-row sm:flex-wrap sm:gap-x-8 sm:gap-y-3 sm:py-[22px] border-t border-hairline"
          >
            <div className="font-mono text-xs tracking-[0.06em] text-mute uppercase sm:basis-[190px] sm:shrink-0">
              {item.date}
            </div>
            <div className="min-w-0 sm:basis-[360px] sm:flex-1">
              <div className="font-semibold text-[15px] sm:text-base">
                {item.role} · {item.company}
              </div>
              <p className="mt-2 text-[15px] sm:text-base leading-[1.6] text-mute">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}