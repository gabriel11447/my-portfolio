"use client";

import { useState } from "react";
import { steps } from "@/data/ride";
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
  const step = steps[index];
  const car = useCar(step);

  return (
    <section id="ride" className={`band ${styles.ride}`} aria-labelledby="ride-title">
      <div className="wrap">
        <h2 id="ride-title">You&rsquo;re the driver. Take a ride.</h2>
        <p className={styles.lede}>
          Swipe on the driver&rsquo;s phone and the other two apps follow. I work on all three at
          Driver Systems, and each step points out something I built.
        </p>

        <p className="srOnly" aria-live="polite">
          {`${step.driver.title}. ${step.log}.`}
        </p>

        <div className={styles.stage}>
          <Surface
            className={styles.riderSlot}
            name="Rider app"
            detail="CO-OP Ride, React Native"
            built={step.built.rider}
            href="https://apps.apple.com/us/app/co-op-ride/id6751411536"
          >
            <RiderPhone step={step} car={car} />
          </Surface>
          <Surface
            className={styles.driverSlot}
            name="Driver app"
            detail="CO-OP Driver, React Native and Expo"
            built={step.built.driver}
            href="https://apps.apple.com/us/app/co-op-driver/id6503148780"
          >
            <DriverPhone
              step={step}
              index={index}
              car={car}
              onAdvance={() => setIndex((value) => (value + 1) % steps.length)}
            />
          </Surface>
          <Surface
            className={styles.dispatchSlot}
            name="Dispatch panel"
            detail="Internal tool, Next.js"
            built={step.built.dispatch}
          >
            <DispatchPanel index={index} car={car} />
          </Surface>
        </div>

        <p className={styles.note}>
          Drawn for this page with a made-up trip. The real apps look different.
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
      <figcaption>
        <h3>
          {href ? (
            <a href={href} target="_blank" rel="noreferrer">
              {name}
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
