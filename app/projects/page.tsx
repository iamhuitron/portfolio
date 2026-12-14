import { PROJECTS } from "@/data/projects";
import { getRepoData, getRepoReadmeImage } from "@/lib/github";
import { SITE } from "@/data/site";
import { ProjectsFilterList } from "@/components/sections/ProjectsFilterList";

export default async function ProjectsPage() {
  const enriched = await Promise.all(
    PROJECTS.map(async (project) => {
      const localImage = project.images.local?.[0] ?? null;
      const owner = project.owner ?? SITE.githubUsername;
      const [liveData, readmeImage] = await Promise.all([
        getRepoData(owner, project.slug),
        !localImage && project.images.useReadme
          ? getRepoReadmeImage(owner, project.slug)
          : Promise.resolve(null),
      ]);
      return { project, liveData, image: localImage ?? readmeImage };
    }),
  );

  return (
    <div className="mx-auto max-w-6xl px-4 pb-16 pt-8 sm:px-6 sm:pb-24 sm:pt-12">
      <header className="max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-widest text-muted">
          {String(PROJECTS.length).padStart(2, "0")} builds
        </p>
        <h1 className="font-display font-display-lg mt-3 text-[clamp(2.5rem,7vw,4.5rem)] font-medium leading-[0.98] text-paper">
          Projects
        </h1>
        <p className="mt-5 text-lg text-muted">
          Selected software products, FinTech/fiscal tools, and data pipelines. Each project is documented as Problem, Technical Decisions, and Outcome, with live repository metadata from GitHub.
        </p>
      </header>

      <ProjectsFilterList items={enriched} />
    </div>
  );
}
