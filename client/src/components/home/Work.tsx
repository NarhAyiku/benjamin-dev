import { lazy, Suspense, useState } from "react";
import { GITHUB_URL } from "./owner";
import ProjectCarousel from "./ProjectCarousel";
import type { Project } from "./projectDetails";
import ProjectLinks from "./ProjectLinks";

// The markdown renderer is large, so load it only when a README is opened.
const ProjectReadmeDialog = lazy(
  () => import("@/components/ProjectReadmeDialog")
);

const LEAD = "rinamas";

interface WorkSummaryProps {
  projects: readonly Project[];
  isLoading: boolean;
}

function WorkSummary({ projects, isLoading }: WorkSummaryProps) {
  if (isLoading) return <p>Loading projects…</p>;
  if (projects.length === 0) {
    return (
      <p>
        The project list didn&apos;t load.{" "}
        <a href={GITHUB_URL}>See the work on GitHub</a>.
      </p>
    );
  }
  const liveCount = projects.filter(project => project.liveUrl).length;
  return (
    <p>
      {projects.length} projects, {liveCount} of them live.
    </p>
  );
}

export default function Work({ projects, isLoading }: WorkSummaryProps) {
  const [readme, setReadme] = useState<Project | null>(null);
  const pictured = projects.filter(project => project.shot);
  const shown = [
    ...pictured.filter(project => project.name === LEAD),
    ...pictured.filter(project => project.name !== LEAD),
  ];
  const listed = projects.filter(project => !project.shot);

  return (
    <section id="work" aria-labelledby="work-title">
      <header>
        <h2 id="work-title" tabIndex={-1}>
          Excavators, audiobooks, phone calls and oil rigs.
        </h2>
        <WorkSummary projects={projects} isLoading={isLoading} />
      </header>

      {shown.length > 0 && (
        <ProjectCarousel projects={shown} onReadme={setReadme} />
      )}
      {listed.length > 0 && (
        <ul className="listed">
          {listed.map(project => (
            <li key={project.id}>
              <h3>{project.title}</h3>
              <p>{project.line}</p>
              <ProjectLinks project={project} onReadme={setReadme} />
            </li>
          ))}
        </ul>
      )}

      {readme && (
        <Suspense fallback={null}>
          <ProjectReadmeDialog
            projectName={readme.name}
            title={readme.title}
            projectUrl={readme.url}
            liveUrl={readme.liveUrl}
            open
            onOpenChange={isOpen => {
              if (!isOpen) setReadme(null);
            }}
          />
        </Suspense>
      )}
    </section>
  );
}
