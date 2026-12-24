/**
 * Day or night. The system decides until the visitor uses the slider. From then
 * on the choice is kept on their device and set as `data-theme` on the root
 * element, which every colour follows (see `styles/theme.scss`).
 */

const KEY = "theme";
const DARK = "(prefers-color-scheme: dark)";
export const themeColors = { light: "#8fd4ec", dark: "#0e1647" };

/** Runs before the first paint, so a kept choice never flashes the other theme. */
export const themeScript = `try{var t=localStorage.getItem("${KEY}");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

export function isNight() {
  const chosen = document.documentElement.dataset.theme;
  return chosen ? chosen === "dark" : window.matchMedia(DARK).matches;
}

export function setNight(night: boolean) {
  const theme = night ? "dark" : "light";
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem(KEY, theme);
  } catch {
    // Private browsing: the choice lasts as long as the page.
  }
}

/** The browser's own bars follow a choice too. */
export function paintBrowser() {
  const chosen = document.documentElement.dataset.theme;
  if (chosen !== "light" && chosen !== "dark") return;
  document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach((meta) => {
    meta.content = themeColors[chosen];
  });
}

export function watchNight(changed: () => void) {
  const system = window.matchMedia(DARK);
  const root = new MutationObserver(changed);
  system.addEventListener("change", changed);
  root.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  return () => {
    system.removeEventListener("change", changed);
    root.disconnect();
  };
}
