import type { Point } from "./polyline";

/** Projects x (down right), y (down left) and z (up) onto the page, `scale` units to a block. */
export const projection =
  (scale: number) =>
  (x: number, y: number, z = 0): Point => [
    (x - y) * 0.866 * scale,
    (x + y) * 0.5 * scale - z * scale,
  ];

/** The `points` attribute of an SVG polygon. */
export const polygon = (...points: Point[]) =>
  points.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
