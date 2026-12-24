import { TO_DROPOFF, TO_PICKUP, type Leg } from "@/data/ride";
import { roundedPath } from "@/lib/polyline";
import styles from "./map.module.scss";

const LINES = Array.from({ length: 19 }, (_, i) => -360 + i * 60);

const PICKUP_PATH = roundedPath(TO_PICKUP, 12);
const DROPOFF_PATH = roundedPath(TO_DROPOFF, 12);

/** The map both the driver's phone and the dispatch panel draw. */
export default function Streets({ leg }: { leg: Leg }) {
  const toDropoff = leg === "dropoff" || leg === "arrived";
  const [px, py] = TO_DROPOFF[0];
  const [dx, dy] = TO_DROPOFF[TO_DROPOFF.length - 1];

  return (
    <>
      <rect x="-420" y="-420" width="1260" height="1260" className={styles.ground} />
      <path
        className={styles.water}
        d="M-420 560C-120 500 60 640 300 560S640 420 840 470V840H-420Z"
      />
      <rect x="186" y="126" width="108" height="108" rx="4" className={styles.park} />
      <rect x="-114" y="306" width="168" height="48" rx="4" className={styles.park} />
      <rect x="426" y="-54" width="108" height="108" rx="4" className={styles.park} />
      {LINES.map((at, i) => (
        <g key={at} className={i % 4 === 1 ? styles.avenue : styles.street}>
          {!(at > 180 && at < 300) && <path d={`M${at} -420V510`} />}
          {!(at > 180 && at < 300) && <path d={`M-420 ${at > 500 ? 480 : at}H840`} />}
        </g>
      ))}
      <path className={styles.routeCase} d={`${PICKUP_PATH}${DROPOFF_PATH}`} />
      {toDropoff ? (
        <>
          <path className={styles.routeIdle} d={PICKUP_PATH} />
          <path className={styles.routeNow} d={DROPOFF_PATH} />
        </>
      ) : (
        <>
          <path className={styles.routeIdle} d={DROPOFF_PATH} />
          <path className={styles.routeNow} d={PICKUP_PATH} />
        </>
      )}
      <circle cx={px} cy={py} r="8" className={styles.pickup} />
      <rect x={dx - 7} y={dy - 7} width="14" height="14" rx="2" className={styles.dropoff} />
    </>
  );
}
