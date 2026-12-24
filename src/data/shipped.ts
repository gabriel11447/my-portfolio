export const surfaces = ["Rider app", "Driver app", "Dispatch", "Backend"] as const;

export type Surface = (typeof surfaces)[number];

export type Art = "private-number" | "shared-trip" | "lock-screen";

export interface Shipped {
  when: string;
  title: string;
  body: string;
  surfaces: Surface[];
  /** Shown large at the top of the list, with this picture. */
  art?: Art;
}

/**
 * Newest first. This site is public, so only add work that has been released,
 * and describe it the way a user of the product would.
 */
export const shipped: Shipped[] = [
  {
    when: "Dec 2026",
    title: "Calls and texts that keep your number private",
    body: "Riders and drivers reach each other through a proxy number, so neither one sees the other's. I built it into both apps and worked on the database, the API and the service behind it.",
    surfaces: ["Rider app", "Driver app", "Backend"],
    art: "private-number",
  },
  {
    when: "Dec 2026",
    title: "Share My Trip",
    body: "A link that lets family follow the ride live, with an ETA for each stop and no app to install.",
    surfaces: ["Rider app", "Dispatch"],
    art: "shared-trip",
  },
  {
    when: "Nov 2026",
    title: "Your trip on the lock screen",
    body: "An iOS Live Activity shows the driver, the car and the ETA on the lock screen and in the Dynamic Island. The trip keeps updating with the phone in your pocket.",
    surfaces: ["Rider app"],
    art: "lock-screen",
  },
  {
    when: "Dec 2026",
    title: "Rider app in three languages",
    body: "English, Spanish and Brazilian Portuguese, down to the dispatch status lines and the date formats.",
    surfaces: ["Rider app"],
  },
  {
    when: "Dec 2026",
    title: "Face ID before cash out",
    body: "Drivers can lock the app with biometrics. It never locks while they are online, because ride offers can't wait.",
    surfaces: ["Driver app"],
  },
  {
    when: "Nov 2026",
    title: "A scoreboard for dispatch",
    body: "Dispatchers see each trip's attempts, who was offered it, how far away they were and why nobody took it.",
    surfaces: ["Dispatch"],
  },
  {
    when: "Oct 2026",
    title: "Rides to the polls",
    body: "A voter card that shows riders their polling place and early voting site, and books a ride there. We built it as a campaign to bring new riders to the app.",
    surfaces: ["Rider app"],
  },
  {
    when: "Oct 2026",
    title: "Navigation for trips with many stops",
    body: "Turn-by-turn guidance that goes stop by stop, with the riders and instructions for each one.",
    surfaces: ["Driver app"],
  },
  {
    when: "Sep 2026",
    title: "Shared rides, planned on one screen",
    body: "Finds trips that could ride together, proposes a route and compares it with the current one before anyone commits.",
    surfaces: ["Dispatch"],
  },
  {
    when: "Sep 2026",
    title: "Earnings that explain themselves",
    body: "New dashboard and earnings screens, plus the endpoints that break down what each trip paid.",
    surfaces: ["Driver app", "Backend"],
  },
];
