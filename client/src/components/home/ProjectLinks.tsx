import type { Project } from "./projectDetails";

export interface ProjectProps {
  project: Project;
  onReadme: (project: Project) => void;
}

export default function ProjectLinks({ project, onReadme }: ProjectProps) {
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
