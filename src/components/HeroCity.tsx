import type { CSSProperties, ReactNode } from "react";
import { roundedPath, type Point } from "@/lib/polyline";
import styles from "./HeroCity.module.scss";

/** Distance between the same corner of two neighbouring blocks. */
const PITCH = 1.42;
const ROAD = PITCH - 1;
const SCALE = 62;

/**
 * The city, one character column per block, back row first. Numbers are
 * building heights (0.06 is an open plaza), "p" is a park. Blocks in front of
 * the route are plazas and parks, so nothing hides it.
 */
const PLAN: (number | "p")[][] = [
  [1.9, 1.3, 2.7, 1.7, 3.1, 2.1, 1.2],
  [1.5, 2.3, 1.1, 2.5, 1.4, "p", 1.0],
  [1.0, 1.7, 1.9, 1.3, 0.06, "p", 0.8],
  [1.4, "p", 1.2, 0.9, "p", 0.7, 1.2],
  [0.8, 1.1, 0.7, 0.8, 0.06, 0.7, 0.5],
  [0.9, "p", 0.06, "p", 0.5, 0.9, 0.6],
  [0.5, 0.06, 0.5, 0.7, 0.35, 0.6, 0.3],
];

/** Blocks that get a wall colour of their own. */
const PAINTED: Record<string, "red" | "blue"> = {
  "0-2": "blue",
  "1-3": "red",
  "3-5": "blue",
  "5-5": "red",
  "2-1": "blue",
  "4-1": "red",
};

const SIZE = PLAN.length * PITCH;
const road = (index: number) => index * PITCH - ROAD / 2;

function iso(x: number, y: number, z = 0): Point {
  return [(x - y) * 0.866 * SCALE, (x + y) * 0.5 * SCALE - z * SCALE];
}

const polygon = (...points: Point[]) =>
  points.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");

const ROUTE: Point[] = [
  iso(road(1), SIZE + 0.1),
  iso(road(1), road(5)),
  iso(road(4), road(5)),
  iso(road(4), road(2)),
  iso(road(6), road(2)),
];
const ROUTE_PATH = roundedPath(ROUTE, 16);
const [PIN_X, PIN_Y] = ROUTE[ROUTE.length - 1];

export default function HeroCity() {
  const blocks: ReactNode[] = [];
  PLAN.forEach((row, j) =>
    row.forEach((cell, i) => {
      const at = { x: i * PITCH, y: j * PITCH };
      const key = `${j}-${i}`;
      blocks.push(
        cell === "p" ? (
          <Park key={key} {...at} />
        ) : (
          <Building key={key} {...at} height={cell} paint={PAINTED[key]} />
        ),
      );
    }),
  );

  const edge = -ROAD;
  const depth = -0.34;

  return (
    <svg
      className={styles.city}
      viewBox="-560 -190 1130 850"
      role="img"
      aria-label="An illustrated city with a route running through its streets to a map pin that holds Gabriel's photo."
    >
      <defs>
        <clipPath id="pin-photo">
          <circle cx="0" cy="-112" r="50" />
        </clipPath>
      </defs>

      <polygon
        className={styles.shallows}
        points={polygon(
          iso(edge - 0.5, edge - 0.5, depth),
          iso(SIZE + 0.5, edge - 0.5, depth),
          iso(SIZE + 0.5, SIZE + 0.5, depth),
          iso(edge - 0.5, SIZE + 0.5, depth),
        )}
      />
      <polygon
        className={styles.shore}
        points={polygon(
          iso(edge, SIZE),
          iso(SIZE, SIZE),
          iso(SIZE, edge),
          iso(SIZE, edge, depth),
          iso(SIZE, SIZE, depth),
          iso(edge, SIZE, depth),
        )}
      />
      <polygon
        className={styles.land}
        points={polygon(iso(edge, edge), iso(SIZE, edge), iso(SIZE, SIZE), iso(edge, SIZE))}
      />

      <g className={styles.route}>
        <path className={styles.routeCase} d={ROUTE_PATH} pathLength={1} />
        <path className={styles.routeLine} d={ROUTE_PATH} pathLength={1} />
      </g>

      <g className={styles.puck} style={{ "--path": `path("${ROUTE_PATH}")` } as CSSProperties}>
        <ellipse rx="17" ry="10" className={styles.puckRing} />
        <ellipse rx="10.5" ry="6" className={styles.puckDot} />
      </g>

      {blocks}

      <g transform={`translate(${PIN_X.toFixed(1)} ${PIN_Y.toFixed(1)})`}>
        <ellipse rx="26" ry="11" className={styles.pinShadow} />
        <g className={styles.pin}>
          <path
            className={styles.pinBody}
            d="M0 0C-9 -26 -62 -58 -62 -112A62 62 0 1 1 62 -112C62 -58 9 -26 0 0Z"
          />
          <circle cx="0" cy="-112" r="53" fill="#fff" />
          <image
            href="/images/photo.jpg"
            x="-50"
            y="-162"
            width="100"
            height="100"
            clipPath="url(#pin-photo)"
            preserveAspectRatio="xMidYMid slice"
          />
        </g>
      </g>
    </svg>
  );
}

