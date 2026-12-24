import { memo } from "react";
import { BRIDGES } from "@/lib/pool";
import styles from "./Dispatch.module.scss";

// The board is 800 by 600 with a street every 100. The city runs on past its edges.
const across = Array.from({ length: 34 }, (_, i) => (i - 13) * 100 + 50);
const down = Array.from({ length: 28 }, (_, i) => (i - 11) * 100 + 50);

/** Blocks with a park on them, by the corner at their top left. */
const PARKS = [
  [1, 3],
  [2, 0],
  [6, 2],
  [5, 4],
  [3, 5],
  [-2, 1],
  [-5, 4],
  [9, 1],
  [8, 5],
  [-3, -2],
  [7, -1],
] as const;

const RIVER =
  "M500 -1100V-500C470 -380 530 -260 500 -120S480 60 500 190S522 330 500 440S478 600 500 720S530 900 500 1100V1700";

const CityMap = memo(function CityMap() {
  return (
    <>
      <path
        className={styles.streets}
        d={
          across.map((x) => `M${x} -1100V1700`).join("") +
          down.map((y) => `M-1300 ${y}H2100`).join("")
        }
      />
      {PARKS.map(([column, row]) => (
        <g key={`${column},${row}`} transform={`translate(${column * 100 + 60} ${row * 100 + 60})`}>
          <rect width="80" height="80" rx="12" className={styles.park} />
          <circle cx="26" cy="30" r="12" className={styles.tree} />
          <circle cx="54" cy="24" r="9" className={styles.tree} />
          <circle cx="48" cy="56" r="13" className={styles.tree} />
        </g>
      ))}
      <path d={RIVER} className={styles.bank} />
      <path d={RIVER} className={styles.river} />
      {BRIDGES.map((row) => (
        <g key={row} transform={`translate(500 ${row * 100 + 50})`}>
          <path d="M-46 -13H46M-46 13H46" className={styles.rail} />
          <path d="M-52 0H52" className={styles.streets} />
        </g>
      ))}
    </>
  );
});

export default CityMap;
