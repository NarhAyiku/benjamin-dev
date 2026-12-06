import { useEffect } from "react";
import { scrollToSection } from "./scrollToSection";
import { SECTIONS } from "./sections";

function scrollToAddress(): void {
  const section = SECTIONS.find(
    name => window.location.pathname.replace(/\/$/, "") === `/${name}`
  );
  if (section) scrollToSection(section, "instant");
}

/**
 * Open addresses like /about at their section, on load and on back/forward.
 * Runs again once the project list has loaded, because the list pushes later
 * sections down. Links and commands do their own, smooth, scrolling.
 */
export function useSectionAddress(isLoading: boolean): void {
  useEffect(scrollToAddress, [isLoading]);

  useEffect(() => {
    window.addEventListener("popstate", scrollToAddress);
    return () => window.removeEventListener("popstate", scrollToAddress);
  }, []);
}
