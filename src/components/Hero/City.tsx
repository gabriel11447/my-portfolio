import { memo, type CSSProperties, type ReactNode } from "react";
import { Box, UNIT } from "@/components/Iso";
import type { Destination } from "@/data/destinations";
import { polygon } from "@/lib/iso";
import type { Point } from "@/lib/polyline";
import styles from "./City.module.scss";
import { landmarks } from "./landmarks";
import {
  blocks,
  columns,
  HEIGHTS,
  iso,
  lastRow,
  PITCH,
  road,
  ROUTES,
  SCALE,
  START_POINT,
  VIEW,
  type Block,
} from "./plan";

const BOX = `${VIEW.x} ${VIEW.y} ${VIEW.width} ${VIEW.height}`;

interface CityProps {
  /** The landmark the route leads to. */
  to: Destination;
  /** The car is on its way there. */
  going: boolean;
}

/**
 * The city on the landing screen, in layers: the ground, what moves on it, the
 * buildings, and the route again on top so you can follow it behind them. The
 * layers that hold still are drawn once.
 */
export default function City({ to, going }: CityProps) {
  const route = ROUTES[to];
  return (
    <>
      <Ground />
      <svg className={styles.layer} viewBox={BOX} aria-hidden="true">
        <g key={to} className={styles.route}>
          <path className={styles.routeCase} d={route} pathLength={1} />
          <path className={styles.routeLine} d={route} pathLength={1} />
        </g>
      </svg>
      <Traffic />
      <Buildings to={to} />
      <svg className={styles.layer} viewBox={BOX} aria-hidden="true">
        <path key={to} className={styles.ghost} d={route} pathLength={1} />
        <g
          className={styles.puck}
          data-going={going}
          style={{ "--path": `path("${route}")` } as CSSProperties}
        >
          <ellipse rx="19" ry="11" fill="#fff" />
          <ellipse rx="12.500" ry="7" className={styles.redInk} />
        </g>
      </svg>
      <span className={styles.pulse} style={{ translate: onPage(START_POINT) }} hidden={going} />
    </>
  );
}

const at = ({ column, row }: Pick<Block, "column" | "row">) => iso(column * PITCH, row * PITCH);

/**
 * A point of the drawing as a CSS translation. Things that never stop moving are
 * elements of their own, laid between the drawings: that way the browser slides
 * them around without drawing the city again.
 */
const onPage = ([x, y]: Point) =>
  [x - VIEW.x, y - VIEW.y].map((v) => `${((v / VIEW.width) * 100).toFixed(2)}cqw`).join(" ");

const Ground = memo(function Ground() {
  // Down the coast one block at a time, then back along the far side of the city.
  const coast = columns.flatMap((column) => {
    const [x0, x1] = [column, column + 1].map((c) => c * PITCH - 0.21);
    const y = (lastRow(column) + 1) * PITCH + 0.04;
    return [
      [x0, y],
      [x1, y],
    ] as const;
  });
  const [endX] = coast[coast.length - 1];
  const outline = (z: number, grow = 0): Point[] => [
    ...coast.map(([x, y]) => iso(x - grow, y + grow, z)),
    iso(endX, -20, z),
    iso(coast[0][0], -20, z),
  ];
  const depth = -0.34;
  const parks = blocks.filter(({ kind }) => kind === "park");

  return (
    <svg className={styles.layer} viewBox={BOX} aria-hidden="true">
      <polygon className={styles.shallows} points={polygon(...outline(depth, 0.45))} />
      {columns.map((column, i) => {
        const [[x0, y], [x1]] = [coast[i * 2], coast[i * 2 + 1]];
        return (
          <polygon
            key={column}
            className={styles.shore}
            points={polygon(iso(x0, y), iso(x1, y), iso(x1, y, depth), iso(x0, y, depth))}
          />
        );
      })}
      <polygon className={styles.land} points={polygon(...outline(0))} />
      {parks.map((block) => {
        const [x, y] = at(block);
        return (
          <polygon
            key={`${block.column},${block.row}`}
            className={styles.park}
            points={polygon(iso(0, 0), iso(1, 0), iso(1, 1), iso(0, 1))}
            transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`}
          />
        );
      })}
    </svg>
  );
});

const Buildings = memo(function Buildings({ to }: { to: Destination }) {
  return (
    <svg
      className={styles.layer}
      viewBox={BOX}
      role="img"
      aria-label="An illustrated city by the water. Its landmarks are a giant phone, a stack of containers, a control tower, steps up to a flag, a boxing ring and a map pin that holds Gabriel's photo."
    >
      <defs>
        {HEIGHTS.map((height, i) => (
          <Building key={height} id={`building-${i}`} height={height} />
        ))}
        <Trees />
      </defs>
      {blocks.map((block) => {
        const { column, row, kind, height, paint } = block;
        const [x, y] = at(block);
        const place = `translate(${x.toFixed(1)} ${y.toFixed(1)})`;
        // The city goes up in a wave that starts at the car.
        const wave = { "--wave": Math.round(Math.hypot(column - row + 3, (column + row - 9) / 2)) };
        const key = `${column},${row}`;
        if (kind === "plaza") return null;
        if (kind === "park" || kind === "building") {
          return (
            <use
              key={key}
              href={kind === "park" ? "#trees" : `#building-${height}`}
              transform={place}
              className={`${styles.rise} ${paint ? styles[paint] : ""}`}
              style={wave as CSSProperties}
            />
          );
        }
        const Landmark = landmarks[kind];
        return (
          <g key={key} transform={place}>
            <g className={styles.rise} style={wave as CSSProperties}>
              <g className={styles.landmark} data-active={to === kind}>
                <g transform={`scale(${(SCALE / UNIT).toFixed(4)})`}>
                  <Landmark />
                </g>
              </g>
            </g>
          </g>
        );
      })}
    </svg>
  );
});

