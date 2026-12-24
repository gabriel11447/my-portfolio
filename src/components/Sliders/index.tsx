"use client";

import { useEffect, useSyncExternalStore, type MouseEvent } from "react";
import { useLanguage } from "@/i18n";
import { isNight, paintBrowser, setNight, watchNight } from "@/lib/theme";
import { transition } from "@/lib/transition";
import styles from "./Sliders.module.scss";

/** The two switches at the end of the navigation: language, and day or night. */
export default function Sliders() {
  const { copy, switched } = useLanguage();
  return (
    <div className={styles.sliders} role="group" aria-label={copy.nav.settings}>
      <LanguageSlider />
      <ThemeSlider />
      <span className="srOnly" role="status">
        {switched && copy.nav.switched}
      </span>
    </div>
  );
}

/** A link to the page in the other language, which it opens in place. */
function LanguageSlider() {
  const { copy, other, swap } = useLanguage();

  const onClick = (event: MouseEvent) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    swap();
  };

  return (
    <a className={styles.slider} href={other.path} hrefLang={other.tag} onClick={onClick}>
      <span className="srOnly" lang={other.tag}>
        {copy.nav.switchLanguage}
      </span>
      <span className={styles.road} data-lang={copy.tag} aria-hidden="true">
        <i />
        <b>EN</b>
        <b>PT</b>
      </span>
    </a>
  );
}

const STARS = [
  [12, 8, 1.3],
  [21, 15, 1],
  [28, 7, 1],
  [33, 13, 1.3],
];

function ThemeSlider() {
  const { copy } = useLanguage();
  const night = useSyncExternalStore(watchNight, isNight, () => false);

  useEffect(paintBrowser, [night]);

  const onClick = (event: MouseEvent<HTMLButtonElement>) => {
    // The new light spreads from the sun or the moon.
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
    const root = document.documentElement.style;
    root.setProperty("--from-x", `${left + width / 2}px`);
    root.setProperty("--from-y", `${top + height / 2}px`);
    transition("theme", () => setNight(!night));
  };

  return (
    <button
      type="button"
      className={styles.slider}
      role="switch"
      aria-checked={night}
      aria-label={copy.nav.night}
      onClick={onClick}
    >
      {/* Drawn from the theme alone, so it is right before any script runs. */}
      <svg className={styles.sky} viewBox="0 0 64 32" aria-hidden="true">
        <g className={styles.stars}>
          {STARS.map(([x, y, r]) => (
            <circle key={x} cx={x} cy={y} r={r} />
          ))}
        </g>
        <g className={styles.orb}>
          <circle r="9.500" className={styles.sun} />
          <circle r="9.500" className={styles.moon} />
          <circle cx="-3" cy="-2.500" r="2.200" className={styles.crater} />
          <circle cx="3" cy="2.500" r="2.800" className={styles.crater} />
        </g>
        <path
          className={styles.cloud}
          d="M36 13a3 3 0 0 1 3-3 4 4 0 0 1 7.500-1A3 3 0 0 1 50 13Z"
        />
        <path
          className={styles.skyline}
          d="M0 32V24H7V20H14V26H20V22H27V17H33V25H38V21H45V26H50V19H57V23H64V32Z"
        />
        <path
          className={styles.windows}
          d="M9 22.500h1.500M9 26h1.500M29 20h1.500M29 24h1.500M40 24h1.500M52 22h1.500M52 26h1.500"
        />
      </svg>
    </button>
  );
}
