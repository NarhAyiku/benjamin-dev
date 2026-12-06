import { lazy, Suspense, useState } from "react";
import { GITHUB_URL } from "./owner";
import type { Project } from "./projectDetails";

// The markdown renderer is large, so load it only when a README is opened.
const ProjectReadmeDialog = lazy(
  () => import("@/components/ProjectReadmeDialog")
);

interface WorkListProps {
  projects: readonly Project[];
  isLoading: boolean;
  openTitle: string | null;
  onToggle: (title: string) => void;
}

interface WorkRowProps {
  project: Project;
  isOpen: boolean;
  onToggle: () => void;
  onReadme: () => void;
}

function WorkRow({ project, isOpen, onToggle, onReadme }: WorkRowProps) {
  const panelId = `project-${project.id}`;
  return (
    <li className={isOpen ? "work-row is-open" : "work-row"}>
      <h3>
        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={onToggle}
        >
          <b>{project.title}</b>
          <span className="work-line">{project.line}</span>
          <span className="work-language">{project.language}</span>
          <em>{project.liveUrl ? "live" : "code"}</em>
        </button>
      </h3>
      <div id={panelId} className="work-panel" hidden={!isOpen}>
        {project.shot && (
          <img
            src={project.shot}
            alt={`${project.title} home page`}
            width={1280}
            height={800}
            loading="lazy"
            decoding="async"
          />
        )}
        {project.description && <p>{project.description}</p>}
        <div className="work-links">
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
              Open the site
            </a>
          )}
          {project.url && (
            <a href={project.url} target="_blank" rel="noopener noreferrer">
              See the code
            </a>
          )}
          <button type="button" onClick={onReadme}>
            Read more
          </button>
        </div>
      </div>
    </li>
  );
}

export default function WorkList({
  projects,
  isLoading,
  openTitle,
  onToggle,
}: WorkListProps) {
  const [readme, setReadme] = useState<Project | null>(null);

  if (isLoading) return <p className="work-note">Loading projects…</p>;
  if (projects.length === 0) {
    return (
      <p className="work-note">
        The project list didn&apos;t load.{" "}
        <a href={GITHUB_URL}>See the work on GitHub</a>.
      </p>
    );
  }

  return (
    <>
      <ul className="work-list">
        {projects.map(project => (
          <WorkRow
            key={project.id}
            project={project}
            isOpen={project.title === openTitle}
            onToggle={() => onToggle(project.title)}
            onReadme={() => setReadme(project)}
          />
        ))}
      </ul>
      {readme && (
        <Suspense fallback={null}>
          <ProjectReadmeDialog
            projectName={readme.name}
            projectUrl={readme.url}
            liveUrl={readme.liveUrl}
            open
            onOpenChange={isOpen => {
              if (!isOpen) setReadme(null);
            }}
          />
        </Suspense>
      )}
    </>
  );
}
