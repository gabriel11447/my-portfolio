"use client";

import { useState } from "react";
import { shipped, surfaces, type Shipped as Item, type Surface } from "@/data/shipped";
import { useCopy } from "@/i18n";
import Picture from "./art";
import styles from "./Shipped.module.scss";

const filters = ["everything", ...surfaces] as const;

export default function Shipped() {
  const { shipped: words } = useCopy();
  const [filter, setFilter] = useState<Surface | "everything">("everything");
  const items = shipped.filter((item) => filter === "everything" || item.surfaces.includes(filter));
  const hot = items.filter((item) => item.art);
  const rest = items.filter((item) => !item.art);

  return (
    <section id="shipped" className={`band ${styles.shipped}`} aria-labelledby="shipped-title">
      <div className="wrap">
        <div className={styles.top}>
          <h2 id="shipped-title">{words.title}</h2>
          <div className={styles.filters} role="group" aria-label={words.filter}>
            {filters.map((name) => (
              <button
                key={name}
                type="button"
                aria-pressed={filter === name}
                onClick={() => setFilter(name)}
              >
                {name === "everything" ? words.everything : words.surfaces[name]}
              </button>
            ))}
          </div>
          <span className="srOnly" role="status">
            {filter !== "everything" && words.count(items.length)}
          </span>
        </div>

        {hot.length > 0 && (
          <ul className={styles.hot} data-count={hot.length}>
            {hot.map((item) => (
              <li key={item.id}>
                {item.art && <Picture of={item.art} />}
                <h3>{words.items[item.id].title}</h3>
                <p>{words.items[item.id].body}</p>
                <Meta {...item} />
              </li>
            ))}
          </ul>
        )}

        <ul className={styles.rest}>
          {rest.map((item) => (
            <li key={item.id}>
              <h3>{words.items[item.id].title}</h3>
              <p>{words.items[item.id].body}</p>
              <Meta {...item} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Meta({ when, surfaces: on }: Item) {
  const { months, shipped: words } = useCopy();
  const [year, month] = when.split("-").map(Number);
  return (
    <p className={styles.meta}>
      <strong>
        {months[month - 1]} {year}
      </strong>{" "}
      {on.map((surface) => words.surfaces[surface]).join(", ")}
    </p>
  );
}
