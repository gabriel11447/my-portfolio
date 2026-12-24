import Image from "next/image";
import { projects } from "@/data/projects";
import styles from "./Projects.module.scss";

export default function Projects() {
  return (
    <section id="projects" className={`band ${styles.projects}`} aria-labelledby="projects-title">
      <div className="wrap">
        <h2 id="projects-title">Side projects</h2>
        <p className="lede">Built in React, React Native and Flutter between 2020 and 2021.</p>

        <ul className={styles.list}>
          {projects.map(({ name, body, stack, image, tone, links }) => (
            <li key={name}>
              <div className={styles.cover} data-tone={tone}>
                <Image src={image} alt="" sizes="(max-width: 640px) 90vw, 280px" />
              </div>
              <h3>{name}</h3>
              <p>{body}</p>
              <p className={styles.stack}>{stack}</p>
              <p className={styles.links}>
                {links.map(({ label, href }) => (
                  <a key={href} href={href} target="_blank" rel="noreferrer">
                    {label}
                    <span className="srOnly">{` for ${name}`}</span>
                  </a>
                ))}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
