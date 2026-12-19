import { skills } from "@/data/skills";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";

export function Skills() {
  return (
    <>
      <Eyebrow>06 · Experticia</Eyebrow>
      <Heading>Capacidades</Heading>

      <div className="mt-6">
        {skills.map((group) => (
          <div
            key={group.category}
            className="flex flex-col gap-1.5 py-5 sm:flex-row sm:flex-wrap sm:gap-x-8 sm:gap-y-3 sm:py-[22px] border-t border-hairline"
          >
            <div className="font-mono text-xs tracking-[0.06em] text-mute uppercase sm:basis-[190px] sm:shrink-0">
              {group.category}
            </div>
            <div className="min-w-0 flex flex-wrap gap-2 sm:basis-[360px] sm:flex-1">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="font-mono text-[11px] sm:text-xs text-mute border border-hairline rounded px-2 py-1 sm:px-[9px] sm:py-[3px]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}