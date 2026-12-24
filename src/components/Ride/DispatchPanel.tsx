import { steps } from "@/data/ride";
import styles from "./DispatchPanel.module.scss";
import Streets from "./Streets";
import type { Car } from "./useCar";

/** Other cars on the map, parked for the length of the demo. */
const OTHERS = [
  [360, 184],
  [120, 118],
  [246, 360],
  [420, 300],
];

export default function DispatchPanel({ index, car }: { index: number; car: Car }) {
  const [x, y] = car.position;

  return (
    <div className={styles.window}>
      <div className={styles.bar}>
        <strong>Trip #1047</strong>
        <span className={styles.badge} data-done={index === steps.length - 1}>
          {index === 0 ? "Dispatching" : index === steps.length - 1 ? "Complete" : "Active"}
        </span>
      </div>
      <svg className={styles.map} viewBox="-20 28 520 372" aria-hidden="true">
        <Streets leg={steps[index].leg} />
        {OTHERS.map(([cx, cy]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="9" className={styles.other} />
        ))}
        <g
          transform={`translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${car.heading.toFixed(2)})`}
        >
          <circle r="20" fill="#fff" />
          <path d="M0 -14L11 10L0 5L-11 10Z" fill="#e51c44" />
        </g>
      </svg>
      <ol className={styles.log}>
        {steps.map((step, i) => (
          <li key={step.log} data-state={i === index ? "now" : i < index ? "past" : "next"}>
            <time>{i <= index ? step.clock : ""}</time>
            <span>{step.log}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
