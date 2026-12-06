import {
  FEATURED_PROJECTS,
  findFeaturedProject,
  getLiveUrlOverride,
  isHiddenRepo,
} from "./featuredProjects";

/** A project as the frontend card renders it. */
export interface PublicProject {
  id: number;
  name: string;
  description: string | null;
  /** GitHub page, or null when the repo is private and visitors would get a 404. */
  url: string | null;
  language: string | null;
  stars: number;
  updatedAt: string;
  topics: string[];
  liveUrl?: string;
  featured?: boolean;
}

/** A repo from either the live GitHub response or the database cache. */
export interface SourceRepo {
  id: number;
  name: string;
  description: string | null;
  url: string;
  language: string | null;
  stars: number;
  updatedAt: string | Date;
  topics?: string[] | string | null;
  /** Live response only. The database cache has no column for it. */
  homepage?: string | null;
}

/** The database cache stores topics as a JSON string; GitHub sends an array. */
export function parseTopics(topics: SourceRepo["topics"]): string[] {
  if (!topics) return [];
  if (Array.isArray(topics)) return topics;
  try {
    const parsed: unknown = JSON.parse(topics);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((topic): topic is string => typeof topic === "string");
  } catch {
    return [];
  }
}

/** GitHub's `homepage` is free text, so only accept real web addresses. */
export function toLiveUrl(homepage?: string | null): string | undefined {
  if (!homepage || !URL.canParse(homepage)) return undefined;
  const { protocol } = new URL(homepage);
  return protocol === "https:" || protocol === "http:" ? homepage : undefined;
}

function toPublicProject(repo: SourceRepo): PublicProject {
  return {
    id: repo.id,
    name: repo.name,
    description: repo.description,
    url: repo.url,
    language: repo.language,
    stars: repo.stars,
    updatedAt: new Date(repo.updatedAt).toISOString(),
    topics: parseTopics(repo.topics),
    liveUrl: getLiveUrlOverride(repo.name) ?? toLiveUrl(repo.homepage),
  };
}

// Synthetic negative IDs so React keys don't collide with real GitHub IDs.
const featured: readonly PublicProject[] = FEATURED_PROJECTS.map(
  (project, index) => ({
    id: -(index + 1),
    name: project.name,
    description: project.description,
    url: project.githubUrl ?? null,
    language: project.language,
    stars: 0,
    updatedAt: new Date().toISOString(),
    topics: project.topics,
    liveUrl: project.liveUrl,
    featured: true,
  })
);

/**
 * Featured projects first, then every other synced repo that isn't hidden. A
 * featured project gets its code link from the synced repos, which are public.
 */
export function buildProjectList(
  repos: readonly SourceRepo[]
): PublicProject[] {
  return [
    ...featured.map(project => ({
      ...project,
      url:
        project.url ??
        repos.find(repo => repo.name === project.name)?.url ??
        null,
    })),
    ...repos
      .filter(repo => !isHiddenRepo(repo.name))
      .filter(repo => !findFeaturedProject(repo.name))
      .map(toPublicProject),
  ];
}
