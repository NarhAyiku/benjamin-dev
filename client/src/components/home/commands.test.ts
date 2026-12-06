import { describe, expect, it } from "vitest";
import { runCommand } from "./commands";
import { EMAIL, GITHUB_URL, LINKEDIN_URL } from "./owner";

const PROJECTS = ["inkwave", "rinamas", "V-S-Bites-foodappp"];
const run = (input: string) => runCommand(input, PROJECTS);

describe("runCommand", () => {
  it.each(["work", "about", "contact"])("%s goes to that section", section => {
    expect(run(section).action).toEqual({ type: "go", section });
  });

  it("accepts ls and projects as names for work", () => {
    expect(run("ls").action).toEqual({ type: "go", section: "work" });
    expect(run("projects").action).toEqual({ type: "go", section: "work" });
  });

  it("ignores case, extra spaces and a leading slash", () => {
    expect(run("  /ABOUT ").action).toEqual({ type: "go", section: "about" });
  });

  it("opens GitHub and LinkedIn", () => {
    expect(run("github").action).toEqual({ type: "open", url: GITHUB_URL });
    expect(run("linkedin").action).toEqual({ type: "open", url: LINKEDIN_URL });
  });

  it("copies the email address", () => {
    expect(run("email").action).toEqual({ type: "copy", text: EMAIL });
  });

  it.each(["show rinamas", "open Rinamas", "rinamas", "show rina"])(
    "%s shows the project",
    input => {
      expect(run(input).action).toEqual({ type: "show", project: "rinamas" });
    }
  );

  it("lists the projects when show has no name", () => {
    expect(run("show").message).toContain("inkwave");
    expect(run("show").action).toBeUndefined();
  });

  it("says so when a project does not exist", () => {
    expect(run("show moon").message).toBe(
      'No project called "moon". Try: inkwave, rinamas, V-S-Bites-foodappp'
    );
  });

  it("lists commands for help, and for anything it doesn't know", () => {
    expect(run("help").message).toContain("show <project>");
    expect(run("sudo").message).toBe(
      'No command called "sudo". Type help to see them all.'
    );
  });

  it("does nothing for an empty line", () => {
    expect(run("   ")).toEqual({ message: "" });
  });
});
