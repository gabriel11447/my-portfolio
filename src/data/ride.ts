import type { Point } from "@/lib/polyline";

/** Where the sample trip runs on the little map: start, pickup, drop-off. */
export const TO_PICKUP: Point[] = [
  [60, 372],
  [60, 300],
  [180, 300],
  [180, 240],
];
export const TO_DROPOFF: Point[] = [
  [180, 240],
  [180, 120],
  [300, 120],
  [300, 60],
  [420, 60],
];

export type Leg = "waiting" | "pickup" | "dropoff" | "arrived";

export interface RideStep {
  /** Which part of the route the car is on, and if it is moving. */
  leg: Leg;
  moving: boolean;
  /** Minutes on the clock when the leg starts. */
  minutes: number;
  clock: string;
  /** While the car moves, the turn ahead replaces `detail`. */
  driver: { title: string; detail?: string; action: string };
  rider: { title: string; detail: string };
  log: string;
  /** What Gabriel built that shows up at this moment, one per app. */
  built: { rider: string; driver: string; dispatch: string };
}

export const steps: RideStep[] = [
  {
    leg: "waiting",
    moving: false,
    minutes: 4,
    clock: "9:41",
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
    leg: "pickup",
    moving: true,
    minutes: 4,
    clock: "9:42",
    driver: {
      title: "Head to pickup",
      action: "Swipe when you arrive",
    },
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
    leg: "pickup",
    moving: false,
    minutes: 0,
    clock: "9:46",
    driver: { title: "At pickup", detail: "Waiting for Sam", action: "Swipe to start the ride" },
    rider: { title: "Marta is here", detail: "Look for the silver Camry" },
    log: "Arrived at pickup",
    built: {
      rider: "Call or text the driver through a proxy number that hides both phones.",
      driver: "Undo, for the swipe you didn't mean to make.",
      dispatch: "A status log next to the map, where staff can correct a time or a place.",
    },
  },
  {
    leg: "dropoff",
    moving: true,
    minutes: 8,
    clock: "9:48",
    driver: {
      title: "Head to drop-off",
      action: "Swipe to complete",
    },
    rider: { title: "On your way", detail: "Marta, silver Camry" },
    log: "Rider on board",
    built: {
      rider: "Share My Trip: a live link for whoever is waiting at the other end.",
      driver: "Routes with several riders, guided stop by stop.",
      dispatch: "Route planning that finds trips worth sharing and proposes the order.",
    },
  },
  {
    leg: "arrived",
    moving: false,
    minutes: 0,
    clock: "9:56",
    driver: { title: "Ride complete", detail: "Added to your earnings", action: "Drive it again" },
    rider: { title: "You've arrived", detail: "Rate your ride with Marta" },
    log: "Completed",
    built: {
      rider: "Receipts, ratings and tips, paid with Stripe.",
      driver: "Earnings by trip, and a Face ID check before cashing out.",
      dispatch: "Performance pages with trip hours and hourly pay for each driver.",
    },
  },
];
