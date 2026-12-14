import type { Project } from "@/data/projects";

export function ProjectBrief({
  project,
  compact = false,
}: {
  project: Project;
  compact?: boolean;
}) {
  const highlights = compact
    ? project.technicalHighlights.slice(0, 2)
    : project.technicalHighlights;

  if (compact) {
    return (
      <div className="mt-4 space-y-2.5 text-xs leading-relaxed">
        <p className="text-muted">
          <span className="font-mono text-[10px] uppercase tracking-widest text-accent">
            Problem:{" "}
          </span>
          {project.problem}
        </p>
        <p className="text-paper/90">
          <span className="font-mono text-[10px] uppercase tracking-widest text-accent">
            Technical Decisions:{" "}
          </span>
          {project.solution}
        </p>
        <p className="text-paper/85">
          <span className="font-mono text-[10px] uppercase tracking-widest text-emerald-400">
            Outcome:{" "}
          </span>
          {project.outcome}
        </p>

        <ul className="space-y-1 pt-1 text-muted">
          {highlights.map((highlight) => (
            <li key={highlight} className="flex items-start gap-1.5">
              <span className="shrink-0 font-mono text-accent" aria-hidden>
                +
              </span>
              <span>{highlight}</span>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  return (
    <dl className="mt-7 grid gap-4">
      <div>
        <dt className="font-mono text-[10px] uppercase tracking-widest text-accent">
          Problem
        </dt>
        <dd className="mt-1.5 text-sm leading-relaxed text-muted">{project.problem}</dd>
      </div>

      <div>
        <dt className="font-mono text-[10px] uppercase tracking-widest text-accent">
          Technical Decisions
        </dt>
        <dd className="mt-1.5 text-sm leading-relaxed text-paper/90">{project.solution}</dd>
      </div>

      <div>
        <dt className="font-mono text-[10px] uppercase tracking-widest text-emerald-400">
          Outcome
        </dt>
        <dd className="mt-1.5 text-sm leading-relaxed text-paper/85">{project.outcome}</dd>
      </div>

      <div>
        <dt className="font-mono text-[10px] uppercase tracking-widest text-accent">
          Key Highlights
        </dt>
        <dd className="mt-1.5">
          <ul className="space-y-1.5 text-sm leading-relaxed text-muted">
            {highlights.map((highlight) => (
              <li key={highlight} className="flex gap-2">
                <span className="text-accent" aria-hidden>
                  +
                </span>
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </dd>
      </div>
    </dl>
  );
}
