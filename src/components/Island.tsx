"use client";

import { useEffect, useRef, useState } from "react";
import Sliders from "@/components/Sliders";
import { profile, stops } from "@/data/profile";
import { useCopy } from "@/i18n";
import styles from "./Island.module.scss";

/**
 * The site's navigation, shaped like the trip Live Activity: a pill that shows
 * where you are on the page. On small screens it expands to list every stop.
 */
export default function Island() {
  const { nav: words } = useCopy();
  const [current, setCurrent] = useState(-1);
  const [open, setOpen] = useState(false);
  const nav = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.4;
      const atEnd =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      const passed = stops.filter((id) => {
        const section = document.getElementById(id);
        return section && section.getBoundingClientRect().top <= line;
      }).length;
      setCurrent(atEnd ? stops.length - 1 : passed - 1);

      const range = document.documentElement.scrollHeight - window.innerHeight;
      nav.current?.style.setProperty("--progress", String(range > 0 ? window.scrollY / range : 0));
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    const onPointer = (event: PointerEvent) => {
      if (!nav.current?.contains(event.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  const label = current < 0 ? profile.name : words.stops[stops[current]];
  const left = stops.length - 1 - current;

  return (
    <nav ref={nav} className={styles.island} data-open={open} aria-label={words.label}>
      <button
        ref={toggle}
        type="button"
        className={styles.toggle}
        aria-expanded={open}
        aria-controls="stops"
        onClick={() => setOpen((value) => !value)}
      >
        <span className={styles.dot} />
        <span className={styles.label}>
          <b>{label}</b>
          <small>{words.stopsLeft(left)}</small>
        </span>
      </button>

      <ol id="stops" className={styles.stops}>
        {stops.map((id, i) => (
          <li key={id}>
            <a
              href={`#${id}`}
              aria-current={i === current ? "location" : undefined}
              onClick={() => setOpen(false)}
            >
              {words.stops[id]}
            </a>
          </li>
        ))}
      </ol>

      <Sliders />

      <span className={styles.track} aria-hidden="true">
        <span className={styles.puck} />
      </span>
    </nav>
  );
}
