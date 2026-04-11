import axios from 'axios';

const GITHUB_API_BASE = 'https://api.github.com';
const GITHUB_USERNAME = 'NarhAyiku';

export interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  url: string;
  language: string | null;
  stars: number;
  updatedAt: string;
  topics: string[];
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
          sort: 'updated',
          direction: 'desc',
          per_page: 100,
        },
        headers: {
          'Accept': 'application/vnd.github.v3+json',
        },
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
    }));
  } catch (error) {
    console.error('[GitHub API] Failed to fetch repositories:', error);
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
  owner: string = GITHUB_USERNAME,
): Promise<string | null> {
  try {
    const response = await axios.get(
      `${GITHUB_API_BASE}/repos/${owner}/${repoName}/readme`,
      {
        headers: {
          // raw media type returns the markdown body directly
          'Accept': 'application/vnd.github.v3.raw',
        },
        timeout: 10000,
        // We want to handle 404 ourselves rather than throw
        validateStatus: (status) => status === 200 || status === 404,
        responseType: 'text',
        transformResponse: [(data) => data],
      }
    );

    if (response.status === 404) {
      return null;
    }

    const content = typeof response.data === 'string' ? response.data : '';
    return content.length > 0 ? content : null;
  } catch (error) {
    console.error(`[GitHub API] Failed to fetch README for ${owner}/${repoName}:`, error);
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
        headers: {
          'Accept': 'application/vnd.github.v3+json',
        },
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
    };
  } catch (error) {
    console.error(`[GitHub API] Failed to fetch repository ${repoName}:`, error);
    throw error;
  }
}
