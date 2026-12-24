"use client";

import Words from "@/components/Words";
import { languages } from "@/data/reach";
import { useCopy } from "@/i18n";
import { pop } from "@/lib/pop";
import styles from "./Reach.module.scss";

export default function Reach() {
  const { reach: words } = useCopy();
  return (
    <section className={`band ${styles.reach}`} aria-labelledby="reach-title">
      <div className={`wrap ${styles.grid}`}>
        <div>
          <h2 id="reach-title" ref={pop} data-words>
            <span className={styles.figure}>
              <Words text="100+" />
            </span>{" "}
            <Words text={words.title} after={1} />
          </h2>
          <p className={styles.text} ref={pop}>
            {words.text}
          </p>
        </div>
        <div>
          <ul className={styles.languages}>
            {languages.map(({ name, code, live }) => (
              <li key={code} data-live={live} ref={pop}>
                <bdi lang={code}>{name}</bdi>
                <span className="srOnly">{`, ${words.languages[code]}. ${live ? words.live : words.soon}.`}</span>
              </li>
            ))}
          </ul>
          <p className={styles.key} ref={pop} aria-hidden="true">
            <span data-live="true">{words.live}</span>
            <span data-live="false">{words.soon}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
