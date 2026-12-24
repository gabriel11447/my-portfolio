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

        <ol className={styles.route}>
          {careerStops.map(({ when, title, body, figure, unit }) => (
            <li key={title}>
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
