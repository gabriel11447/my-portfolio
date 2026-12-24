export interface CareerStop {
  when: string;
  title: string;
  body: string;
  figure?: string;
  unit?: string;
}

export const careerStops: CareerStop[] = [
  {
    when: "University",
    title: "Computer Science at UNESP",
    body: "São Paulo State University, Brazil.",
  },
  {
    when: "2020 to 2021",
    title: "Learning by building",
    body: "A run of React and React Native projects. One of them, a League of Legends stats app called Oráculo, went up on Google Play.",
  },
  {
    when: "Nov 2022",
    title: "The first rider app",
    body: "My first commit on the rideshare platform: the original rider app, in React Native, with booking, payments and live tracking.",
    figure: "725",
    unit: "commits",
  },
  {
    when: "Nov 2023",
    title: "The driver app",
    body: "Turn-by-turn navigation, shared routes, shifts, earnings and onboarding for the people doing the driving.",
    figure: "1,252",
    unit: "commits",
  },
  {
    when: "Nov 2024",
    title: "Over to the web",
    body: "The dispatch panel in Next.js, where staff approve drivers, watch trips and step in when one goes wrong.",
    figure: "423",
    unit: "commits",
  },
  {
    when: "May 2025",
    title: "A new rider app from scratch",
    body: "CO-OP Ride replaced the original. Home, booking, trips, account and onboarding, rebuilt on a current React Native.",
    figure: "496",
    unit: "commits",
  },
  {
    when: "Jan 2026",
    title: "The booking portal",
    body: "A web app for organizations that book rides on behalf of the people they serve.",
    figure: "66",
    unit: "commits",
  },
  {
    when: "Sep 2026",
    title: "Into the backend",
    body: "Python endpoints, Hasura and Postgres changes, and a Go service, so I can take a feature from the database to the lock screen.",
    figure: "25",
    unit: "pull requests",
  },
];

export const toolbox = [
  { area: "Mobile", tools: "React Native, Expo, TypeScript, Swift for Live Activities" },
  { area: "Web", tools: "Next.js, React, Tailwind CSS" },
  { area: "Data", tools: "GraphQL, Apollo Client, Hasura, PostgreSQL" },
  { area: "Backend", tools: "Python with FastAPI, some Go" },
  { area: "Maps and money", tools: "Google Navigation SDK, Google Maps, Stripe" },
  { area: "Shipping", tools: "GitHub Actions, EAS, Sentry, Claude Code" },
];
