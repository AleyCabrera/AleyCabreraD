import { useState } from "react";
import { projects } from "@/data/projects";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { ProjectCard } from "./ProjectCard";

const FILTERS = [
  { key: "all", label: "Todos" },
  { key: "real", label: "Cliente real" },
  { key: "personal", label: "Personal" },
  { key: "academico", label: "Académico" },
] as const;

type FilterKey = (typeof FILTERS)[number]["key"];

export function Projects() {
  const [filter, setFilter] = useState<FilterKey>("all");
  const visible = projects.filter((p) => filter === "all" || p.category === filter);

  return (
    <>
      <Eyebrow>04 · Mi trabajo</Eyebrow>
      <Heading>Proyectos</Heading>
      <p className="m-0 mb-5 sm:mb-6 max-w-[640px] text-[15px] sm:text-base text-mute">
        Filtra por estado. Cada proyecto indica si es de cliente real, personal o académico.
      </p>

      <div className="flex flex-wrap gap-2 sm:gap-2.5 mb-5 sm:mb-7">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            type="button"
            onClick={() => setFilter(f.key)}
            className={`font-sans font-medium text-xs sm:text-sm min-h-10 px-4 sm:px-[18px] rounded-full cursor-pointer transition-colors ${
              filter === f.key
                ? "bg-[#F2F5FA] text-[#070B14] border border-[#F2F5FA]"
                : "bg-transparent text-mute border border-hairline hover:text-ink hover:border-[#2C3F66]"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {visible.map((p) => (
          <ProjectCard key={p.id} project={p} />
        ))}
      </div>
    </>
  );
}