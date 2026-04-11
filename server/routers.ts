import { z } from "zod";
import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { fetchGitHubRepos, fetchGitHubRepo, fetchGitHubReadme } from "./github";
import {
  syncGitHubProjects,
  getGitHubProjects,
  upsertProjectReadme,
  getProjectReadme,
} from "./db";
import { loadLocalReadme } from "./readmeFallback";
import {
  FEATURED_PROJECTS,
  findFeaturedProject,
  getLiveUrlOverride,
} from "./featuredProjects";

/**
 * Shape of a project as rendered by the frontend card. Both the live GitHub
 * response and the featured registry conform to this; `topics` is either a
 * string[] (live) or a JSON string (DB cache) — the client normalizes.
 */
type PublicProject = {
  id: number;
  name: string;
  description: string | null;
  url: string;
  language: string | null;
  stars: number;
  updatedAt: string;
  topics: string[] | string | null;
  liveUrl?: string;
  featured?: boolean;
};

// Synthetic negative IDs so React keys don't collide with real GitHub IDs.
const featuredAsProjects: PublicProject[] = FEATURED_PROJECTS.map((p, idx) => ({
  id: -(idx + 1),
  name: p.name,
  description: p.description,
  url: p.githubUrl,
  language: p.language,
  stars: 0,
  updatedAt: new Date().toISOString(),
  topics: p.topics,
  liveUrl: p.liveUrl,
  featured: true,
}));

const readmeInput = z.object({
  name: z
    .string()
    .min(1)
    .max(255)
    // Only allow characters that could legitimately appear in a GitHub repo slug
    .regex(/^[A-Za-z0-9._-]+$/, "Invalid project name"),
});

type ReadmeResponse = {
  content: string | null;
  source: "github" | "cached" | "local" | null;
};

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  github: router({
    repos: publicProcedure.query(async (): Promise<PublicProject[]> => {
      // Apply manual liveUrl overrides on top of whatever the sync returns,
      // so repos without a GitHub `homepage` field can still advertise a
      // deployed site (see LIVE_URL_OVERRIDES in featuredProjects.ts).
      const applyOverrides = (
        repos: readonly PublicProject[]
      ): PublicProject[] =>
        repos.map(repo => {
          const override = getLiveUrlOverride(repo.name);
          return override ? { ...repo, liveUrl: override } : repo;
        });

      try {
        // Try to fetch from GitHub and sync to database
        const freshRepos = await fetchGitHubRepos();
        await syncGitHubProjects(freshRepos);
        return [
          ...featuredAsProjects,
          ...applyOverrides(freshRepos as unknown as PublicProject[]),
        ];
      } catch (error) {
        console.error(
          "[GitHub Router] Failed to fetch repos, falling back to cache:",
          error
        );
        // Fall back to cached data
        const cached = await getGitHubProjects();
        return [
          ...featuredAsProjects,
          ...applyOverrides(cached as unknown as PublicProject[]),
        ];
      }
    }),
    repo: publicProcedure
      .input((val: unknown) => {
        if (typeof val === "string") return val;
        throw new Error("Expected string");
      })
      .query(async ({ input }) => {
        try {
          return await fetchGitHubRepo(input);
        } catch (error) {
          console.error(
            `[GitHub Router] Failed to fetch repo ${input}:`,
            error
          );
          throw error;
        }
      }),

    readme: publicProcedure
      .input(readmeInput)
      .query(async ({ input }): Promise<ReadmeResponse> => {
        const { name } = input;

        // Resolve the GitHub owner: featured projects live under a different
        // org, everything else defaults to the portfolio's primary account.
        const featured = findFeaturedProject(name);
        const owner = featured?.owner;

        // 1. Try live GitHub fetch and persist on success.
        try {
          const fresh = await fetchGitHubReadme(name, owner);
          if (fresh) {
            try {
              await upsertProjectReadme(name, fresh, "github");
            } catch (cacheErr) {
              console.warn(
                `[GitHub Router] Failed to cache README for ${name}:`,
                cacheErr
              );
            }
            return { content: fresh, source: "github" };
          }
        } catch (err) {
          console.warn(
            `[GitHub Router] Live README fetch failed for ${name}, falling back:`,
            err
          );
        }

        // 2. Try DB cache.
        const cached = await getProjectReadme(name);
        if (cached.content) {
          return {
            content: cached.content,
            source: cached.source === "local" ? "local" : "cached",
          };
        }

        // 3. Try local curated markdown last.
        const local = await loadLocalReadme(name);
        if (local) {
          // Fire-and-forget persist so subsequent requests hit the cache.
          upsertProjectReadme(name, local, "local").catch(cacheErr => {
            console.warn(
              `[GitHub Router] Failed to cache local README for ${name}:`,
              cacheErr
            );
          });
          return { content: local, source: "local" };
        }

        return { content: null, source: null };
      }),
  }),
});

export type AppRouter = typeof appRouter;
