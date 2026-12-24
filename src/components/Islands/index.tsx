"use client";

import type { ComponentType } from "react";
import Words from "@/components/Words";
import { useCopy } from "@/i18n";
import { pop } from "@/lib/pop";
import styles from "./Islands.module.scss";
import { Arcade, DogPark, Glade, Gym, HotSpring, House } from "./scenes";

const islands = [
  { id: "zelda", Scene: Glade },
  { id: "gym", Scene: Gym },
  { id: "games", Scene: Arcade },
  { id: "dogs", Scene: DogPark },
  { id: "capybaras", Scene: HotSpring },
  { id: "girlfriend", Scene: House },
] as const satisfies { id: string; Scene: ComponentType }[];

export default function Islands() {
  const { islands: words } = useCopy();
  return (
    <section className={`band ${styles.sea}`} aria-labelledby="map-title">
      <div className="wrap">
        <h2 id="map-title" ref={pop} data-words>
          <Words text={words.title} />
        </h2>
        <ul className={styles.map}>
          {islands.map(({ id, Scene }) => (
            <li key={id} ref={pop}>
              <div role="img" aria-label={words[id].art}>
                <Scene />
              </div>
              <h3>{words[id].name}</h3>
              {words[id].note && <p>{words[id].note}</p>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
