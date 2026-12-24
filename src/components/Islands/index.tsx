import type { ReactNode } from "react";
import styles from "./Islands.module.scss";
import { Arcade, DogPark, Glade, Gym, HotSpring, House } from "./scenes";

const islands: { name: string; note?: string; art: ReactNode }[] = [
  { name: "Zelda", note: "My favorite from Nintendo", art: <Glade /> },
  { name: "The gym", art: <Gym /> },
  { name: "Games", art: <Arcade /> },
  { name: "Dogs", art: <DogPark /> },
  { name: "Capybaras", art: <HotSpring /> },
  { name: "My girlfriend", note: "Next stop: building a family together", art: <House /> },
];

export default function Islands() {
  return (
    <section className={`band ${styles.sea}`} aria-labelledby="map-title">
      <div className="wrap">
        <h2 id="map-title">Also on my map</h2>
        <ul className={styles.map}>
          {islands.map(({ name, note, art }) => (
            <li key={name}>
              {art}
              <h3>{name}</h3>
              {note && <p>{note}</p>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
