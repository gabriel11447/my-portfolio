import type { ReactNode } from "react";
import { Flat, iso } from "@/components/Iso";
import { polygon } from "@/lib/iso";
import styles from "./Islands.module.scss";

/** Every island is a square of this many blocks. */
const SIZE = 4;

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
