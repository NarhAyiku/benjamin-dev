import { z } from "zod";
import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { fetchGitHubRepos, fetchGitHubReadme, GITHUB_USERNAME } from "./github";
import { syncGitHubProjects, getGitHubProjects } from "./db";
import { loadLocalReadme } from "./readmeFallback";
import { resolveReadmeLinks } from "./readmeLinks";
import { findFeaturedProject } from "./featuredProjects";
import { buildProjectList, type PublicProject } from "./projectList";
import savedProjects from "./savedProjects.json";

const readmeInput = z.object({
  name: z
    .string()
    .min(1)
    .max(255)
    // Only allow characters that could legitimately appear in a GitHub repo slug
    .regex(/^(?!\.{1,2}$)[A-Za-z0-9._-]+$/, "Invalid project name"),
});

type ReadmeResponse = {
  content: string | null;
  source: "github" | "local" | null;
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
      try {
        // Try to fetch from GitHub and sync to database
        const freshRepos = await fetchGitHubRepos();
        await syncGitHubProjects(freshRepos);
        return buildProjectList(freshRepos);
      } catch (error) {
        console.error(
          "[GitHub Router] Failed to fetch repos, falling back to cache:",
          error
        );
        // Fall back to the database, then to the list saved in the repo.
        const cached = await getGitHubProjects();
        return buildProjectList(cached.length > 0 ? cached : savedProjects);
      }
    }),

    readme: publicProcedure
      .input(readmeInput)
      .query(async ({ input }): Promise<ReadmeResponse> => {
        const { name } = input;

        // Resolve the GitHub owner: featured projects live under a different
        // org, everything else defaults to the portfolio's primary account.
        const featured = findFeaturedProject(name);
        const owner = featured?.owner ?? GITHUB_USERNAME;

        // 1. The README anyone can see on GitHub.
        try {
          const fresh = await fetchGitHubReadme(name, owner);
          if (fresh) {
            return {
              content: resolveReadmeLinks(fresh, owner, name),
              source: "github",
            };
          }
        } catch (err) {
          console.warn(
            `[GitHub Router] README fetch failed for ${name}, falling back:`,
            err
          );
        }

        // 2. The write-up in content/projects.
        const local = await loadLocalReadme(name);
        if (local) {
          return { content: local, source: "local" };
        }

        return { content: null, source: null };
      }),
  }),
});

export type AppRouter = typeof appRouter;
