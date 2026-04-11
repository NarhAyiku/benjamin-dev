"use client";

import { useState } from "react";
import {
  Code,
  ExternalLink,
  FileText,
  Github,
  Loader2,
  Sparkles,
  Star,
} from "lucide-react";
import { trpc } from "@/lib/trpc";
import ProjectReadmeDialog from "@/components/ProjectReadmeDialog";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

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

interface OpenProject {
  name: string;
  url: string;
  liveUrl?: string | null;
}

function normalizeTopics(topics: ProjectCard["topics"]): string[] {
  if (!topics) return [];
  if (Array.isArray(topics)) return topics;
  return topics
    .split(",")
    .map(t => t.trim())
    .filter(Boolean);
}

/**
 * Deterministic 32-bit hash of a string. Used to pick stable gradient
 * stops per project name so the same project always renders the same
 * placeholder across visits.
 */
function hashString(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) {
    h = (h << 5) - h + s.charCodeAt(i);
    h |= 0;
  }
  return Math.abs(h);
}

interface Placeholder {
  background: string;
  initials: string;
}

/**
 * Build an on-brand placeholder for projects without a live screenshot.
 *
 * We rotate hues within a lavender / blue / magenta band (hue 220→310) so every
 * placeholder stays in the portfolio's visual family but each project gets its
 * own look. Initials are extracted from the repo name — first letters of the
 * first two word-chunks after splitting on `-`/`_`/` `. Falls back to the
 * first two characters if the name has no separators.
 */
function getProjectPlaceholder(name: string): Placeholder {
  const hash = hashString(name);

  const baseHue = 220 + (hash % 90); // 220 – 309
  const accentHue = (baseHue + 35) % 360;
  const angle = 110 + (hash % 100); // 110 – 209 degrees

  const background = [
    `radial-gradient(ellipse at 20% 10%, hsl(${accentHue} 95% 65% / 0.35) 0%, transparent 55%)`,
    `radial-gradient(ellipse at 80% 90%, hsl(${baseHue} 90% 55% / 0.30) 0%, transparent 55%)`,
    `linear-gradient(${angle}deg, hsl(${baseHue} 60% 12%) 0%, hsl(${accentHue} 60% 8%) 100%)`,
  ].join(", ");

  const parts = name.split(/[-_ .]+/).filter(Boolean);
  const initials =
    parts.length >= 2
      ? (parts[0][0] + parts[1][0]).toUpperCase()
      : name
          .replace(/[^A-Za-z0-9]/g, "")
          .slice(0, 2)
          .toUpperCase();

  return { background, initials: initials || "??" };
}

/**
 * Build a Microlink screenshot URL for a live site.
 *
 * Microlink's free tier returns a JSON envelope by default; `embed=screenshot.url`
 * flips the response into a 302 redirect to the actual PNG, so the URL can go
 * straight into an `<img src>`. Screenshots are cached server-side for ~30 days,
 * so repeat visits are fast and don't keep re-billing the target site.
 *
 * Docs: https://microlink.io/docs/api/parameters/screenshot
 */
function getLiveScreenshot(liveUrl: string): string {
  const params = new URLSearchParams({
    url: liveUrl,
    screenshot: "true",
    meta: "false",
    embed: "screenshot.url",
    // Match the card's 16:9 aspect ratio and a reasonable DPR for retina.
    "viewport.width": "1280",
    "viewport.height": "720",
    "viewport.deviceScaleFactor": "2",
    // Wait for network idle so SPA hydration finishes before the shot.
    waitUntil: "networkidle0",
  });
  return `https://api.microlink.io/?${params.toString()}`;
}

