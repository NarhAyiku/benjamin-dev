const SAVED_AT = "reloaded-for-update";
const QUIET_MS = 30_000;

/** Reload once per update. A file that stays missing must not cause a loop. */
export function shouldReload(lastReload: string | null, now: number): boolean {
  const last = Number(lastReload);
  return !last || now - last > QUIET_MS;
}

/**
 * Publishing an update replaces the site's code files. A tab that was already
 * open then fails when it asks for an old one, for example on "Read more".
 * Reload it onto the new version instead of showing an error.
 */
export function reloadWhenBuildIsStale(): void {
  window.addEventListener("vite:preloadError", () => {
    try {
      const now = Date.now();
      if (!shouldReload(sessionStorage.getItem(SAVED_AT), now)) return;
      sessionStorage.setItem(SAVED_AT, String(now));
      window.location.reload();
    } catch {
      // Storage is blocked, so a loop couldn't be prevented. Let the error show.
    }
  });
}
