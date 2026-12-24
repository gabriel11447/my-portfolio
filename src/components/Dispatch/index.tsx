"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import {
  arrivals,
  bestRoute,
  canVisit,
  drive,
  FIRST,
  isPickup,
  newTrips,
  oneAtATime,
  place,
  riderOf,
  riders,
  STOPS,
  type Stop,
} from "@/lib/pool";
import { roundedPath } from "@/lib/polyline";
import CityMap from "./CityMap";
import styles from "./Dispatch.module.scss";

const nameOf = (stop: Stop) => riders[riderOf(stop)];
const task = (stop: Stop) => `${isPickup(stop) ? "Pick up" : "Drop off"} ${nameOf(stop)}`;

/** A small version of the shared ride planner in the dispatch panel. */
export default function Dispatch() {
  const [trips, setTrips] = useState(FIRST);
  const [order, setOrder] = useState<readonly Stop[]>([]);
  const [showBest, setShowBest] = useState(false);
  const [locked, setLocked] = useState<Stop | null>(null);
  const actions = useRef<HTMLDivElement>(null);

  const best = useMemo(() => bestRoute(trips), [trips]);
  const alone = useMemo(() => oneAtATime(trips), [trips]);

  const done = order.length === STOPS.length;
  const shown = showBest ? best.order : order;
  const times = arrivals(trips, shown);
  const mine = arrivals(trips, order).at(-1) ?? 0;
  const extra = mine - best.minutes;

  // On a phone the result shows up below the map.
  useEffect(() => {
    if (done) actions.current?.scrollIntoView({ block: "nearest" });
  }, [done]);

  const visit = (stop: Stop) => {
    if (order.includes(stop)) return;
    if (!canVisit(order, stop)) return setLocked(stop);
    setLocked(null);
    setOrder([...order, stop]);
  };

  const restart = (next = trips) => {
    setTrips(next);
    setOrder([]);
    setShowBest(false);
    setLocked(null);
  };

  const legs = shown.map((stop, i) => {
    const from = i ? trips.stops[shown[i - 1]] : trips.car;
    return roundedPath(drive(from, trips.stops[stop]).map(place), 16);
  });
  const riding = riders.filter((_, i) => order.includes(i) && !order.includes(i + riders.length));
  const [carX, carY] = place(trips.car);

  const status = () => {
    if (locked !== null) return `${nameOf(locked)} isn't in the car yet. Pick them up first.`;
    if (!order.length) return "Tap a round stop to pick someone up.";
    const aboard = riding.length ? `${listed(riding)} in the car.` : "The car is empty.";
    return `${aboard} ${mine} minutes so far.`;
  };

  return (
    <section id="dispatch" className={`band ${styles.dispatch}`} aria-labelledby="dispatch-title">
      <div className={`wrap ${styles.grid}`}>
        <div className={styles.panel}>
          <h2 id="dispatch-title">Now you’re the dispatcher</h2>
          <p className={styles.text}>
            Three riders, one car. Tap the stops in the order you would drive them, and make it
            quick.
          </p>

          <ol className={styles.slots} aria-label={showBest ? "Best route" : "Your route"}>
            {STOPS.map((slot) => {
              const stop = shown[slot];
              return (
                <li key={slot} data-filled={stop !== undefined}>
                  {stop === undefined ? (
                    <span className={styles.empty}>{slot + 1}</span>
                  ) : (
                    <>
                      <Badge stop={stop} />
                      <small>{times[slot]} min</small>
                      <span className="srOnly">{task(stop)}</span>
                    </>
                  )}
                </li>
              );
            })}
          </ol>

          <div aria-live="polite" className={styles.status}>
            {done ? (
              <>
                <h3>
                  {extra
                    ? `There's a route ${extra} minutes shorter.`
                    : "That's the shortest route there is."}
                </h3>
                <dl className={styles.bars}>
                  <Bar name="Your route" minutes={mine} of={alone.minutes} tone="mine" />
                  <Bar name="Best route" minutes={best.minutes} of={alone.minutes} tone="best" />
                  <Bar name="One at a time" minutes={alone.minutes} of={alone.minutes} />
                </dl>
              </>
            ) : (
              <p>{status()}</p>
            )}
          </div>

          <div className={styles.actions} ref={actions}>
            {done ? (
              <>
                <button type="button" className={styles.main} onClick={() => restart(newTrips())}>
                  New trips
                </button>
                {extra > 0 && (
                  <button type="button" onClick={() => setShowBest(!showBest)}>
                    {showBest ? "Show my route" : "Show the best route"}
                  </button>
                )}
                <button type="button" onClick={() => restart()}>
                  Try again
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  disabled={!order.length}
                  onClick={() => {
                    setOrder(order.slice(0, -1));
                    setLocked(null);
                  }}
                >
                  Undo
                </button>
                <button type="button" disabled={!order.length} onClick={() => restart()}>
                  Start over
                </button>
              </>
            )}
          </div>

          <p className={styles.note}>
            I built the real version into our dispatch panel in September 2026.
          </p>
        </div>

        <div className={styles.map}>
          <svg viewBox="0 0 800 600" aria-hidden="true">
            <CityMap />
            <g data-best={showBest} className={styles.legs}>
              {legs.map((leg, i) => (
                <path key={`${showBest}${shown[i]}`} d={leg} className={styles.case} />
              ))}
              {legs.map((leg, i) => (
                <path
                  key={`${showBest}${shown[i]}`}
                  d={leg}
                  pathLength={1}
                  className={styles.leg}
                  style={{ "--turn": showBest ? i : 0 } as CSSProperties}
                />
              ))}
            </g>
            <g
              key={`${showBest}${legs.length}`}
              className={styles.car}
              style={
                legs.length
                  ? { offsetPath: `path("${legs[legs.length - 1]}")` }
                  : { transform: `translate(${carX}px, ${carY}px)` }
              }
            >
              <circle r="31" fill="#fff" />
              <circle r="25" fill="#0e1647" />
              <path d="M15 0L-11 -12L-5 0L-11 12Z" fill="#fff" />
            </g>
          </svg>

          {trips.stops.map((corner, stop) => {
            const [x, y] = place(corner);
            const turn = shown.indexOf(stop);
            const open = canVisit(order, stop);
            return (
              <button
                key={stop}
                type="button"
                className={styles.stop}
                style={{ left: `${x / 8}%`, top: `${y / 6}%` }}
                data-state={turn >= 0 ? "done" : open ? "open" : "locked"}
                aria-disabled={!open}
                aria-label={
                  turn >= 0
                    ? `${task(stop)}, stop ${turn + 1}`
                    : open
                      ? task(stop)
                      : `${task(stop)}, after the pickup`
                }
                onClick={() => visit(stop)}
              >
                <Badge stop={stop} />
                {turn >= 0 && <i aria-hidden="true">{turn + 1}</i>}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/** Round for a pickup, square for a drop-off, in the rider's colour. */
function Badge({ stop }: { stop: Stop }) {
  return (
    <span
      className={styles.badge}
      data-rider={riderOf(stop)}
      data-kind={isPickup(stop) ? "pickup" : "dropoff"}
      aria-hidden="true"
    >
      {nameOf(stop)[0]}
    </span>
  );
}

interface BarProps {
  name: string;
  minutes: number;
  /** The longest of the three, which fills the row. */
  of: number;
  tone?: "mine" | "best";
}

function Bar({ name, minutes, of, tone }: BarProps) {
  return (
    <div data-tone={tone}>
      <dt>{name}</dt>
      <dd>
        <span style={{ width: `${Math.min(100, (minutes / of) * 100)}%` }} />
        <b>{minutes} min</b>
      </dd>
    </div>
  );
}

const listed = (names: readonly string[]) =>
  names.length > 1
    ? `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]} are`
    : `${names[0]} is`;
