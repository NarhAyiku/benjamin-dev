/**
 * Featured projects — hand-curated work that lives outside the NarhAyiku
 * GitHub account synced by `fetchGitHubRepos`. These are prepended to the
 * public projects list with a "FEATURED" badge and a live-site link.
 *
 * Add new featured projects by appending to FEATURED_PROJECTS. The `name`
 * must match the repo name on GitHub (case-sensitive) AND the filename in
 * `content/projects/{name}.md` for the curated fallback to work.
 */

export interface FeaturedProject {
  /** Repo name — also the slug for `content/projects/{name}.md`. */
  name: string;
  /** GitHub org or user that owns the repo. */
  owner: string;
  /** Short blurb shown on the card. */
  description: string;
  /** Deployed site URL (shown as a "live" link). Leave out while it's down. */
  liveUrl?: string;
  /** GitHub repo URL. Leave out: public NarhAyiku repos are linked automatically. */
  githubUrl?: string;
  /** Primary language badge text. */
  language: string;
  /** Topic tags rendered under the description (max 3 shown). */
  topics: string[];
}

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    name: "inkwave",
    owner: "Ikieguy-Softwaree",
    description:
      "AI-powered audiobook platform with realtime voice synthesis, LLM-driven chat, and a custom web player.",
    liveUrl: "https://inkwave.ikieguy.online",
    language: "TypeScript",
    topics: ["audiobook", "ai", "tts", "react"],
  },
  {
    name: "Loadpro",
    owner: "Ikieguy-Softwaree",
    description:
      "Fastify + React voice AI platform for outbound sales campaigns, lead management, and live WebRTC calls.",
    liveUrl: "https://loadpro.ikieguy.online",
    language: "TypeScript",
    topics: ["voice-ai", "fastify", "webrtc", "crm"],
  },
  {
    name: "genglobal-web",
    owner: "NarhAyiku",
    description:
      "Website for GENGLOBAL Ghana Limited, a one-stop partner for procurement, construction and general services.",
    liveUrl: "https://genglobalghana.com",
    language: "TypeScript",
    topics: ["nextjs", "react", "tailwind"],
  },
  {
    name: "MDCS---Manuscript-Digitization-and-Comparison-System",
    owner: "NarhAyiku",
    description:
      "Turns photos of old Ghanaian books and manuscripts into text you can edit.",
    language: "Python",
    topics: ["ocr", "manuscript", "streamlit", "twi"],
  },
  {
    name: "taskman",
    owner: "Ikieguy-Softwaree",
    description:
      "Taskman: clients, sales boards, sprints and campaigns for the Ikieguy Software team.",
    language: "Python",
    topics: ["crm", "kanban", "fastapi"],
  },
  {
    name: "eventsync",
    owner: "Ikieguy-Softwaree",
    description:
      "Event platform for Ghana: event pages, registration, QR tickets and Mobile Money payments.",
    liveUrl: "https://eventsync.ikieguy.online",
    language: "TypeScript",
    topics: ["events", "ticketing", "nextjs", "supabase"],
  },
];

/**
 * Look up a featured project by its repo name (case-insensitive, so callers
 * can pass user-provided input without worrying about exact capitalization).
 */
export function findFeaturedProject(name: string): FeaturedProject | undefined {
  const lower = name.toLowerCase();
  return FEATURED_PROJECTS.find(p => p.name.toLowerCase() === lower);
}

/**
 * Manual liveUrl overrides for repos that ARE deployed somewhere public but
 * whose GitHub `homepage` field isn't set or is wrong. An override wins over
 * `homepage`.
 *
 * Use this for:
 *   - Vercel/Netlify/Fly previews on external deploy platforms
 *   - Apps whose repo metadata you don't want to edit
 *   - One-off launches before you wire the homepage field
 *
 * Keys are case-insensitive repo names. If you feature a project by also
 * adding it to FEATURED_PROJECTS above, put the liveUrl there instead —
 * this map is for non-featured projects that still deserve a live-site link.
 */
export const LIVE_URL_OVERRIDES: Record<string, string> = {
  // Deployed on Vercel; the repo's GitHub `homepage` field is unset so the
  // sync pipeline can't discover it on its own.
  "tender-opportunity-matching":
    "https://mobile-app-three-kappa.vercel.app/login",
  // The portfolio itself — this very site. Pointing the card at its own
  // deployment gives it a real Microlink screenshot instead of the
  // generative "BD" placeholder.
  "benjamin-dev": "https://benjamin-dev-pink.vercel.app",
  // The company's own domain, instead of the vercel.app address on GitHub.
  drillcorpresources: "https://www.drillcorpresources.com",
};

export function getLiveUrlOverride(name: string): string | undefined {
  return LIVE_URL_OVERRIDES[name.toLowerCase()];
}

/**
 * Public repos that stay off the portfolio: coursework and the GitHub profile
 * README. Lowercase names.
 */
const HIDDEN_REPOS: ReadonlySet<string> = new Set([
  "alx-low_level_programming",
  "alx-system_engineering-devops",
  "alx-zero_day",
  "cloud-computing",
  "narhayiku",
]);

export function isHiddenRepo(name: string): boolean {
  return HIDDEN_REPOS.has(name.toLowerCase());
}
