import { lazy, Suspense, useState } from "react";
import { GITHUB_URL } from "./owner";
import type { Project } from "./projectDetails";

// The markdown renderer is large, so load it only when a README is opened.
const ProjectReadmeDialog = lazy(
  () => import("@/components/ProjectReadmeDialog")
);

const LEAD = "rinamas";

interface ProjectProps {
  project: Project;
  onReadme: (project: Project) => void;
}

function ProjectLinks({ project, onReadme }: ProjectProps) {
  return (
    <div className="project-links">
      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open the ${project.title} site`}
        >
          Open the site
        </a>
      )}
      {project.url && (
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Code for ${project.title}`}
        >
          Code
        </a>
      )}
      <button
        type="button"
        aria-label={`Read more about ${project.title}`}
        onClick={() => onReadme(project)}
      >
        Read more
      </button>
    </div>
  );
}

function ShownProject({ project, onReadme }: ProjectProps) {
  return (
    <article className="shown">
      {/* A bigger target for the mouse. The text link below does the same job. */}
      <a
        className="shown-image"
        href={project.liveUrl ?? project.url ?? undefined}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={-1}
        aria-hidden="true"
      >
        <img
          src={project.shot}
          alt=""
          width={1280}
          height={800}
          loading="lazy"
          decoding="async"
        />
      </a>
      <div>
        <h3>{project.title}</h3>
        <p>{project.line}</p>
        <ProjectLinks project={project} onReadme={onReadme} />
      </div>
    </article>
  );
}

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

      <div className="work-grid">
        {shown.map(project => (
          <ShownProject
            key={project.id}
            project={project}
            onReadme={setReadme}
          />
        ))}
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
      </div>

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
