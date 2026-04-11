'use client';

import { useState } from 'react';
import { Loader2, Star, Code, FileText, Globe, Sparkles } from 'lucide-react';
import { trpc } from '@/lib/trpc';
import ProjectReadmeDialog from '@/components/ProjectReadmeDialog';

// Minimal shape needed by the card — matches both the live GitHub response,
// the DB-cached fallback, and server-side featured projects. `topics` is
// string[] in the live case and a JSON-serialized string in the DB case; we
// normalize at render time.
interface ProjectCard {
  id: number;
  name: string;
  description: string | null;
  url: string;
  language: string | null;
  stars: number;
  topics?: string | string[] | null;
  liveUrl?: string | null;
  featured?: boolean | null;
}

export default function Projects() {
  const { data: projects = [], isLoading } = trpc.github.repos.useQuery();
  const [openProject, setOpenProject] = useState<{
    name: string;
    url: string;
    liveUrl?: string | null;
  } | null>(null);

  if (isLoading) {
    return (
      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-terminal-accent-bright">$ projects</h2>
        <div className="flex items-center gap-2 text-terminal-text-muted">
          <Loader2 size={20} className="animate-spin" />
          <span>loading projects from github...</span>
        </div>
      </div>
    );
  }

  const handleOpen = (project: ProjectCard) => {
    setOpenProject({
      name: project.name,
      url: project.url,
      liveUrl: project.liveUrl,
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent, project: ProjectCard) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleOpen(project);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-terminal-accent-bright mb-2">$ projects</h2>
        <p className="text-terminal-text-muted">
          {projects.length} projects synced from GitHub · click any card to read the docs
        </p>
      </div>

      <div className="space-y-6">
        {projects.map((project) => (
          <div
            key={project.id}
            role="button"
            tabIndex={0}
            aria-label={`View documentation for ${project.name}`}
            onClick={() => handleOpen(project)}
            onKeyDown={(e) => handleKeyDown(e, project)}
            className={`border p-4 transition-colors cursor-pointer focus:outline-none focus:border-terminal-accent-bright ${
              project.featured
                ? 'border-terminal-accent bg-terminal-header-bg/40 hover:bg-terminal-header-bg/60'
                : 'border-terminal-border hover:border-terminal-accent hover:bg-terminal-header-bg/30'
            }`}
          >
            <div className="flex items-start justify-between gap-4 mb-2">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-terminal-accent-bright font-bold break-words">
                    {project.name}
                  </span>
                  {project.featured && (
                    <span className="flex items-center gap-1 text-[10px] uppercase tracking-wider text-terminal-bg bg-terminal-accent px-2 py-0.5 font-bold">
                      <Sparkles size={10} />
                      Featured
                    </span>
                  )}
                  {project.liveUrl && (
                    <span className="flex items-center gap-1 text-[10px] uppercase tracking-wider text-terminal-accent-bright border border-terminal-accent-bright px-2 py-0.5 font-bold">
                      <span className="size-1.5 rounded-full bg-terminal-accent-bright animate-pulse" />
                      Live
                    </span>
                  )}
                </div>
              </div>
              {project.stars > 0 && (
                <div className="flex items-center gap-1 text-terminal-text-muted text-sm flex-shrink-0">
                  <Star size={14} />
                  <span>{project.stars}</span>
                </div>
              )}
            </div>

            {project.description && (
              <p className="text-terminal-text text-sm mb-3">{project.description}</p>
            )}

            <div className="flex flex-wrap gap-2 items-center">
              {project.language && (
                <span className="text-terminal-text-muted text-xs flex items-center gap-1">
                  <Code size={12} />
                  {project.language}
                </span>
              )}
              {project.topics && (
                <div className="flex flex-wrap gap-1">
                  {(typeof project.topics === 'string' ? project.topics.split(',') : project.topics)
                    .map((topic: string) => topic.trim())
                    .filter(Boolean)
                    .slice(0, 3)
                    .map((topic: string) => (
                      <span
                        key={topic}
                        className="text-terminal-accent text-xs px-2 py-1 border border-terminal-accent"
                      >
                        {topic}
                      </span>
                    ))}
                </div>
              )}
              <span className="flex items-center gap-1 text-terminal-accent hover:text-terminal-accent-bright text-xs ml-auto">
                <FileText size={12} />
                → view readme
              </span>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="flex items-center gap-1 text-terminal-accent-bright hover:text-terminal-accent text-xs"
                >
                  <Globe size={12} />
                  → live site
                </a>
              )}
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="text-terminal-accent hover:text-terminal-accent-bright text-xs"
              >
                → github
              </a>
            </div>
          </div>
        ))}
      </div>

      {projects.length === 0 && (
        <p className="text-terminal-text-muted">
          No projects found. Check back soon!
        </p>
      )}

      <ProjectReadmeDialog
        projectName={openProject?.name ?? null}
        projectUrl={openProject?.url ?? null}
        liveUrl={openProject?.liveUrl ?? null}
        open={!!openProject}
        onOpenChange={(nextOpen) => {
          if (!nextOpen) setOpenProject(null);
        }}
      />
    </div>
  );
}
