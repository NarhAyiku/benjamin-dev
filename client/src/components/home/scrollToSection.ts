import type { Section } from "./sections";

/** Scroll to a section and move keyboard focus to its heading. */
export function scrollToSection(
  section: Section,
  behavior: ScrollBehavior = "auto"
): void {
  const element = document.getElementById(section);
  element?.scrollIntoView({ behavior, block: "start" });
  element?.querySelector("h2")?.focus({ preventScroll: true });
}
