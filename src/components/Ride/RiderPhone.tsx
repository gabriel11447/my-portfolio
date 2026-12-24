import { steps } from "@/data/ride";
import { useCopy } from "@/i18n";
import styles from "./RiderPhone.module.scss";
import type { Car } from "./useCar";

export default function RiderPhone({ index, car }: { index: number; car: Car }) {
  const { ride: words } = useCopy();
  const step = steps[index];
  const { title, detail } = words.steps[index].rider;
  const short = step.moving ? `${car.minutes} min` : words.short[step.leg];

  return (
    <div className={styles.phone}>
      <p className={styles.whose}>{words.lockScreen}</p>
      <div className={styles.screen}>
        <div className={styles.island}>
          <CarIcon />
          <span>{short}</span>
        </div>

        <p className={styles.clock}>{step.clock}</p>

        <div className={styles.activity}>
          <div className={styles.head}>
            <div>
              <p className={styles.title}>{title}</p>
              <p className={styles.detail}>{detail}</p>
            </div>
            {step.moving && (
              <p className={styles.eta}>
                {car.minutes}
                <span>min</span>
              </p>
            )}
          </div>
          {step.leg === "arrived" ? (
            <p className={styles.stars} aria-hidden="true">
              {[0, 1, 2, 3, 4].map((star) => (
                <svg key={star} viewBox="0 0 24 24" width="26" height="26">
                  <path d="M12 2.8l2.8 6 6.4.8-4.7 4.4 1.2 6.4-5.7-3.2-5.7 3.2 1.2-6.4L2.8 9.6l6.4-.8z" />
                </svg>
              ))}
            </p>
          ) : (
            <div
              className={styles.track}
              data-searching={step.leg === "waiting"}
              style={{ "--at": step.leg === "waiting" ? 0 : car.progress } as React.CSSProperties}
            >
              <span className={styles.fill} />
              <span className={styles.car}>
                <CarIcon />
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function CarIcon() {
  return (
    <svg viewBox="0 0 32 18" width="28" height="16" aria-hidden="true">
      <path
        d="M2 12.5V9.4c0-1 .7-1.8 1.7-2L8 6.600l3.400-4C12 1.900 12.900 1.500 13.800 1.500h5.700c1 0 1.900.500 2.500 1.200l3 3.900 3.400.800c1 .200 1.600 1 1.600 2v3.100c0 .800-.700 1.500-1.500 1.500H3.500c-.800 0-1.500-.700-1.500-1.500z"
        fill="currentColor"
      />
      <circle
        cx="8.500"
        cy="14"
        r="3"
        fill="currentColor"
        stroke="var(--cut, #000)"
        strokeWidth="1.500"
      />
      <circle
        cx="23.500"
        cy="14"
        r="3"
        fill="currentColor"
        stroke="var(--cut, #000)"
        strokeWidth="1.500"
      />
    </svg>
  );
}
