"use client";

import { useState } from "react";
import { shipped, surfaces, type Surface } from "@/data/shipped";
import Picture from "./art";
import styles from "./Shipped.module.scss";

const filters = ["Everything", ...surfaces] as const;

export default function Shipped() {
  const [filter, setFilter] = useState<Surface | "Everything">("Everything");
  const items = shipped.filter((item) => filter === "Everything" || item.surfaces.includes(filter));
  const hot = items.filter((item) => item.art);
  const rest = items.filter((item) => !item.art);

  return (
    <section id="shipped" className="band" aria-labelledby="shipped-title">
      <div className="wrap">
        <div className={styles.top}>
          <h2 id="shipped-title">Just shipped</h2>
          <div className={styles.filters} role="group" aria-label="Show work on">
            {filters.map((name) => (
              <button
                key={name}
                type="button"
                aria-pressed={filter === name}
                onClick={() => setFilter(name)}
              >
                {name}
              </button>
            ))}
          </div>
        </div>

        {hot.length > 0 && (
          <ul className={styles.hot} data-count={hot.length}>
            {hot.map((item) => (
              <li key={item.title}>
                {item.art && <Picture of={item.art} />}
                <h3>{item.title}</h3>
                <p>{item.body}</p>
                <Meta when={item.when} on={item.surfaces} />
              </li>
            ))}
          </ul>
        )}

        <ul className={styles.rest}>
          {rest.map((item) => (
            <li key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
              <Meta when={item.when} on={item.surfaces} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Meta({ when, on }: { when: string; on: Surface[] }) {
  return (
    <p className={styles.meta}>
      <strong>{when}</strong> {on.join(", ")}
    </p>
  );
}
