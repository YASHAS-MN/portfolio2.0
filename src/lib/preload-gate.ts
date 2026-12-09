/**
 * Coordinates the first-visit preloader with the hero intro, so the name only
 * starts assembling once the curtain begins to lift.
 */
const KEY = "ymn-preloaded";
let release: () => void = () => {};
let gate: Promise<void> | null = null;

export function shouldPreload(): boolean {
  if (typeof window === "undefined") return false;
  if (window.location.pathname !== "/") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  try { return !sessionStorage.getItem(KEY); } catch { return false; }
}

export function waitForPreload(): Promise<void> {
  if (!shouldPreload()) return Promise.resolve();
  if (!gate) {
    gate = new Promise<void>((resolve) => {
      release = resolve;
      window.setTimeout(resolve, 5000); // never block the hero if the preloader fails
    });
  }
  return gate;
}

export function finishPreload() {
  try { sessionStorage.setItem(KEY, "1"); } catch { /* storage unavailable */ }
  release();
}
