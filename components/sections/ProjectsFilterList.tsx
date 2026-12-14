"use client";

import { useMemo, useState } from "react";
import type { Project } from "@/data/projects";
import type { GithubRepoData } from "@/lib/github";
import { ProjectRow } from "@/components/ui/ProjectRow";
import { cn } from "@/lib/utils";

export interface EnrichedProject {
  project: Project;
  liveData: GithubRepoData | null;
  image: string | null;
}

type FilterKey = "all" | "frontend" | "fintech" | "mobile";

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "All" },
  { key: "frontend", label: "Frontend & Web" },
  { key: "fintech", label: "FinTech & Data" },
  { key: "mobile", label: "Mobile & Systems" },
];

function matchesFilter(project: Project, filter: FilterKey): boolean {
  if (filter === "all") return true;
  if (filter === "frontend") {
    return project.categories.some((c) =>
      ["Frontend & Web", "Web Development"].includes(c),
    );
  }
  if (filter === "fintech") {
    return project.categories.some((c) =>
      ["FinTech", "Data Engineering", "Data Analytics", "Databases"].includes(c),
    );
  }
  return project.categories.some((c) =>
    ["Mobile", "Systems & Networking", "Mobile & Systems", "DevOps"].includes(c),
  );
}

export function ProjectsFilterList({ items }: { items: EnrichedProject[] }) {
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");

  const filtered = useMemo(
    () => items.filter(({ project }) => matchesFilter(project, activeFilter)),
    [items, activeFilter],
  );

  return (
    <div>
      <div
        className="mt-10 flex flex-wrap items-center justify-between gap-4 border-b border-line/25 pb-5"
        role="group"
        aria-label="Filter projects by domain"
      >
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((f) => {
            const active = activeFilter === f.key;
            const count = items.filter(({ project }) =>
              matchesFilter(project, f.key),
            ).length;
            return (
              <button
                key={f.key}
                type="button"
                onClick={() => setActiveFilter(f.key)}
                aria-pressed={active}
                className={cn(
                  "inline-flex items-center gap-2 rounded-sm border px-3.5 py-1.5 font-mono text-xs uppercase tracking-widest transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ink",
                  active
                    ? "border-accent bg-accent text-ink font-semibold"
                    : "border-line/40 bg-ink-soft/40 text-muted hover:border-accent/60 hover:text-paper",
                )}
              >
                <span>{f.label}</span>
                <span
                  className={cn(
                    "text-[10px]",
                    active ? "text-ink/75" : "text-muted/70",
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <span className="font-mono text-xs uppercase tracking-widest text-muted">
          Showing {String(filtered.length).padStart(2, "0")} builds
        </span>
      </div>

      <div className="divide-y divide-line/20">
        {filtered.map(({ project, liveData, image }) => (
          <ProjectRow
            key={project.slug}
            project={project}
            liveData={liveData}
            image={image}
          />
        ))}
      </div>
    </div>
  );
}
