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
      title: "RINAMAS",
      line: "Heavy-machine hire across Ghana",
      shot: "/shots/rinamas.webp",
    },
  ],
  [
    "inkwave",
    {
      title: "Bookwave",
      line: "AI audiobooks you can talk to",
      shot: "/shots/inkwave.webp",
    },
  ],
  [
    "Loadpro",
    {
      title: "Loadpro",
      line: "Voice AI for outbound phone campaigns",
      shot: "/shots/loadpro.webp",
    },
  ],
  [
    "genglobal-web",
    {
      title: "GENGLOBAL Ghana Limited",
      line: "One-stop partner for procurement, construction and general services",
      shot: "/shots/genglobal.webp",
    },
  ],
  [
    "eventsync",
    {
      title: "EventSync",
      line: "Event pages, registration and QR tickets for Ghana",
      shot: "/shots/eventsync.webp",
    },
  ],
  [
    "taskman",
    {
      title: "Taskman",
      line: "Clients, sales boards and campaigns for one team",
      shot: "/shots/taskman.webp",
    },
  ],
  [
    "drillcorpresources",
    {
      title: "DrillCorp Resources",
      line: "Website for an oilfield services company",
      shot: "/shots/drillcorp.webp",
    },
  ],
  [
    "V-S-Bites-foodappp",
    { title: "VS Bites", line: "Food ordering app for campus deliveries" },
  ],
  [
    "Medusa_Store",
    { title: "Medusa Store", line: "Online store service with Paystack" },
  ],
  [
    "MDCS---Manuscript-Digitization-and-Comparison-System",
    {
      title: "MDCS Manuscript Digitization",
      line: "Turns photos of old Ghanaian books into text you can edit",
      shot: "/shots/mdcs.webp",
    },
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
