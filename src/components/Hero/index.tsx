"use client";

import { useEffect, useRef, useState, type ComponentType, type MouseEvent } from "react";
import {
  FaArrowRight,
  FaBoxOpen,
  FaCarSide,
  FaFistRaised,
  FaFlag,
  FaGithub,
  FaLinkedin,
  FaRegCommentDots,
  FaRoute,
} from "react-icons/fa";
import NewTab from "@/components/NewTab";
import Words from "@/components/Words";
import { destinations, type Destination } from "@/data/destinations";
import { profile } from "@/data/profile";
import { useCopy } from "@/i18n";
import { popAway } from "@/lib/pop";
import { prefersStill } from "@/lib/transition";
import City from "./City";
import styles from "./Hero.module.scss";
import { pinAt } from "./plan";

const icons: Record<Destination, ComponentType> = {
  ride: FaCarSide,
  shipped: FaBoxOpen,
  dispatch: FaRoute,
  career: FaFlag,
  play: FaFistRaised,
  contact: FaRegCommentDots,
};

/** How long the car takes to get to a landmark before the page follows. */
const DRIVE_MS = 850;
/** How long each landmark gets when the screen shows them off by itself. */
const TOUR_MS = 2600;

/**
 * The landing screen, opened like a ride app: you say where to, the route shows
 * up in the city, and the car takes you to that part of the page.
 */
export default function Hero() {
  const { hero: words, role } = useCopy();
  const [to, setTo] = useState<Destination>("ride");
  const [going, setGoing] = useState(false);
  const [touched, setTouched] = useState(false);
  const arrival = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(arrival.current), []);

  // One lap of the landmarks, so it's clear what the list does. It ends where it
  // began, and stops for good the moment someone takes over.
  useEffect(() => {
    if (touched || prefersStill()) return;
    let next = 1;
    const timer = setInterval(() => {
      setTo(destinations[next % destinations.length]);
      if (next++ === destinations.length) setTouched(true);
    }, TOUR_MS);
    return () => clearInterval(timer);
  }, [touched]);

  const point = (id: Destination) => {
    setTouched(true);
    if (!going) setTo(id);
  };

  const go = (event: MouseEvent, id: Destination) => {
    // New tabs, the keyboard and reduced motion get a plain link.
    const plain = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
    if (plain || event.detail === 0 || prefersStill()) return;
    event.preventDefault();
    setTouched(true);
    setTo(id);
    setGoing(true);
    clearTimeout(arrival.current);
    arrival.current = setTimeout(() => {
      setGoing(false);
      history.pushState(null, "", `#${id}`);
      const section = document.getElementById(id);
      section?.scrollIntoView();
      // A tap from a screen reader ends up here too, and has to land there.
      const heading = section?.querySelector("h2");
      heading?.setAttribute("tabindex", "-1");
      heading?.focus({ preventScroll: true });
    }, DRIVE_MS);
  };

  return (
    <header className={styles.hero}>
      <div className={styles.scene}>
        <div className={styles.city}>
          <City to={to} going={going} />
          {destinations.map((id) => {
            const Icon = icons[id];
            // The list has the real links. These are a shortcut for the mouse.
            return (
              <span
                key={id}
                className={styles.pin}
                style={pinAt(id)}
                data-active={to === id}
                data-photo={id === "contact"}
                aria-hidden="true"
                onMouseEnter={() => point(id)}
                onClick={(event) => go(event, id)}
              >
                <Icon />
                <b>{words.places[id].label}</b>
              </span>
            );
          })}
        </div>
      </div>

      <div className={styles.front}>
        <h1 ref={popAway} data-words>
          <Words text={words.hello} />{" "}
          <span className={styles.whereTo}>
            <Words text={words.whereTo} after={words.hello.split(" ").length} />
          </span>
        </h1>
        <div className={styles.who} ref={popAway}>
          <p>
            <strong>{profile.name}</strong>, {role}. <span>{words.work}</span>
          </p>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            <FaLinkedin aria-hidden="true" />
            <span className="srOnly">LinkedIn</span>
            <NewTab />
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer">
            <FaGithub aria-hidden="true" />
            <span className="srOnly">GitHub</span>
            <NewTab />
          </a>
        </div>

        <ul className={styles.places} aria-label={words.whereTo}>
          {destinations.map((id) => {
            const Icon = icons[id];
            const { label, hint } = words.places[id];
            return (
              <li key={id} ref={popAway}>
                <a
                  href={`#${id}`}
                  data-active={to === id}
                  onMouseEnter={() => point(id)}
                  onFocus={() => point(id)}
                  onClick={(event) => go(event, id)}
                >
                  <span className={styles.icon} aria-hidden="true">
                    <Icon />
                  </span>
                  <span className={styles.words}>
                    <b>{label}</b> <small>{hint}</small>
                  </span>
                  <FaArrowRight className={styles.arrow} aria-hidden="true" />
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </header>
  );
}
