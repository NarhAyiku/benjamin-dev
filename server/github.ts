import axios from "axios";

const GITHUB_API_BASE = "https://api.github.com";
export const GITHUB_USERNAME = "NarhAyiku";

/**
 * Build default headers for GitHub API requests.
 *
 * Without a token the API caps at 60 requests/hour/IP (unauthenticated tier),
 * which we hit easily in dev with hot-reloads + the client's 5-min refetch +
 * anyone else on the same VPS IP. With a token the cap jumps to 5000/hour.
 *
 * Set `GITHUB_TOKEN` (or `GH_TOKEN`) in the server env. Any classic PAT with
 * `public_repo` scope is enough since we only read public repos. A fine-grained
 * PAT scoped to read-only "Public repositories" works too.
 */
function githubHeaders(accept: string): Record<string, string> {
  const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN;
  const headers: Record<string, string> = {
    Accept: accept,
    "User-Agent": "bbc-terminal-portfolio",
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  return headers;
}

export interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  url: string;
  language: string | null;
  stars: number;
  updatedAt: string;
  topics: string[];
  homepage: string | null;
}

/**
 * Fetch all repositories for a GitHub user
 */
export async function fetchGitHubRepos(): Promise<GitHubRepo[]> {
  try {
    const response = await axios.get(
      `${GITHUB_API_BASE}/users/${GITHUB_USERNAME}/repos`,
      {
        params: {
          sort: "updated",
          direction: "desc",
          per_page: 100,
        },
        headers: githubHeaders("application/vnd.github.v3+json"),
        timeout: 10000,
      }
    );

    return response.data.map((repo: any) => ({
      id: repo.id,
      name: repo.name,
      description: repo.description,
      url: repo.html_url,
      language: repo.language,
      stars: repo.stargazers_count,
      updatedAt: repo.updated_at,
      topics: repo.topics || [],
      homepage: repo.homepage || null,
    }));
  } catch (error) {
    console.error("[GitHub API] Failed to fetch repositories:", error);
    throw error;
  }
}

/**
 * Fetch the raw README markdown for a repository.
 *
 * Returns null if the repo has no README (GitHub responds 404).
 * Re-throws on other errors so callers can fall back to the DB cache
 * or a local curated file.
 *
 * @param repoName  Repository slug
 * @param owner     GitHub user or org that owns the repo (defaults to the
 *                  portfolio's primary account so existing callers keep
 *                  working).
 */
export async function fetchGitHubReadme(
  repoName: string,
  owner: string = GITHUB_USERNAME
): Promise<string | null> {
  try {
    const response = await axios.get(
      `${GITHUB_API_BASE}/repos/${owner}/${repoName}/readme`,
      {
        // raw media type returns the markdown body directly
        headers: githubHeaders("application/vnd.github.v3.raw"),
        timeout: 10000,
        // We want to handle 404 ourselves rather than throw
        validateStatus: status => status === 200 || status === 404,
        responseType: "text",
        transformResponse: [data => data],
      }
    );

    if (response.status === 404) {
      return null;
    }

    const content = typeof response.data === "string" ? response.data : "";
    return content.length > 0 ? content : null;
  } catch (error) {
    console.error(
      `[GitHub API] Failed to fetch README for ${owner}/${repoName}:`,
      error
    );
    throw error;
  }
}

/**
 * Fetch a specific repository with detailed information
 */
export async function fetchGitHubRepo(repoName: string): Promise<GitHubRepo> {
  try {
    const response = await axios.get(
      `${GITHUB_API_BASE}/repos/${GITHUB_USERNAME}/${repoName}`,
      {
        headers: githubHeaders("application/vnd.github.v3+json"),
        timeout: 10000,
      }
    );

    const repo = response.data;
    return {
      id: repo.id,
      name: repo.name,
      description: repo.description,
      url: repo.html_url,
      language: repo.language,
      stars: repo.stargazers_count,
      updatedAt: repo.updated_at,
      topics: repo.topics || [],
      homepage: repo.homepage || null,
    };
  } catch (error) {
    console.error(
      `[GitHub API] Failed to fetch repository ${repoName}:`,
      error
    );
    throw error;
  }
}
