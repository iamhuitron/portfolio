import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { ButtonLink } from "./ButtonLink";
import { cn } from "@/lib/utils";

export function ProjectActions({
  project,
  className,
}: {
  project: Project;
  className?: string;
}) {
  return (
    <div className={cn("mt-7 flex flex-wrap gap-2.5", className)}>
      {project.links.live && (
        <ButtonLink href={project.links.live} external className="px-3.5 py-2">
          Live Demo <ArrowUpRight size={13} aria-hidden />
        </ButtonLink>
      )}
      <ButtonLink
        href={project.links.github}
        external
        variant={project.links.live ? "outline" : "filled"}
        className="px-3.5 py-2"
      >
        GitHub <ArrowUpRight size={13} aria-hidden />
      </ButtonLink>
    </div>
  );
}
