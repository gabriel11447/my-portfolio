import { steps } from "@/data/ride";
import { useCopy } from "@/i18n";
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
  const { ride: words } = useCopy();
  const [x, y] = car.position;
  const last = steps.length - 1;

  return (
    <div className={styles.window}>
      <div className={styles.bar}>
        <strong>{words.trip}</strong>
        <span className={styles.badge} data-done={index === last}>
          {index === 0
            ? words.status.waiting
            : index === last
              ? words.status.done
              : words.status.active}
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
        {steps.map((step, i) => {
          const state = i === index ? "now" : i < index ? "past" : "next";
          return (
            <li key={step.clock} data-state={state} aria-current={i === index ? "step" : undefined}>
              <time>{i <= index ? step.clock : ""}</time>
              <span>
                {words.steps[i].log}
                <span className="srOnly">. {words.log[state]}.</span>
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
