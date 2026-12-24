export const profile = {
  name: "Gabriel de Carvalho",
  handle: "gabriel11447",
  role: "Mobile Software Engineer at Driver Systems",
  url: "https://gabriel11447.vercel.app",
  github: "https://github.com/gabriel11447",
  linkedin: "https://linkedin.com/in/gabriel11447",
  description:
    "Mobile software engineer building the rider app, the driver app and the dispatch panel behind driver-owned rideshare at Driver Systems.",
};

/** The page's sections, in order. The navigation is built from this list. */
export const stops = [
  { id: "ride", label: "Take a ride" },
  { id: "shipped", label: "Just shipped" },
  { id: "career", label: "Career" },
  { id: "projects", label: "Side projects" },
  { id: "play", label: "Off the clock" },
  { id: "contact", label: "Contact" },
] as const;
