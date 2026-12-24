import { flushSync } from "react-dom";

export const prefersStill = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Changes the page with a View Transition where the browser has them, and at
 * once where it doesn't or where less motion was asked for. `name` ends up in
 * `data-transition` on the root element while it runs, for the styles. `settle`
 * runs on the changed page before anyone sees it.
 */
export function transition(name: "language" | "theme", change: () => void, settle?: () => void) {
  const root = document.documentElement;
  const apply = () => {
    flushSync(change);
    settle?.();
  };
  if (prefersStill() || !document.startViewTransition) return apply();
  root.dataset.transition = name;
  const done = () => {
    delete root.dataset.transition;
  };
  document.startViewTransition(apply).finished.then(done, done);
}
