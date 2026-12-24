import { steps } from "@/data/ride";
import { useCopy } from "@/i18n";
import Streets from "./Streets";
import styles from "./DriverPhone.module.scss";
import Swipe from "./Swipe";
import type { Car } from "./useCar";

interface Props {
  index: number;
  car: Car;
  onAdvance: () => void;
}

export default function DriverPhone({ index, car, onAdvance }: Props) {
  const { ride: words } = useCopy();
  const step = steps[index];
  const { title, detail, action } = words.steps[index].driver;
  const { turn } = car;
  const guidance = turn
    ? words.turn(turn.side, turn.feet)
    : words.ahead[step.leg === "dropoff" ? "dropoff" : "pickup"];
  const [x, y] = car.position;

  return (
    <div className={styles.phone}>
      <div className={styles.screen}>
        {/* Heading-up camera: the map turns under the car, like navigation does. */}
        <svg
          className={styles.map}
          viewBox="0 0 280 560"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <g
            transform={`translate(140 330) scale(1.35) rotate(${(-car.heading).toFixed(2)}) translate(${(-x).toFixed(2)} ${(-y).toFixed(2)})`}
          >
            <Streets leg={step.leg} />
          </g>
          <circle cx="140" cy="330" r="21" fill="#fff" />
          <path d="M140 315L152 341L140 335L128 341Z" fill="#e51c44" />
        </svg>

        <div className={styles.banner} data-kind={index === 0 ? "offer" : "guide"}>
          <p className={styles.title}>{title}</p>
          <p>{step.moving ? guidance : detail}</p>
        </div>

        <div className={styles.sheet}>
          <p className={styles.eta}>
            {step.moving || index === 0 ? (
              <>
                <strong>{car.minutes} min</strong>
                <span>
                  {index === 0
                    ? words.toPickup
                    : step.leg === "pickup"
                      ? words.toRider
                      : words.toDropoff}
                </span>
              </>
            ) : (
              <>
                <strong>{index === 2 ? "Sam" : words.niceDriving}</strong>
                {index === 2 && <span>{words.oneRider}</span>}
              </>
            )}
          </p>
          <Swipe label={action} onDone={onAdvance} />
        </div>
      </div>
    </div>
  );
}
