"use client";

import { useMemo, useState } from "react";
import type { Plot, Project } from "@/lib/projects";
import { generateDemoPlots } from "@/lib/projects";
import MasterplanScene from "./MasterplanScene";
import PlotInfoPanel from "./PlotInfoPanel";

export default function MasterplanExperience({
  project,
}: {
  project: Project;
}) {
  const plots = useMemo(
    () => (project.plots.length ? project.plots : generateDemoPlots(project)),
    [project]
  );
  const [selected, setSelected] = useState<Plot | null>(null);

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.6fr_1fr]">
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2rem] bg-[#DCEFFB] shadow-[0_40px_100px_-30px_rgba(23,79,130,0.4)] sm:aspect-[16/10]">
        <MasterplanScene
          project={project}
          plots={plots}
          selectedId={selected?.id ?? null}
          onSelect={setSelected}
        />
        <div className="pointer-events-none absolute bottom-4 left-4 flex gap-4 rounded-full bg-white/85 px-4 py-2 text-[11px] font-medium text-ink/70 backdrop-blur-sm">
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-sky-500" />
            Available
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
            Reserved
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-ink/30" />
            Sold
          </span>
        </div>
      </div>

      <div className="min-h-[18rem]">
        <PlotInfoPanel project={project} plot={selected} />
      </div>
    </div>
  );
}
