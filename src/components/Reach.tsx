"use client";

import { languages } from "@/data/reach";
import { useCopy } from "@/i18n";
import styles from "./Reach.module.scss";

export default function Reach() {
  const { reach: words } = useCopy();
  return (
    <section className={`band ${styles.reach}`} aria-labelledby="reach-title">
      <div className={`wrap ${styles.grid}`}>
        <div>
          <h2 id="reach-title">
            <span className={styles.figure}>100+</span> {words.title}
          </h2>
          <p className={styles.text}>{words.text}</p>
        </div>
        <div>
          <ul className={styles.languages}>
            {languages.map(({ name, code, live }) => (
              <li key={code} data-live={live}>
                <bdi lang={code}>{name}</bdi>
                <span className="srOnly">{`, ${words.languages[code]}. ${live ? words.live : words.soon}.`}</span>
              </li>
            ))}
          </ul>
          <p className={styles.key} aria-hidden="true">
            <span data-live="true">{words.live}</span>
            <span data-live="false">{words.soon}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
