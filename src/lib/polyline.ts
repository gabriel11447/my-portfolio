export type Point = readonly [number, number];

/** SVG path through the points, with each corner rounded off. */
export function roundedPath(points: readonly Point[], radius: number): string {
  const [start, ...rest] = points;
  let d = `M${fmt(start)}`;
  rest.forEach((point, i) => {
    const next = rest[i + 1];
    if (!next) {
      d += `L${fmt(point)}`;
      return;
    }
    const before = i === 0 ? start : rest[i - 1];
    d += `L${fmt(towards(point, before, radius))}Q${fmt(point)} ${fmt(towards(point, next, radius))}`;
  });
  return d;
}

export function polylineLength(points: readonly Point[]): number {
  return points.slice(1).reduce((sum, point, i) => sum + distance(points[i], point), 0);
}

/** The point `length` units along the line, clamped to its ends. */
export function pointAt(points: readonly Point[], length: number): Point {
  let left = Math.max(0, length);
  for (let i = 1; i < points.length; i++) {
    const segment = distance(points[i - 1], points[i]);
    if (left <= segment) return towards(points[i - 1], points[i], left);
    left -= segment;
  }
  return points[points.length - 1];
}

/** Direction of travel in degrees, 0 pointing up. Eases through corners. */
export function headingAt(points: readonly Point[], length: number, ease = 14): number {
  const total = polylineLength(points);
  const at = Math.min(Math.max(length, 0.5), total - 0.5);
  const [ax, ay] = pointAt(points, at - ease);
  const [bx, by] = pointAt(points, at + ease);
  return (Math.atan2(by - ay, bx - ax) * 180) / Math.PI + 90;
}

/** The next corner ahead and how far off it is, or null on the last stretch. */
export function nextTurn(
  points: readonly Point[],
  length: number,
): { side: "left" | "right"; distance: number } | null {
  let walked = 0;
  for (let i = 1; i < points.length - 1; i++) {
    walked += distance(points[i - 1], points[i]);
    if (walked <= length) continue;
    const [ax, ay] = points[i - 1];
    const [bx, by] = points[i];
    const [cx, cy] = points[i + 1];
    const cross = (bx - ax) * (cy - by) - (by - ay) * (cx - bx);
    // y grows downwards on screen, so a positive cross product is a right turn.
    return { side: cross > 0 ? "right" : "left", distance: walked - length };
  }
  return null;
}

function towards(from: Point, to: Point, length: number): Point {
  const total = distance(from, to) || 1;
  const t = Math.min(length / total, 1);
  return [from[0] + (to[0] - from[0]) * t, from[1] + (to[1] - from[1]) * t];
}

function distance(a: Point, b: Point): number {
  return Math.hypot(b[0] - a[0], b[1] - a[1]);
}

/** Fixed precision, so the server and the browser render the same markup. */
function fmt([x, y]: Point): string {
  return `${x.toFixed(1)} ${y.toFixed(1)}`;
}
