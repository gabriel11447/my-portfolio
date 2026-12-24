import { useEffect, useRef, useState } from "react";
import { TO_DROPOFF, TO_PICKUP, type RideStep } from "@/data/ride";
import { headingAt, nextTurn, pointAt, polylineLength, type Point } from "@/lib/polyline";

const DRIVE_MS = 14000;
const CATCH_UP_MS = 700;

/** Scale of the little map, for the distances the driver reads. */
const FEET_PER_UNIT = 20;

const ROUTE: Point[] = [...TO_PICKUP, ...TO_DROPOFF.slice(1)];
const PICKUP_AT = polylineLength(TO_PICKUP);
const DROPOFF_AT = polylineLength(ROUTE);

export interface Car {
  position: Point;
  heading: number;
  /** Minutes left on the current leg. */
  minutes: number;
  /** 0 to 1 along the current leg. */
  progress: number;
  /** Spoken-style instruction for the road ahead. */
  instruction: string;
}

function targetFor({ leg }: RideStep) {
  if (leg === "waiting") return 0;
  return leg === "pickup" ? PICKUP_AT : DROPOFF_AT;
}

/** Drives the car along the route: slowly while a leg runs, quickly to catch up. */
export function useCar(step: RideStep): Car {
  const [travelled, setTravelled] = useState(0);
  const latest = useRef(0);

  useEffect(() => {
    const from = step.leg === "waiting" ? 0 : latest.current;
    const to = targetFor(step);
    // A swipe can come before the car has arrived. Finish that leg first.
    const legStart = step.leg === "dropoff" ? Math.max(from, PICKUP_AT) : from;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration = step.moving ? DRIVE_MS : CATCH_UP_MS;
    const begin = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const t = still && !step.moving ? 1 : Math.min((now - begin) / duration, 1);
      const eased = step.moving ? t : 1 - (1 - t) ** 3;
      // With reduced motion the car waits at the start of the leg until the swipe.
      const next = still && step.moving ? legStart : legStart + (to - legStart) * eased;
      latest.current = next;
      setTravelled(next);
      if (t < 1 && !still) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [step]);

  const start = step.leg === "dropoff" || step.leg === "arrived" ? PICKUP_AT : 0;
  const end = step.leg === "waiting" ? PICKUP_AT : targetFor(step);
  const progress = Math.min(Math.max((travelled - start) / (end - start), 0), 1);

  const leg = step.leg === "dropoff" ? TO_DROPOFF : TO_PICKUP;
  const turn = nextTurn(leg, travelled - start);
  const feet = turn && Math.max(Math.round((turn.distance * FEET_PER_UNIT) / 100) * 100, 100);

  return {
    position: pointAt(ROUTE, travelled),
    heading: headingAt(ROUTE, travelled),
    minutes: Math.max(Math.ceil(step.minutes * (1 - progress)), step.moving ? 1 : 0),
    progress,
    instruction: turn
      ? `Turn ${turn.side} in ${feet?.toLocaleString("en-US")} ft`
      : `${step.leg === "dropoff" ? "Drop-off" : "Pickup"} is straight ahead`,
  };
}
