"use client";

import { useState } from "react";
import NewTab from "@/components/NewTab";
import Words from "@/components/Words";
import { steps } from "@/data/ride";
import { useCopy } from "@/i18n";
import { pop } from "@/lib/pop";
import DispatchPanel from "./DispatchPanel";
import DriverPhone from "./DriverPhone";
import RiderPhone from "./RiderPhone";
import styles from "./styles.module.scss";
import { useCar } from "./useCar";

/**
 * One trip seen by three apps. The visitor is the driver: each swipe moves the
 * trip to its next step, and all three surfaces render from that one step.
 */
export default function Ride() {
  const [index, setIndex] = useState(0);
  // Nothing is announced until the visitor moves the trip.
  const [driven, setDriven] = useState(false);
  const { ride: words } = useCopy();
  const step = steps[index];
  const says = words.steps[index];
  const car = useCar(step);

  const { driver, rider, log } = says;
  const news = words.announce(index + 1, steps.length, driver.title, rider.title, log);

  return (
    <section id="ride" className={`band ${styles.ride}`} aria-labelledby="ride-title">
      <div className="wrap">
        <h2 id="ride-title" ref={pop} data-words>
          <Words text={words.title} />
        </h2>
        <p className={styles.lede} ref={pop}>
          {words.intro}
        </p>

        <p className="srOnly" aria-live="polite">
          {driven && news}
        </p>

        <div className={styles.stage}>
          <Surface
            className={styles.riderSlot}
            {...words.rider}
            built={says.built.rider}
            href="https://apps.apple.com/us/app/co-op-ride/id6751411536"
          >
            <RiderPhone index={index} car={car} />
          </Surface>
          <Surface
            className={styles.driverSlot}
            {...words.driver}
            built={says.built.driver}
            href="https://apps.apple.com/us/app/co-op-driver/id6503148780"
          >
            <DriverPhone
              index={index}
              car={car}
              onAdvance={() => {
                setDriven(true);
                setIndex((value) => (value + 1) % steps.length);
              }}
            />
          </Surface>
          <Surface className={styles.dispatchSlot} {...words.dispatch} built={says.built.dispatch}>
            <DispatchPanel index={index} car={car} />
          </Surface>
        </div>

        <p className={styles.note} ref={pop}>
          {words.note}
        </p>
      </div>
    </section>
  );
}

interface SurfaceProps {
  className: string;
  name: string;
  detail: string;
  built: string;
  href?: string;
  children: React.ReactNode;
}

function Surface({ className, name, detail, built, href, children }: SurfaceProps) {
  return (
    <figure className={`${styles.surface} ${className}`}>
      {children}
      <figcaption ref={pop}>
        <h3>
          {href ? (
            <a href={href} target="_blank" rel="noreferrer">
              {name}
              <NewTab />
            </a>
          ) : (
            name
          )}
        </h3>
        <p className={styles.detail}>{detail}</p>
        <p key={built} className={styles.built}>
          {built}
        </p>
      </figcaption>
    </figure>
  );
}
