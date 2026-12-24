import type { Destination } from "@/data/destinations";
import { projection } from "@/lib/iso";
import { roundedPath } from "@/lib/polyline";

/** Distance between the same corner of two neighbouring blocks. */
export const PITCH = 1.42;
const ROAD = PITCH - 1;
export const SCALE = 62;
export const iso = projection(SCALE);

/** The middle of the street before a block, counted in blocks. */
export const road = (index: number) => index * PITCH - ROAD / 2;

/** The part of the city that gets drawn. The screen shows a window on it. */
export const VIEW = { x: -800, y: -150, width: 1800, height: 1200 };

/** What stands on each landmark's block, and how tall it is. */
export const LANDMARKS: Record<Destination, { cell: readonly [number, number]; top: number }> = {
  ride: { cell: [4, 4], top: 2.75 },
  shipped: { cell: [7, 6], top: 1.2 },
  dispatch: { cell: [7, 3], top: 3 },
  career: { cell: [5, 2], top: 2.5 },
  play: { cell: [5, 7], top: 1.1 },
  contact: { cell: [9, 5], top: 0 },
};

/** Your car waits here, on the avenue in front of the landmarks. */
const START = [road(3), road(6)] as const;
export const START_POINT = iso(...START);

/** From the car to a landmark: along the avenue, up or down a street, and to the door. */
export const ROUTES = Object.fromEntries(
  Object.entries(LANDMARKS).map(([id, { cell }]) => {
    const [column, row] = cell;
    const corners = [
      START,
      [road(column), START[1]],
      [road(column), road(row + 1)],
      [column * PITCH + 0.5, road(row + 1)],
    ] as const;
    const path = corners.filter(
      ([x, y], i) => !i || x !== corners[i - 1][0] || y !== corners[i - 1][1],
    );
    return [
      id,
      roundedPath(
        path.map(([x, y]) => iso(x, y)),
        16,
      ),
    ];
  }),
) as Record<Destination, string>;

// The coast: the last row of blocks in each column, from the left.
const FIRST_COLUMN = -7;
const COAST = [
  -4, -4, -2, -2, 0, 1, 1, 3, 4, 6, 8, 8, 8, 10, 12, 12, 13, 15, 15, 17, 18, 19, 21, 22, 23,
];
export const columns = COAST.map((_, i) => FIRST_COLUMN + i);
export const lastRow = (column: number) => COAST[column - FIRST_COLUMN];

/** Always the same number from 0 to 1 for the same block, on any machine. */
function noise(column: number, row: number, salt: number): number {
  let hash = Math.imul(column + 101, 73856093) ^ Math.imul(row + 211, 19349663) ^ (salt * 83492791);
  hash = Math.imul(hash ^ (hash >>> 13), 1274126177);
  return ((hash ^ (hash >>> 16)) >>> 0) / 4294967296;
}

/** Every building has one of these heights, so each is drawn once and reused. */
export const HEIGHTS = [0.5, 0.8, 1.1, 1.5, 2, 2.6, 3.2];

export interface Block {
  column: number;
  row: number;
  kind: "building" | "park" | "plaza" | Destination;
  /** Index into HEIGHTS, for buildings. */
  height: number;
  paint?: "red" | "blue";
}

/**
 * Parks and squares in front of the streets that the routes follow, so nothing
 * hides them. Each is the first and last column and row: [x0, y0, x1, y1].
 */
const OPEN = [
  [2, 6, 9, 6],
  [5, 3, 5, 5],
  [7, 4, 7, 5],
  [4, 5, 4, 5],
] as const;

const landmarks = Object.entries(LANDMARKS) as [Destination, (typeof LANDMARKS)[Destination]][];

function build(column: number, row: number): Block {
  const block = { column, row, height: 0 };
  const landmark = landmarks.find(([, { cell }]) => cell[0] === column && cell[1] === row);
  if (landmark) return { ...block, kind: landmark[0] };

  // Nothing tall in front of a landmark.
  const ahead = Math.min(
    ...landmarks.map(([, { cell }]) => {
      const [dx, dy] = [column - cell[0], row - cell[1]];
      return dx < 0 || dy < 0 ? Infinity : Math.max(dx, dy);
    }),
  );
  const luck = noise(column, row, 1);
  const open = OPEN.some(
    ([x0, y0, x1, y1]) => column >= x0 && column <= x1 && row >= y0 && row <= y1,
  );
  if (ahead <= 1 || open) return { ...block, kind: luck < 0.6 ? "park" : "plaza" };
  if (luck < 0.12) return { ...block, kind: "park" };

  const low = ahead === 2 || row === lastRow(column);
  const limit = low ? 1 : ahead === 3 || column + row > 15 ? 2 : 6;
  // Taller towards the back, so the skyline climbs away from the water.
  const far = Math.min(1, Math.max(0, (column - row + 4) / 12 + (10 - column - row) / 40));
  const height = Math.min(limit, Math.round(noise(column, row, 2) * (2.6 + far * 4)));
  const tint = noise(column, row, 3);
  const paint = tint < 0.07 ? "red" : tint < 0.14 ? "blue" : undefined;
  return { ...block, kind: "building", height, paint };
}

/** Every block in view, back to front. */
export const blocks: Block[] = columns
  .flatMap((column) => {
    const rows = lastRow(column) - -12 + 1;
    return Array.from({ length: rows }, (_, i) => [column, i - 12] as const);
  })
  .filter(([column, row]) => {
    const [x, y] = iso(column * PITCH + 0.5, row * PITCH + 0.5);
    return x > VIEW.x - 60 && x < VIEW.x + VIEW.width + 60 && y > VIEW.y - 40 && y < 1240;
  })
  .map(([column, row]) => build(column, row))
  .sort((a, b) => a.column + a.row - (b.column + b.row) || a.column - b.column);

/** Position in the drawing as percentages, for the labels laid over it. */
export function pinAt(id: Destination): { left: string; top: string } {
  const { cell, top } = LANDMARKS[id];
  const [x, y] = iso(cell[0] * PITCH + 0.5, cell[1] * PITCH + 0.5, top);
  return {
    left: `${(((x - VIEW.x) / VIEW.width) * 100).toFixed(2)}%`,
    top: `${(((y - VIEW.y) / VIEW.height) * 100).toFixed(2)}%`,
  };
}