function Building({ id, height }: { id: string; height: number }) {
  // Tall buildings step back from the pavement, low ones fill their block.
  const inset = height > 1.6 ? 0.1 : 0.03;
  const [a, b] = [inset, 1 - inset];
  const panes = (wall: (from: number, to: number, low: number, high: number) => Point[]) => {
    let d = "";
    for (let low = 0.1; low + 0.12 <= height - 0.06; low += 0.3) {
      for (const from of [0.12, 0.42, 0.72]) {
        const corners = wall(a + from * (b - a), a + (from + 0.16) * (b - a), low, low + 0.12);
        d += `M${corners.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L")}Z`;
      }
    }
    return d;
  };
  const reach = b + Math.min(height, 0.8) * 0.4;

  return (
    <g id={id}>
      <polygon
        className={styles.shadow}
        points={polygon(iso(b, a), iso(reach, a + 0.14), iso(reach, b), iso(b, b))}
      />
      <polygon
        className={styles.wallLit}
        points={polygon(iso(a, b), iso(b, b), iso(b, b, height), iso(a, b, height))}
      />
      <polygon
        className={styles.wallDark}
        points={polygon(iso(b, b), iso(b, a), iso(b, a, height), iso(b, b, height))}
      />
      <path
        className={styles.glass}
        d={panes((from, to, low, high) => [
          iso(from, b, low),
          iso(to, b, low),
          iso(to, b, high),
          iso(from, b, high),
        ])}
      />
      <path
        className={styles.glassDark}
        d={panes((from, to, low, high) => [
          iso(b, from, low),
          iso(b, to, low),
          iso(b, to, high),
          iso(b, from, high),
        ])}
      />
      <polygon
        className={styles.roof}
        points={polygon(iso(a, a, height), iso(b, a, height), iso(b, b, height), iso(a, b, height))}
      />
    </g>
  );
}

const TREES: Point[] = [
  [0.24, 0.26],
  [0.68, 0.2],
  [0.44, 0.52],
  [0.82, 0.58],
  [0.22, 0.78],
  [0.62, 0.84],
];

const Trees = () => (
  <g id="trees">
    {TREES.map(([x, y]) => {
      const [cx, cy] = iso(x, y);
      return (
        <g key={`${x}${y}`} transform={`translate(${cx.toFixed(1)} ${cy.toFixed(1)})`}>
          <ellipse cx="4" rx="10" ry="4.500" className={styles.shadow} />
          <circle cy="-12" r="10" className={styles.tree} />
          <circle cx="-3" cy="-15" r="6" className={styles.treeLit} />
        </g>
      );
    })}
  </g>
);

interface Lane {
  /** The street, and whether it runs down to the right ("x") or to the left ("y"). */
  street: number;
  axis: "x" | "y";
  from: number;
  to: number;
  seconds: number;
  /** How far into its trip the car is when the page opens. */
  start: number;
  tone: "red" | "blue" | "gold" | "plain" | "navy";
}

const LANES: Lane[] = [
  { axis: "x", street: 6, from: 2.6, to: 16, seconds: 17, start: 0.45, tone: "gold" },
  { axis: "x", street: 5, from: 15, to: 1.6, seconds: 19, start: 0.55, tone: "blue" },
  { axis: "x", street: 8, from: 15, to: 3.6, seconds: 16, start: 0.2, tone: "plain" },
  { axis: "x", street: 3, from: 0, to: 13, seconds: 18, start: 0.3, tone: "red" },
  { axis: "x", street: 10, from: 5.6, to: 15, seconds: 14, start: 0.6, tone: "blue" },
  { axis: "y", street: 5, from: -5, to: 8.4, seconds: 18, start: 0.7, tone: "plain" },
  { axis: "y", street: 7, from: 11, to: -4, seconds: 20, start: 0.35, tone: "gold" },
  { axis: "y", street: 9, from: -3, to: 12.4, seconds: 19, start: 0.5, tone: "red" },
  { axis: "y", street: 4, from: 8, to: -5, seconds: 17, start: 0.1, tone: "blue" },
];

const Traffic = memo(function Traffic() {
  const cars: ReactNode[] = LANES.map((lane, i) => {
    const { axis, street, from, to, seconds, start, tone } = lane;
    // Keep right.
    const side = (to > from ? 1 : -1) * (axis === "x" ? 0.1 : -0.1);
    const middle = road(street) + side;
    const [ax, ay] = axis === "x" ? iso(from * PITCH, middle) : iso(middle, from * PITCH);
    const [bx, by] = axis === "x" ? iso(to * PITCH, middle) : iso(middle, to * PITCH);
    const [w, d] = axis === "x" ? [0.44, 0.18] : [0.18, 0.44];
    const style = {
      "--from": onPage([ax, ay]),
      "--to": onPage([bx, by]),
      animationDuration: `${seconds}s`,
      animationDelay: `${(-seconds * start).toFixed(1)}s`,
    } as CSSProperties;
    return (
      <span key={i} className={styles.car} style={style}>
        <svg viewBox="-18 -18 36 36" aria-hidden="true">
          <Box at={[-w / 2, -d / 2, 0.03]} size={[w, d, 0.12]} tone={tone} />
          <Box at={[-w / 3.4, -d / 3.4, 0.15]} size={[w / 1.7, d / 1.7, 0.1]} tone="navy" />
        </svg>
      </span>
    );
  });
  return cars;
});
