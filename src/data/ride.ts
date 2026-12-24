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

/** The words for each step are in `i18n`, in the same order. */
export interface RideStep {
  /** Which part of the route the car is on, and if it is moving. */
  leg: Leg;
  moving: boolean;
  /** Minutes on the clock when the leg starts. */
  minutes: number;
  clock: string;
}

export const steps: RideStep[] = [
  { leg: "waiting", moving: false, minutes: 4, clock: "9:41" },
  { leg: "pickup", moving: true, minutes: 4, clock: "9:42" },
  { leg: "pickup", moving: false, minutes: 0, clock: "9:46" },
  { leg: "dropoff", moving: true, minutes: 8, clock: "9:48" },
  { leg: "arrived", moving: false, minutes: 0, clock: "9:56" },
];
