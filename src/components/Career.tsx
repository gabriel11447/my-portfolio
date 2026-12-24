"use client";

import type { CSSProperties } from "react";
import Words from "@/components/Words";
import { careerStops } from "@/data/career";
import { useCopy } from "@/i18n";
import { pop } from "@/lib/pop";
import styles from "./Career.module.scss";

export default function Career() {
  const { career: words, tag } = useCopy();
  return (
    <section id="career" className="band" aria-labelledby="career-title">
      <div className="wrap">
        <h2 id="career-title" ref={pop} data-words>
          <Words text={words.title} />
        </h2>
        <p className="lede" ref={pop}>
          {words.intro}
        </p>

        <div className={styles.route}>
          <div
            className={styles.lane}
            style={{ gridArea: `1 / 1 / ${careerStops.length}` }}
            aria-hidden="true"
          >
            <svg className={styles.car} viewBox="-17 -17 34 34">
              <circle r="17" fill="#fff" />
              <circle r="14" fill="#e51c44" />
              <path d="M0 8L-6.500 -6L0 -2.500L6.500 -6Z" fill="#fff" />
            </svg>
          </div>
          <ol>
            {careerStops.map(({ id, count, unit }, i) => {
              const { when, title, body } = words.stops[id];
              return (
                <li key={id} style={{ "--row": i + 1 } as CSSProperties}>
                  <p className={styles.when} ref={pop}>
                    {when}
                  </p>
                  <div className={styles.what} ref={pop}>
                    <h3>{title}</h3>
                    <p>{body}</p>
                  </div>
                  {count && unit && (
                    <p className={styles.count} ref={pop}>
                      <strong>{count.toLocaleString(tag)}</strong> {words[unit]}
                    </p>
                  )}
                </li>
              );
            })}
          </ol>
        </div>

        <div className={styles.toolbox}>
          <h3 ref={pop}>{words.toolbox}</h3>
          <dl>
            {words.tools.map(({ area, tools }) => (
              <div key={area} ref={pop}>
                <dt>{area}</dt>
                <dd>{tools}</dd>
              </div>
            ))}
          </dl>
        </div>

        <p className={styles.asOf} ref={pop}>
          {words.asOf}
        </p>
      </div>
    </section>
  );
}
