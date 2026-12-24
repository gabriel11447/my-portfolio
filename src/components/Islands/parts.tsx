import type { ReactNode } from "react";
import { polygon, projection } from "@/lib/iso";
import styles from "./Islands.module.scss";

/** Every island is a square of this many blocks. */
export const SIZE = 4;
export const iso = projection(46);

export type Tone = "plain" | "red" | "blue" | "navy" | "stone" | "wood" | "gold";

interface BoxProps {
  at: readonly [x: number, y: number, z?: number];
  /** Along x, along y, and up. */
  size: readonly [number, number, number];
  tone?: Tone;
}

/** A box, lit from the left like the buildings in the hero. */
export function Box({ at: [x, y, z = 0], size: [w, d, h], tone = "plain" }: BoxProps) {
  const [x1, y1, z1] = [x + w, y + d, z + h];
  return (
    <g className={styles[tone]}>
      <polygon
        className={styles.lit}
        points={polygon(iso(x, y1, z), iso(x1, y1, z), iso(x1, y1, z1), iso(x, y1, z1))}
      />
      <polygon
        className={styles.dark}
        points={polygon(iso(x1, y1, z), iso(x1, y, z), iso(x1, y, z1), iso(x1, y1, z1))}
      />
      <polygon
        className={styles.top}
        points={polygon(iso(x, y, z1), iso(x1, y, z1), iso(x1, y1, z1), iso(x, y1, z1))}
      />
    </g>
  );
}

/** A flat shape on the ground, or at height `z`. */
export function Flat({
  points,
  z = 0,
  className,
}: {
  points: readonly (readonly [number, number])[];
  z?: number;
  className?: string;
}) {
  return (
    <polygon className={className} points={polygon(...points.map(([x, y]) => iso(x, y, z)))} />
  );
}

/** Puts a flat drawing upright on the island, with its own origin at its feet. */
export function Stand({
  at: [x, y, z = 0],
  scale = 1,
  children,
}: {
  at: readonly [number, number, number?];
  scale?: number;
  children: ReactNode;
}) {
  const [px, py] = iso(x, y, z);
  return (
    <g transform={`translate(${px.toFixed(1)} ${py.toFixed(1)}) scale(${scale})`}>{children}</g>
  );
}

export function Tree({ at, scale = 1 }: { at: readonly [number, number]; scale?: number }) {
  return (
    <Stand at={at} scale={scale}>
      <ellipse cx="6" rx="19" ry="8" className={styles.shade} />
      <path d="M-3 0V-18H3V0Z" className={styles.trunk} />
      <circle cy="-32" r="20" className={styles.tree} />
      <circle cx="-6" cy="-39" r="12" className={styles.treeLit} />
    </Stand>
  );
}

const corners = [
  [0, 0],
  [SIZE, 0],
  [SIZE, SIZE],
  [0, SIZE],
] as const;

export function Island({ ground, children }: { ground: "grass" | "paved"; children: ReactNode }) {
  const depth = -0.36;
  return (
    <svg className={styles.island} viewBox="-200 -120 400 340" aria-hidden="true">
      <Flat
        className={styles.shallows}
        z={depth}
        points={[
          [-0.4, -0.4],
          [SIZE + 0.4, -0.4],
          [SIZE + 0.4, SIZE + 0.4],
          [-0.4, SIZE + 0.4],
        ]}
      />
      <polygon
        className={styles.shore}
        points={polygon(
          iso(0, SIZE),
          iso(SIZE, SIZE),
          iso(SIZE, 0),
          iso(SIZE, 0, depth),
          iso(SIZE, SIZE, depth),
          iso(0, SIZE, depth),
        )}
      />
      <Flat className={styles[ground]} points={corners} />
      {children}
    </svg>
  );
}
