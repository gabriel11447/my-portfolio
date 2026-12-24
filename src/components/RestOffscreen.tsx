"use client";

import { useEffect } from "react";

/**
 * Pauses the looping animations of every section that isn't on screen. Loops opt
 * in with `animation-play-state: var(--loops, running)`.
 */
export default function RestOffscreen() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          const loops = isIntersecting ? "running" : "paused";
          (target as HTMLElement).style.setProperty("--loops", loops);
        }
      },
      // A section that only touches the edge of the screen counts as off it.
      { rootMargin: "-1px" },
    );
    document.querySelectorAll("body > header, main > section").forEach((section) => {
      observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  return null;
}
