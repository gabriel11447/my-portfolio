/**
 * Every word on the site, in English. `pt.ts` has the same shape, and the type
 * check fails if one of them is missing something.
 */
export const en = {
  tag: "en",
  path: "/",
  months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],

  role: "Software Engineer at Driver Systems",
  description:
    "Software engineer building the rider app, the driver app and the dispatch panel behind driver-owned rideshare at Driver Systems.",
  shareAlt:
    "Hi, I'm Gabriel. Where to? An illustrated city by the water with a car on its way to one of its landmarks.",

  skip: "Skip to content",
  skipToAccess: "About accessibility",
  newTab: "(opens in a new tab)",

  nav: {
    label: "Sections",
    stops: {
      ride: "Take a ride",
      shipped: "Just shipped",
      career: "Career",
      projects: "Side projects",
      play: "Off the clock",
      contact: "Contact",
    },
    stopsLeft: (left: number) =>
      left === 0 ? "Last stop" : left === 1 ? "1 stop left" : `${left} stops left`,
    settings: "Language and theme",
    /** Said by the slider that leaves this language, so it's in the other one. */
    switchLanguage: "Ver em português",
    switched: "The site is now in English.",
    night: "Night mode",
  },

  hero: {
    hello: "Hi, I’m Gabriel.",
    whereTo: "Where to?",
    work: "I build the apps behind driver-owned rideshare, now at 100+ trips a day.",
    city: "An illustrated city by the water. Its landmarks are a giant phone, a stack of containers, a control tower, steps up to a flag, a boxing ring and a map pin that holds Gabriel's photo.",
    places: {
      ride: { label: "Take a ride", hint: "Drive one trip across three apps" },
      shipped: { label: "Just shipped", hint: "Private calls, live trip links and more" },
      dispatch: { label: "Plan a shared ride", hint: "Three riders, one car, your route" },
      career: { label: "Career", hint: "From UNESP to Driver Systems" },
      play: { label: "Hit the pads", hint: "30 seconds of Muay Thai" },
      contact: { label: "Say hello", hint: "Message me on LinkedIn" },
    },
  },

  ride: {
    title: "You’re the driver. Take a ride.",
    intro:
      "Swipe on the driver’s phone and the other two apps follow. I work on all three at Driver Systems, and each step points out something I built.",
    note: "Drawn for this page with a made-up trip. The real apps look different.",
    announce: (step: number, of: number, driver: string, rider: string, log: string) =>
      `Step ${step} of ${of}. Driver app: ${driver}. Rider app: ${rider}. Dispatch: ${log}.`,
    rider: { name: "Rider app", detail: "CO-OP Ride, React Native" },
    driver: { name: "Driver app", detail: "CO-OP Driver, React Native and Expo" },
    dispatch: { name: "Dispatch panel", detail: "Internal tool, Next.js" },
    lockScreen: "On the rider’s lock screen",
    short: { waiting: "Matching", pickup: "Here", dropoff: "", arrived: "Done" },
    toPickup: "to pickup",
    toRider: "to Sam",
    toDropoff: "to drop-off",
    niceDriving: "Nice driving",
    oneRider: "1 rider",
    trip: "Trip #1047",
    status: { waiting: "Dispatching", active: "Active", done: "Complete" },
    log: { past: "Done", now: "Now", next: "Not yet" },
    turn: (side: "left" | "right", feet: number) =>
      `Turn ${side} in ${feet.toLocaleString("en-US")} ft`,
    ahead: { pickup: "Pickup is straight ahead", dropoff: "Drop-off is straight ahead" },
    /** One for each step of the trip in `data/ride.ts`. */
    steps: [
      {
        driver: { title: "New ride", detail: "4 min away, 2.1 mi trip", action: "Swipe to accept" },
        rider: { title: "Finding your driver", detail: "Asking drivers near you" },
        log: "Trip requested, offer sent",
        built: {
          rider: "Live progress while the app looks for a driver, instead of a spinner.",
          driver: "The offer card: every stop, with the distance and time to each one.",
          dispatch: "A scoreboard of every attempt to place a trip, and how each one ended.",
        },
      },
      {
        driver: { title: "Head to pickup", detail: "", action: "Swipe when you arrive" },
        rider: { title: "Marta is on the way", detail: "Silver Camry" },
        log: "Accepted, heading to pickup",
        built: {
          rider:
            "The Live Activity on the lock screen and in the Dynamic Island, with its Swift widget.",
          driver:
            "Navigation that recovers its route after a dead zone, a detour or a switch to another app.",
          dispatch: "The map of drivers and trips, updating as phones report their location.",
        },
      },
      {
        driver: {
          title: "At pickup",
          detail: "Waiting for Sam",
          action: "Swipe to start the ride",
        },
        rider: { title: "Marta is here", detail: "Look for the silver Camry" },
        log: "Arrived at pickup",
        built: {
          rider: "Call or text the driver through a proxy number that hides both phones.",
          driver: "Undo, for the swipe you didn't mean to make.",
          dispatch: "A status log next to the map, where staff can correct a time or a place.",
        },
      },
      {
        driver: { title: "Head to drop-off", detail: "", action: "Swipe to complete" },
        rider: { title: "On your way", detail: "Marta, silver Camry" },
        log: "Rider on board",
        built: {
          rider: "Share My Trip: a live link for whoever is waiting at the other end.",
          driver: "Routes with several riders, guided stop by stop.",
          dispatch: "Route planning that finds trips worth sharing and proposes the order.",
        },
      },
      {
        driver: {
          title: "Ride complete",
          detail: "Added to your earnings",
          action: "Drive it again",
        },
        rider: { title: "You've arrived", detail: "Rate your ride with Marta" },
        log: "Completed",
        built: {
          rider: "Receipts, ratings and tips, paid with Stripe.",
          driver: "Earnings by trip, and a Face ID check before cashing out.",
          dispatch: "Performance pages with trip hours and hourly pay for each driver.",
        },
      },
    ],
  },

  shipped: {
    title: "Just shipped",
    filter: "Show work on",
    everything: "Everything",
    count: (items: number) => (items === 1 ? "1 item" : `${items} items`),
    surfaces: {
      rider: "Rider app",
      driver: "Driver app",
      dispatch: "Dispatch",
      backend: "Backend",
    },
    art: { trip: "Sam’s trip", onTheWay: "Marta is on the way", car: "Silver Camry" },
    items: {
      masking: {
        title: "Calls and texts that keep your number private",
        body: "Riders and drivers reach each other through a proxy number, so neither one sees the other's. I built it into both apps and worked on the database, the API and the service behind it.",
      },
      share: {
        title: "Share My Trip",
        body: "A link that lets family follow the ride live, with an ETA for each stop and no app to install.",
      },
      lockScreen: {
        title: "Your trip on the lock screen",
        body: "An iOS Live Activity shows the driver, the car and the ETA on the lock screen and in the Dynamic Island. The trip keeps updating with the phone in your pocket.",
      },
      languages: {
        title: "Rider app in three languages",
        body: "English, Spanish and Brazilian Portuguese, down to the dispatch status lines and the date formats.",
      },
      faceId: {
        title: "Face ID before cash out",
        body: "Drivers can lock the app with biometrics. It never locks while they are online, because ride offers can't wait.",
      },
      scoreboard: {
        title: "A scoreboard for dispatch",
        body: "Dispatchers see each trip's attempts, who was offered it, how far away they were and why nobody took it.",
      },
      polls: {
        title: "Rides to the polls",
        body: "A voter card that shows riders their polling place and early voting site, and books a ride there. We built it as a campaign to bring new riders to the app.",
      },
      navigation: {
        title: "Navigation for trips with many stops",
        body: "Turn-by-turn guidance that goes stop by stop, with the riders and instructions for each one.",
      },
      shared: {
        title: "Shared rides, planned on one screen",
        body: "Finds trips that could ride together, proposes a route and compares it with the current one before anyone commits.",
      },
      earnings: {
        title: "Earnings that explain themselves",
        body: "New dashboard and earnings screens, plus the endpoints that break down what each trip paid.",
      },
    },
  },

  reach: {
    title: "trips a day, and climbing",
    text: "We ramped up a lot in 2026. Next, we want to take the app around the world, so I am getting it ready to speak more languages.",
    live: "Live in the rider app",
    soon: "Translation in progress",
    languages: {
      en: "English",
      es: "Spanish",
      "pt-BR": "Brazilian Portuguese",
      fr: "French",
      ar: "Arabic",
      bn: "Bengali",
      "zh-Hans": "Simplified Chinese",
      "zh-Hant": "Traditional Chinese",
      ht: "Haitian Creole",
      ko: "Korean",
      pl: "Polish",
      ru: "Russian",
      ur: "Urdu",
    },
  },

  dispatch: {
    title: "Now you’re the dispatcher",
    text: "Three riders, one car. Tap the stops in the order you would drive them, and make it quick.",
    map: "Stops on the map",
    pickUp: (name: string) => `Pick up ${name}`,
    dropOff: (name: string) => `Drop off ${name}`,
    /** What a screen reader hears on a stop, so the map isn't needed to plan. */
    away: (task: string, minutes: number) => `${task}, ${minutes} minutes from the car`,
    visited: (task: string, place: number) => `${task}, stop ${place}`,
    locked: (task: string) => `${task}, after the pickup`,
    empty: "empty",
    bestRoute: "Best route",
    yourRoute: "Your route",
    oneAtATime: "One at a time",
    notYet: (name: string) => `${name} isn't in the car yet. Pick them up first.`,
    begin: "Tap a round stop to pick someone up.",
    progress: (aboard: readonly string[], minutes: number) => {
      const names =
        aboard.length > 1
          ? `${aboard.slice(0, -1).join(", ")} and ${aboard[aboard.length - 1]} are`
          : `${aboard[0]} is`;
      return `${aboard.length ? `${names} in the car.` : "The car is empty."} ${minutes} minutes so far.`;
    },
    shorter: (minutes: number) => `There’s a route ${minutes} minutes shorter.`,
    solved: "That’s the shortest route there is.",
    newTrips: "New trips",
    showMine: "Show my route",
    showBest: "Show the best route",
    again: "Try again",
    undo: "Undo",
    restart: "Start over",
    note: "I built the real version into our dispatch panel in September 2026.",
  },

  career: {
    title: "The route so far",
    intro:
      "I have been building with React Native since 2019. I joined Driver Systems in December 2022, where I have made 3,464 commits and opened 311 pull requests, and I am the top contributor on all five apps I work on.",
    commits: "commits",
    pulls: "pull requests",
    asOf: "Counts from GitHub, December 2026.",
    stops: {
      unesp: {
        when: "2018 to 2022",
        title: "Computer Science at UNESP",
        body: "São Paulo State University, Brazil.",
      },
      infoJr: {
        when: "2019 to 2020",
        title: "Info Jr.",
        body: "The junior enterprise at UNESP. I worked on iCampus, the campus app, and learned React Native while we moved it from class to function components.",
      },
      pecege: {
        when: "2020 to 2021",
        title: "Internship at Pecege",
        body: "Move, the app for the ESALQ MBA, including a second version designed to work fully with screen readers.",
      },
      codexteam: {
        when: "2021 to 2022",
        title: "CodeXteam",
        body: "The first generation of the driver and rider apps for The Drivers Cooperative, in React Native.",
      },
      websolutions: {
        when: "2022 to 2023",
        title: "WebSolutionsFL",
        body: "A part-time contract on a crypto wallet app, in React Native and TypeScript, for storing and trading NFTs.",
      },
      driverSystems: {
        when: "Dec 2022",
        title: "Driver Systems",
        body: "Joined to help rebuild the whole platform, starting with the rider app: booking, payments and live tracking.",
      },
      driverApp: {
        when: "Nov 2023",
        title: "The driver app",
        body: "Turn-by-turn navigation, shared routes, shifts, earnings and onboarding for the people doing the driving.",
      },
      web: {
        when: "Nov 2024",
        title: "Over to the web",
        body: "The dispatch panel in Next.js, where staff approve drivers, watch trips and step in when one goes wrong.",
      },
      coopRide: {
        when: "May 2025",
        title: "A new rider app from scratch",
        body: "CO-OP Ride replaced the original. Home, booking, trips, account and onboarding, rebuilt on a current React Native.",
      },
      portal: {
        when: "Jan 2026",
        title: "The booking portal",
        body: "A web app for organizations that book rides on behalf of the people they serve.",
      },
      backend: {
        when: "Sep 2026",
        title: "Into the backend",
        body: "Python endpoints, Hasura and Postgres changes, and a Go service, so I can take a feature from the database to the lock screen.",
      },
    },
    toolbox: "What I work with",
    tools: [
      { area: "Mobile", tools: "React Native, Expo, TypeScript, Swift for Live Activities" },
      { area: "Web", tools: "Next.js, React, Tailwind CSS" },
      { area: "Data", tools: "GraphQL, Apollo Client, Hasura, PostgreSQL" },
      { area: "Backend", tools: "Python with FastAPI, some Go" },
      { area: "Maps and money", tools: "Google Navigation SDK, Google Maps, Stripe" },
      { area: "Shipping", tools: "GitHub Actions, EAS, Sentry, Claude Code" },
    ],
  },

  projects: {
    title: "Side projects",
    intro: "Built in React, React Native and Flutter between 2020 and 2021.",
    links: { open: "Open", code: "Code", mobile: "Mobile code" },
    of: (name: string) => `for ${name}`,
    items: {
      oraculo:
        "Look up any League of Legends player: matches, win rate and rank in every queue. I published it on Google Play.",
      pokedex:
        "A Pokédex for the web. It grew into a mobile version with GraphQL and a guessing game.",
      devquiz: "Short quizzes for developers, in four levels from easy to expert.",
      rentx: "Car rental on your phone: pick the dates, pick the car, book it.",
    },
  },

  pads: {
    title: "One round on the pads",
    text: "I like Muay Thai, so here is a trainer to hit. Each strike is shouted in Thai: answer with the right one before the ring closes. Try all five first, then ring the bell.",
    byEar:
      "You can play this by ear. Every strike button says its Thai word when you try it. In the round, answer with the buttons or with keys 1 to 5. Slow pace gives you more time.",
    game: "Pad work round. Answer with keys 1 to 5.",
    start: "Ring the bell",
    again: "Go again",
    sound: { on: "Voice and sound on", off: "Voice and sound off" },
    pace: { slow: "Slow pace on", normal: "Slow pace off" },
    stop: "Stop the round",
    voice: "Voice:",
    handsUp: "Hands up.",
    landed: "landed",
    inARow: "in a row",
    controls: "Strikes",
    key: (n: number) => `key ${n}`,
    strikes: { mat: "Punch", sok: "Elbow", khao: "Knee", te: "Kick", teep: "Push kick" },
    lesson: (call: string, strike: string, key: number) =>
      `${call} is the ${strike.toLowerCase()}, key ${key}.`,
    correction: (call: string, strike: string) => `${call} is the ${strike.toLowerCase()}.`,
    score: (landed: number): string => (landed === 1 ? "strike landed" : "strikes landed"),
    ranks: {
      ajarn: "Ajarn: a master.",
      kru: "Kru: a teacher.",
      nakMuay: "Nak muay: a fighter.",
      warmUp: "Good warm-up.",
    },
    bestStreak: "Best streak",
    average: "Average time",
    workOn: "Work on your",
    oldRecord: "Old record",
    record: "Your record",
  },

  islands: {
    title: "Also on my map",
    zelda: {
      name: "Zelda",
      note: "My favorite from Nintendo",
      art: "A forest clearing with a sword standing in a stone, lit from above.",
    },
    gym: { name: "The gym", note: "", art: "A loaded barbell on a rack, next to a bench." },
    games: { name: "Games", note: "", art: "Two arcade cabinets, one blue and one red." },
    dogs: { name: "Dogs", note: "", art: "A dog sitting by its house, with a ball in the grass." },
    capybaras: {
      name: "Capybaras",
      note: "",
      art: "A capybara dozing in a hot spring with an orange on its head.",
    },
    girlfriend: {
      name: "My girlfriend",
      note: "Next stop: building a family together",
      art: "A small house with its lights on, and two map pins side by side under a heart.",
    },
  },

  contact: {
    title: "This is your stop",
    text: "Questions about the work, or just want to talk about maps, mobility and mobile apps? Say hello.",
    linkedin: "Message me on LinkedIn",
    github: "See my GitHub",
  },

  access: {
    title: "This site works with screen readers",
    text: "You can read all of it and play both games without seeing the screen: the map reads out distances, and the trainer calls every strike out loud. It also works with just a keyboard, and holds still if your device asks for less motion.",
    help: "Something in your way? Tell me and I’ll fix it.",
  },
};

export type Copy = typeof en;
