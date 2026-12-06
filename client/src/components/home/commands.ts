import { EMAIL, GITHUB_URL, LINKEDIN_URL } from "./owner";
import { SECTIONS, type Section } from "./sections";

export type CommandAction =
  | { type: "go"; section: Section }
  | { type: "open"; url: string }
  | { type: "copy"; text: string }
  | { type: "show"; project: string };

export interface CommandResult {
  message: string;
  action?: CommandAction;
}

const HELP =
  "Commands: work, show <project>, about, contact, email, github, linkedin";

const ALIASES: Readonly<Record<string, Section>> = {
  ls: "work",
  projects: "work",
};

const LINKS: ReadonlyMap<string, string> = new Map([
  ["github", GITHUB_URL],
  ["linkedin", LINKEDIN_URL],
]);

function findProject(name: string, projects: readonly string[]) {
  const wanted = name.toLowerCase();
  return (
    projects.find(project => project.toLowerCase() === wanted) ??
    projects.find(project => project.toLowerCase().startsWith(wanted))
  );
}

function show(name: string, projects: readonly string[]): CommandResult {
  const list = projects.join(", ");
  if (!name) return { message: `Pick one: ${list}` };
  const project = findProject(name, projects);
  return project
    ? { message: `Showing ${project}`, action: { type: "show", project } }
    : { message: `No project called "${name}". Try: ${list}` };
}

/** Work out what a typed line means. The caller carries out the action. */
export function runCommand(
  input: string,
  projects: readonly string[]
): CommandResult {
  const line = input.trim().replace(/^\//, "");
  if (!line) return { message: "" };

  const [word, ...rest] = line.split(/\s+/);
  const command = word.toLowerCase();
  if (command === "show" || command === "open") {
    return show(rest.join(" "), projects);
  }

  const section =
    SECTIONS.find(name => name === command) ??
    (Object.hasOwn(ALIASES, command) ? ALIASES[command] : undefined);
  if (section) {
    return { message: `Going to ${section}`, action: { type: "go", section } };
  }

  const url = LINKS.get(command);
  if (url)
    return { message: `Opening ${command}`, action: { type: "open", url } };

  if (command === "email") {
    return { message: EMAIL, action: { type: "copy", text: EMAIL } };
  }
  if (command === "help") return { message: HELP };

  const exact = projects.find(
    name => name.toLowerCase() === line.toLowerCase()
  );
  if (exact) return show(exact, projects);
  return { message: `No command called "${line}". Type help to see them all.` };
}