interface BlockProps {
  x: number;
  y: number;
}

function Building({
  x,
  y,
  height,
  paint,
}: BlockProps & { height: number; paint?: "red" | "blue" }) {
  // Tall buildings step back from the pavement, low ones fill their block.
  const inset = height > 1.6 ? 0.1 : 0.03;
  const x0 = x + inset;
  const y0 = y + inset;
  const x1 = x + 1 - inset;
  const y1 = y + 1 - inset;
  const floors = Math.floor(height / 0.3);

  return (
    <g className={paint ? styles[paint] : undefined}>
      <polygon
        className={styles.shadow}
        points={polygon(
          iso(x1, y0),
          iso(x1 + Math.min(height, 0.8) * 0.4, y0 + 0.14),
          iso(x1 + Math.min(height, 0.8) * 0.4, y1),
          iso(x1, y1),
        )}
      />
      <polygon
        className={styles.wallLit}
        points={polygon(iso(x0, y1), iso(x1, y1), iso(x1, y1, height), iso(x0, y1, height))}
      />
      <polygon
        className={styles.wallDark}
        points={polygon(iso(x1, y1), iso(x1, y0), iso(x1, y0, height), iso(x1, y1, height))}
      />
      {height > 0.45 &&
        Array.from({ length: floors }, (_, floor) => {
          const low = 0.1 + floor * 0.3;
          const high = low + 0.12;
          if (high > height - 0.06) return null;
          return (
            <g key={floor}>
              {[0.12, 0.42, 0.72].map((at) => (
                <g key={at}>
                  <polygon
                    className={styles.glassLit}
                    points={polygon(
                      iso(x0 + at, y1, low),
                      iso(x0 + at + 0.16, y1, low),
                      iso(x0 + at + 0.16, y1, high),
                      iso(x0 + at, y1, high),
                    )}
                  />
                  <polygon
                    className={styles.glassDark}
                    points={polygon(
                      iso(x1, y0 + at, low),
                      iso(x1, y0 + at + 0.16, low),
                      iso(x1, y0 + at + 0.16, high),
                      iso(x1, y0 + at, high),
                    )}
                  />
                </g>
              ))}
            </g>
          );
        })}
      <polygon
        className={styles.roof}
        points={polygon(
          iso(x0, y0, height),
          iso(x1, y0, height),
          iso(x1, y1, height),
          iso(x0, y1, height),
        )}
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

function Park({ x, y }: BlockProps) {
  return (
    <g>
      <polygon
        className={styles.parkEdge}
        points={polygon(
          iso(x, y + 1, 0.06),
          iso(x + 1, y + 1, 0.06),
          iso(x + 1, y, 0.06),
          iso(x + 1, y),
          iso(x + 1, y + 1),
          iso(x, y + 1),
        )}
      />
      <polygon
        className={styles.park}
        points={polygon(
          iso(x, y, 0.06),
          iso(x + 1, y, 0.06),
          iso(x + 1, y + 1, 0.06),
          iso(x, y + 1, 0.06),
        )}
      />
      {TREES.map(([tx, ty]) => {
        const [cx, cy] = iso(x + tx, y + ty, 0.06);
        return (
          <g key={`${tx}${ty}`} transform={`translate(${cx.toFixed(1)} ${cy.toFixed(1)})`}>
            <ellipse cx="4" rx="10" ry="4.5" className={styles.shadow} />
            <circle cy="-12" r="10" className={styles.tree} />
            <circle cx="-3" cy="-15" r="6" className={styles.treeLit} />
          </g>
        );
      })}
    </g>
  );
}
