import { describe, it, expect, vi, beforeEach } from "vitest";
import * as github from "./github";
import axios from "axios";

vi.mock("axios");

describe("GitHub API Integration", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("fetchGitHubRepos", () => {
    it("should fetch and transform GitHub repositories", async () => {
      const mockRepos = [
        {
          id: 1,
          name: "test-repo",
          description: "A test repository",
          html_url: "https://github.com/NarhAyiku/test-repo",
          language: "TypeScript",
          stargazers_count: 10,
          updated_at: "2026-03-27T00:00:00Z",
          topics: ["test", "github"],
          homepage: "https://example.com",
        },
      ];

      vi.mocked(axios.get).mockResolvedValueOnce({ data: mockRepos });

      const result = await github.fetchGitHubRepos();

      expect(result).toHaveLength(1);
      expect(result[0]).toEqual({
        id: 1,
        name: "test-repo",
        description: "A test repository",
        url: "https://github.com/NarhAyiku/test-repo",
        language: "TypeScript",
        stars: 10,
        updatedAt: "2026-03-27T00:00:00Z",
        topics: ["test", "github"],
        homepage: "https://example.com",
      });
    });

    it("should handle API errors gracefully", async () => {
      vi.mocked(axios.get).mockRejectedValueOnce(new Error("API Error"));

      await expect(github.fetchGitHubRepos()).rejects.toThrow("API Error");
    });

    it("should handle repos without topics", async () => {
      const mockRepos = [
        {
          id: 1,
          name: "test-repo",
          description: "A test repository",
          html_url: "https://github.com/NarhAyiku/test-repo",
          language: "TypeScript",
          stargazers_count: 10,
          updated_at: "2026-03-27T00:00:00Z",
          topics: null,
        },
      ];

      vi.mocked(axios.get).mockResolvedValueOnce({ data: mockRepos });

      const result = await github.fetchGitHubRepos();

      expect(result[0].topics).toEqual([]);
    });
  });
});
