import type { RouterOutputs } from "@/lib/trpc";

type FeedProject = RouterOutputs["github"]["repos"][number];

interface ProjectDetails {
  title: string;
  line: string;
  /** Screenshot in client/public/shots, 1280x800. */
  shot?: string;
}

export interface Project extends FeedProject, ProjectDetails {}

/**
 * Display copy by repo name. A repo without an entry still appears, using its
 * GitHub name and description.
 */
const DETAILS: ReadonlyMap<string, ProjectDetails> = new Map([
  [
    "rinamas",
    {
      title: "rinamas",
      line: "Heavy-machine hire across Ghana",
      shot: "/shots/rinamas.webp",
    },
  ],
  [
    "inkwave",
    {
      title: "inkwave",
      line: "AI audiobooks you can talk to",
      shot: "/shots/inkwave.webp",
    },
  ],
  [
    "Loadpro",
    {
      title: "loadpro",
      line: "Voice AI for outbound phone campaigns",
      shot: "/shots/loadpro.webp",
    },
  ],
  [
    "drillcorpresources",
    {
      title: "drillcorp",
      line: "Website for an oilfield services company",
      shot: "/shots/drillcorp.webp",
    },
  ],
  [
    "V-S-Bites-foodappp",
    { title: "vs-bites", line: "Food ordering app for phones and the web" },
  ],
  [
    "Medusa_Store",
    { title: "medusa-store", line: "Online store service with Paystack" },
  ],
  ["benjamin-dev", { title: "benjamin-dev", line: "This site" }],
]);

export function withDetails(project: FeedProject): Project {
  const details = DETAILS.get(project.name) ?? {
    title: project.name,
    line: project.description ?? "",
  };
  return { ...project, ...details };
}