export default function Projects() {
  // Keep the projects list fresh: mark data stale immediately, refetch on
  // mount/tab-focus, and poll every 5 minutes while the tab is open.
  // The server-side router at server/routers.ts#github.repos already hits
  // GitHub on every call (with a DB fallback), so we just need to stop
  // TanStack Query from serving stale client-cached data forever.
  const { data: projects = [], isLoading } = trpc.github.repos.useQuery(
    undefined,
    {
      staleTime: 0,
      refetchOnMount: true,
      refetchOnWindowFocus: true,
      refetchInterval: 5 * 60 * 1000, // 5 minutes
    }
  );
  const [openProject, setOpenProject] = useState<OpenProject | null>(null);

  const handleOpen = (project: ProjectCard) => {
    setOpenProject({
      name: project.name,
      url: project.url,
      liveUrl: project.liveUrl,
    });
  };

  if (isLoading) {
    return (
      <div className="space-y-8">
        <div className="space-y-3 max-w-3xl">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight leading-tight">
            Featured <span className="gradient-text">Projects</span>
          </h2>
        </div>
        <div className="flex items-center gap-2 text-muted-foreground">
          <Loader2 className="size-4 animate-spin" />
          <span>Loading projects from GitHub…</span>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      <div className="space-y-3 max-w-3xl">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight leading-tight">
          Featured <span className="gradient-text">Projects</span>
        </h2>
        <p className="text-muted-foreground text-base md:text-lg">
          {projects.length} projects synced from GitHub — click any card to read
          the docs.
        </p>
      </div>

      {projects.length === 0 ? (
        <p className="text-muted-foreground">
          No projects found. Check back soon!
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map(project => {
            const topics = normalizeTopics(project.topics);
            const placeholder = getProjectPlaceholder(project.name);
            return (
              <Card
                key={project.id}
                role="button"
                tabIndex={0}
                aria-label={`View documentation for ${project.name}`}
                onClick={() => handleOpen(project)}
                onKeyDown={e => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleOpen(project);
                  }
                }}
                className={`group bg-gradient-gray border-border/60 rounded-xl overflow-hidden cursor-pointer transition-all hover:border-primary/40 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  project.featured
                    ? "border-primary/40 bg-gradient-primary"
                    : ""
                }`}
              >
                {/* Preview strip — live screenshot when the project has a
                    liveUrl, generative placeholder otherwise. */}
                <div className="aspect-[16/9] relative overflow-hidden">
                  {project.liveUrl ? (
                    <>
                      {/* Fallback layer under the img in case Microlink 404s */}
                      <div
                        className="absolute inset-0 bg-square-pattern"
                        style={{ background: placeholder.background }}
                      />
                      <img
                        src={getLiveScreenshot(project.liveUrl)}
                        alt={`Screenshot of ${project.name}`}
                        loading="lazy"
                        decoding="async"
                        className="absolute inset-0 size-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                        onError={e => {
                          // If the screenshot service fails, fall back to the
                          // generative placeholder beneath — never break.
                          e.currentTarget.style.display = "none";
                        }}
                      />
                    </>
                  ) : (
                    <div
                      className="absolute inset-0 flex items-center justify-center bg-square-pattern"
                      style={{ background: placeholder.background }}
                    >
                      <span className="text-6xl md:text-7xl font-black tracking-tighter text-white/15 group-hover:text-white/25 group-hover:scale-105 transition-all duration-500 transform-gpu select-none">
                        {placeholder.initials}
                      </span>
                    </div>
                  )}
                  {/* Dark gradient overlay so badges stay readable over any
                      screenshot content. */}
                  <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-transparent to-background/70 pointer-events-none" />

                  {project.featured && (
                    <Badge className="absolute top-3 left-3 gap-1 bg-primary/15 text-primary border-primary/30 backdrop-blur-sm">
                      <Sparkles className="size-3" />
                      Featured
                    </Badge>
                  )}
                  {project.liveUrl && (
                    <Badge
                      variant="outline"
                      className="absolute top-3 right-3 gap-1.5 border-emerald-400/50 text-emerald-300 bg-emerald-500/10 backdrop-blur-sm"
                    >
                      <span className="size-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      Live
                    </Badge>
                  )}
                </div>

                <div className="p-5 space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-semibold tracking-tight text-foreground group-hover:text-primary transition-colors break-words">
                      {project.name}
                    </h3>
                    {project.stars > 0 && (
                      <span className="flex items-center gap-1 text-xs text-muted-foreground shrink-0">
                        <Star className="size-3.5" />
                        {project.stars}
                      </span>
                    )}
                  </div>

                  {project.description && (
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {project.description}
                    </p>
                  )}

                  <div className="flex flex-wrap gap-1.5">
                    {project.language && (
                      <Badge variant="outline" className="text-xs gap-1">
                        <Code className="size-3" />
                        {project.language}
                      </Badge>
                    )}
                    {topics.slice(0, 3).map(topic => (
                      <Badge key={topic} variant="outline" className="text-xs">
                        {topic}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex items-center gap-4 pt-2 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1 text-primary group-hover:translate-x-0.5 transition-transform">
                      <FileText className="size-3.5" />
                      README
                    </span>
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={e => e.stopPropagation()}
                      className="flex items-center gap-1 hover:text-primary transition-colors ml-auto"
                    >
                      <Github className="size-3.5" />
                      GitHub
                    </a>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={e => e.stopPropagation()}
                        className="flex items-center gap-1 hover:text-primary transition-colors"
                      >
                        <ExternalLink className="size-3.5" />
                        Live
                      </a>
                    )}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      <ProjectReadmeDialog
        projectName={openProject?.name ?? null}
        projectUrl={openProject?.url ?? null}
        liveUrl={openProject?.liveUrl ?? null}
        open={!!openProject}
        onOpenChange={nextOpen => {
          if (!nextOpen) setOpenProject(null);
        }}
      />
    </div>
  );
}
