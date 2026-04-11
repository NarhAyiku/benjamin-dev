import { eq, desc } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, githubProjects, InsertGitHubProject, GitHubProject } from "../drizzle/schema";
import { ENV } from './_core/env';
import { fetchGitHubReadme } from "./github";
import { loadLocalReadme } from "./readmeFallback";

export type ReadmeSource = "github" | "local";

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

/**
 * Sync GitHub projects to database
 */
export async function syncGitHubProjects(projects: any[]): Promise<void> {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot sync projects: database not available");
    return;
  }

  try {
    for (const project of projects) {
      const values: InsertGitHubProject = {
        gitHubId: project.id,
        name: project.name,
        description: project.description,
        url: project.url,
        language: project.language,
        stars: project.stars,
        topics: project.topics ? JSON.stringify(project.topics) : null,
        gitHubUpdatedAt: new Date(project.updatedAt),
        syncedAt: new Date(),
      };

      await db.insert(githubProjects).values(values).onDuplicateKeyUpdate({
        set: {
          description: values.description,
          language: values.language,
          stars: values.stars,
          topics: values.topics,
          gitHubUpdatedAt: values.gitHubUpdatedAt,
          syncedAt: values.syncedAt,
        },
      });

      // Best-effort README sync. Isolated per-project so one failure
      // does not abort the entire batch.
      try {
        let readmeContent: string | null = null;
        let readmeSource: ReadmeSource | null = null;

        try {
          readmeContent = await fetchGitHubReadme(project.name);
          if (readmeContent) {
            readmeSource = "github";
          }
        } catch (readmeErr) {
          console.warn(`[Database] GitHub README fetch failed for ${project.name}, trying local fallback:`, readmeErr);
        }

        if (!readmeContent) {
          const local = await loadLocalReadme(project.name);
          if (local) {
            readmeContent = local;
            readmeSource = "local";
          }
        }

        if (readmeContent && readmeSource) {
          await upsertProjectReadme(project.name, readmeContent, readmeSource);
        }
      } catch (readmeErr) {
        console.error(`[Database] Failed to sync README for ${project.name}:`, readmeErr);
      }
    }
    console.log(`[Database] Synced ${projects.length} GitHub projects`);
  } catch (error) {
    console.error("[Database] Failed to sync GitHub projects:", error);
    throw error;
  }
}

/**
 * Get all GitHub projects from cache
 */
export async function getGitHubProjects(): Promise<GitHubProject[]> {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get projects: database not available");
    return [];
  }

  try {
    return await db.select().from(githubProjects).orderBy(desc(githubProjects.gitHubUpdatedAt));
  } catch (error) {
    console.error("[Database] Failed to get GitHub projects:", error);
    return [];
  }
}

/**
 * Persist the README content for a project.
 */
export async function upsertProjectReadme(
  name: string,
  readme: string,
  source: ReadmeSource,
): Promise<void> {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert README: database not available");
    return;
  }

  try {
    await db
      .update(githubProjects)
      .set({ readme, readmeSource: source })
      .where(eq(githubProjects.name, name));
  } catch (error) {
    console.error(`[Database] Failed to upsert README for ${name}:`, error);
    throw error;
  }
}

/**
 * Get the cached README for a project from the DB.
 */
export async function getProjectReadme(
  name: string,
): Promise<{ content: string | null; source: ReadmeSource | null }> {
  const db = await getDb();
  if (!db) {
    return { content: null, source: null };
  }

  try {
    const result = await db
      .select({ readme: githubProjects.readme, readmeSource: githubProjects.readmeSource })
      .from(githubProjects)
      .where(eq(githubProjects.name, name))
      .limit(1);

    if (result.length === 0) {
      return { content: null, source: null };
    }

    const row = result[0];
    const source = row.readmeSource === "github" || row.readmeSource === "local" ? row.readmeSource : null;
    return { content: row.readme ?? null, source };
  } catch (error) {
    console.error(`[Database] Failed to get README for ${name}:`, error);
    return { content: null, source: null };
  }
}

/**
 * Get a single GitHub project by name
 */
export async function getGitHubProject(name: string): Promise<GitHubProject | undefined> {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get project: database not available");
    return undefined;
  }

  try {
    const result = await db.select().from(githubProjects).where(eq(githubProjects.name, name)).limit(1);
    return result.length > 0 ? result[0] : undefined;
  } catch (error) {
    console.error(`[Database] Failed to get GitHub project ${name}:`, error);
    return undefined;
  }
}
