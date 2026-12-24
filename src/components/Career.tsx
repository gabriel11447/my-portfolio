import type { CSSProperties } from "react";
import { careerStops, toolbox } from "@/data/career";
import styles from "./Career.module.scss";

export default function Career() {
  return (
    <section id="career" className="band" aria-labelledby="career-title">
      <div className="wrap">
        <h2 id="career-title">The route so far</h2>
        <p className="lede">
          I have been building with React Native since 2019. I joined Driver Systems in December
          2022, where I have made 3,464 commits and opened 311 pull requests, and I am the top
          contributor on all five apps I work on.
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
            {careerStops.map(({ when, title, body, figure, unit }, i) => (
              <li key={title} style={{ "--row": i + 1 } as CSSProperties}>
                <p className={styles.when}>{when}</p>
                <div className={styles.what}>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </div>
                {figure && (
                  <p className={styles.count}>
                    <strong>{figure}</strong> {unit}
                  </p>
                )}
              </li>
            ))}
          </ol>
        </div>

        <div className={styles.toolbox}>
          <h3>What I work with</h3>
          <dl>
            {toolbox.map(({ area, tools }) => (
              <div key={area}>
                <dt>{area}</dt>
                <dd>{tools}</dd>
              </div>
            ))}
          </dl>
        </div>

        <p className={styles.asOf}>Counts from GitHub, December 2026.</p>
      </div>
    </section>
  );
}
