import type { Point } from "./polyline";

/**
 * A shared ride as a puzzle: one car, three riders, six stops. Pure, so the same
 * trips give the same answer on the server and in the browser.
 */

export const COLUMNS = 8;
export const ROWS = 6;
/** Minutes to drive one block. */
const BLOCK = 2;

export const riders = ["Ana", "Ben", "Cleo"] as const;

/** An intersection, as [column, row]. */
export type Corner = readonly [number, number];

/** Stops are numbered 0 to 5: the three pickups, then the drop-offs in the same order. */
export type Stop = number;
export const STOPS: readonly Stop[] = [0, 1, 2, 3, 4, 5];

export interface Trips {
  car: Corner;
  stops: readonly Corner[];
}

// A river runs between two of the columns, and only some streets cross it.
export const RIVER_AFTER = 4;
export const BRIDGES: readonly number[] = [1, 4];

export const riderOf = (stop: Stop) => stop % riders.length;
export const isPickup = (stop: Stop) => stop < riders.length;

/** A drop-off opens once its rider is in the car. */
export const canVisit = (order: readonly Stop[], stop: Stop) =>
  !order.includes(stop) && (isPickup(stop) || order.includes(stop - riders.length));

/** The corners a car turns at on the way, by the fewest blocks and then the fewest turns. */
export function drive(from: Corner, to: Corner): Corner[] {
  const [ax, ay] = from;
  const [bx, by] = to;
  const crosses = ax <= RIVER_AFTER !== bx <= RIVER_AFTER;
  if (!crosses) return tidy([from, [bx, ay], to]);
  const over = (row: number) => Math.abs(ay - row) + Math.abs(by - row);
  const row = [...BRIDGES].sort((a, b) => over(a) - over(b))[0];
  return tidy([from, [ax, row], [bx, row], to]);
}

/** Drops repeated corners and the ones on a straight line. */
function tidy(path: Corner[]): Corner[] {
  const distinct = path.filter(([x, y], i) => !i || x !== path[i - 1][0] || y !== path[i - 1][1]);
  return distinct.filter((corner, i) => {
    const [before, after] = [distinct[i - 1], distinct[i + 1]];
    if (!before || !after) return true;
    const straight = [0, 1].some(
      (axis) => before[axis] === corner[axis] && corner[axis] === after[axis],
    );
    return !straight;
  });
}

const blocks = (path: readonly Corner[]) =>
  path.reduce(
    (sum, [x, y], i) => sum + (i ? Math.abs(x - path[i - 1][0]) + Math.abs(y - path[i - 1][1]) : 0),
    0,
  );

const minutesBetween = (from: Corner, to: Corner) => blocks(drive(from, to)) * BLOCK;

/** Minutes from wherever the car is now, which is what a dispatcher would ask. */
export const minutesTo = ({ car, stops }: Trips, order: readonly Stop[], stop: Stop) =>
  minutesBetween(order.length ? stops[order[order.length - 1]] : car, stops[stop]);

/** Minutes on the clock on reaching each stop. */
export function arrivals({ car, stops }: Trips, order: readonly Stop[]): number[] {
  let clock = 0;
  return order.map((stop, i) => {
    clock += minutesBetween(i ? stops[order[i - 1]] : car, stops[stop]);
    return clock;
  });
}

export const minutes = (trips: Trips, order: readonly Stop[]) => arrivals(trips, order).at(-1) ?? 0;

function* orders(taken: readonly Stop[] = []): Generator<readonly Stop[]> {
  if (taken.length === STOPS.length) yield taken;
  for (const stop of STOPS) if (canVisit(taken, stop)) yield* orders([...taken, stop]);
}

const shortest = (trips: Trips, candidates: Iterable<readonly Stop[]>) => {
  let best: { order: readonly Stop[]; minutes: number } | null = null;
  for (const order of candidates) {
    const total = minutes(trips, order);
    if (!best || total < best.minutes) best = { order, minutes: total };
  }
  return best!;
};

/** All 90 legal orders, tried one by one. */
export const bestRoute = (trips: Trips) => shortest(trips, orders());

/** The same car taking one rider at a time, in the best order for that. */
export const oneAtATime = (trips: Trips) =>
  shortest(
    trips,
    [...orders()].filter((order) =>
      order.every((stop, i) => i % 2 === 0 || stop === order[i - 1] + riders.length),
    ),
  );

/** Always going to the closest stop, which is what most people try first. */
export function nearestFirst(trips: Trips) {
  const order: Stop[] = [];
  while (order.length < STOPS.length) {
    const here = order.length ? trips.stops[order[order.length - 1]] : trips.car;
    const open = STOPS.filter((stop) => canVisit(order, stop));
    order.push(
      open.reduce((a, b) =>
        minutesBetween(here, trips.stops[b]) < minutesBetween(here, trips.stops[a]) ? b : a,
      ),
    );
  }
  return { order, minutes: minutes(trips, order) };
}

/** Worth solving: sharing saves a lot, and the obvious route is not the best one. */
export function isGood(trips: Trips): boolean {
  const places = [trips.car, ...trips.stops];
  const apart = places.every(([ax, ay], i) =>
    places.slice(i + 1).every(([bx, by]) => Math.abs(ax - bx) + Math.abs(ay - by) > 1),
  );
  if (!apart) return false;
  const best = bestRoute(trips).minutes;
  return best <= oneAtATime(trips).minutes * 0.7 && nearestFirst(trips).minutes > best;
}

export function newTrips(random: () => number = Math.random): Trips {
  const corner = (): Corner => [Math.floor(random() * COLUMNS), Math.floor(random() * ROWS)];
  for (let i = 0; i < 2000; i++) {
    const trips = { car: corner(), stops: STOPS.map(corner) };
    if (isGood(trips)) return trips;
  }
  return FIRST;
}

/** The first set is fixed, so the server and the browser draw the same map. */
export const FIRST: Trips = {
  car: [1, 5],
  stops: [
    [3, 2],
    [1, 2],
    [0, 3],
    [3, 4],
    [6, 4],
    [6, 2],
  ],
};

export const place = ([column, row]: Corner): Point => [50 + column * 100, 50 + row * 100];
