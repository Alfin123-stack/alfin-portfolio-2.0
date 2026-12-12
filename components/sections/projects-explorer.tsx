"use client";

import { useRef, useState } from "react";
import { useFlipFilter } from "@/hooks/use-flip-filter";
import type { Project, ProjectCategory } from "@/content/projects";
import { cn } from "@/lib/utils";
import { ProjectCard } from "@/components/sections/project-card";
import { FilterTabs } from "@/components/ui/filter-tabs";

type Filter = "all" | ProjectCategory;

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "internship", label: "Internship" },
  { id: "personal", label: "Personal" },
];

export function ProjectsExplorer({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const grid = useRef<HTMLDivElement>(null);

  const matches = (p: Project, f: Filter) => f === "all" || p.category === f;

  const flip = useFlipFilter(grid);

  function change(next: Filter) {
    if (next !== filter) flip(() => setFilter(next));
  }

  return (
    <div>
      <FilterTabs
        label="Filter projects"
        options={filters.map((f) => ({
          ...f,
          count: f.id === "all" ? projects.length : projects.filter((p) => p.category === f.id).length,
        }))}
        value={filter}
        onChange={change}
      />

      <div ref={grid} className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <div key={project.slug} data-flip className={cn(!matches(project, filter) && "hidden")}>
            <ProjectCard project={project} />
          </div>
        ))}
      </div>
    </div>
  );
}
