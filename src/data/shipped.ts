import type { Copy } from "@/i18n/en";

export const surfaces = ["rider", "driver", "dispatch", "backend"] as const;

export type Surface = (typeof surfaces)[number];

export type Art = "private-number" | "shared-trip" | "lock-screen";

export interface Shipped {
  id: keyof Copy["shipped"]["items"];
  /** Year and month. */
  when: `${number}-${number}`;
  surfaces: Surface[];
  /** Shown large at the top of the list, with this picture. */
  art?: Art;
}

/**
 * Newest first. This site is public, so only add work that has been released,
 * and describe it (in `i18n`) the way a user of the product would.
 */
export const shipped: Shipped[] = [
  {
    id: "masking",
    when: "2026-12",
    surfaces: ["rider", "driver", "backend"],
    art: "private-number",
  },
  { id: "share", when: "2026-12", surfaces: ["rider", "dispatch"], art: "shared-trip" },
  { id: "lockScreen", when: "2026-11", surfaces: ["rider"], art: "lock-screen" },
  { id: "languages", when: "2026-12", surfaces: ["rider"] },
  { id: "faceId", when: "2026-12", surfaces: ["driver"] },
  { id: "scoreboard", when: "2026-11", surfaces: ["dispatch"] },
  { id: "polls", when: "2026-10", surfaces: ["rider"] },
  { id: "navigation", when: "2026-10", surfaces: ["driver"] },
  { id: "shared", when: "2026-09", surfaces: ["dispatch"] },
  { id: "earnings", when: "2026-09", surfaces: ["driver", "backend"] },
];
