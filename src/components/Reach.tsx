import { languages } from "@/data/reach";
import styles from "./Reach.module.scss";

export default function Reach() {
  return (
    <section className={`band ${styles.reach}`} aria-labelledby="reach-title">
      <div className={`wrap ${styles.grid}`}>
        <div>
          <h2 id="reach-title">
            <span className={styles.figure}>100+</span> trips a day, and climbing
          </h2>
          <p className={styles.text}>
            We ramped up a lot in 2026. Next, we want to take the app around the world, so I am
            getting it ready to speak more languages.
          </p>
        </div>
        <div>
          <ul className={styles.languages}>
            {languages.map(({ name, code, english, live }) => (
              <li key={code} data-live={live}>
                <bdi lang={code}>{name}</bdi>
                <span className="srOnly">{`, ${english}, ${live ? "live" : "in progress"}`}</span>
              </li>
            ))}
          </ul>
          <p className={styles.key} aria-hidden="true">
            <span data-live="true">Live in the rider app</span>
            <span data-live="false">Translation in progress</span>
          </p>
        </div>
      </div>
    </section>
  );
}
