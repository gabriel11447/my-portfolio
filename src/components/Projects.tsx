"use client";

import Image from "next/image";
import NewTab from "@/components/NewTab";
import Words from "@/components/Words";
import { projects } from "@/data/projects";
import { useCopy } from "@/i18n";
import { pop } from "@/lib/pop";
import styles from "./Projects.module.scss";

export default function Projects() {
  const { projects: words } = useCopy();
  return (
    <section id="projects" className={`band ${styles.projects}`} aria-labelledby="projects-title">
      <div className="wrap">
        <h2 id="projects-title" ref={pop} data-words>
          <Words text={words.title} />
        </h2>
        <p className="lede" ref={pop}>
          {words.intro}
        </p>

        <ul className={styles.list}>
          {projects.map(({ id, name, stack, image, tone, links }) => (
            <li key={id} ref={pop}>
              <div className={styles.cover} data-tone={tone}>
                <Image src={image} alt="" sizes="(max-width: 640px) 90vw, 280px" />
              </div>
              <h3>{name}</h3>
              <p>{words.items[id]}</p>
              <p className={styles.stack}>{stack}</p>
              <p className={styles.links}>
                {links.map(({ to, href }) => (
                  <a key={href} href={href} target="_blank" rel="noreferrer">
                    {words.links[to]}
                    <span className="srOnly">{` ${words.of(name)}`}</span>
                    <NewTab />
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
