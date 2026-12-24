import { FaGithub, FaLinkedin } from "react-icons/fa";
import Career from "@/components/Career";
import HeroCity from "@/components/HeroCity";
import Island from "@/components/Island";
import Islands from "@/components/Islands";
import PadWork from "@/components/PadWork";
import Projects from "@/components/Projects";
import Reach from "@/components/Reach";
import Ride from "@/components/Ride";
import Shipped from "@/components/Shipped";
import WhosThat from "@/components/WhosThat";
import { profile } from "@/data/profile";
import styles from "./page.module.scss";

export default function Home() {
  return (
    <>
      <a className="skip" href="#ride">
        Skip to content
      </a>
      <Island />

      <header className={styles.hero}>
        <div className={styles.intro}>
          <h1>{profile.name}</h1>
          <p className={styles.role}>{profile.role}</p>
          <p className={styles.pitch}>
            I build the apps behind driver-owned rideshare: for riders, for drivers, and for the
            dispatch team that keeps 100+ trips a day moving.
          </p>
          <div className={styles.actions}>
            <a className="button buttonSolid" href="#ride">
              Take a ride
            </a>
            <a className="button" href={profile.linkedin} target="_blank" rel="noreferrer">
              <FaLinkedin aria-hidden="true" /> <span>LinkedIn</span>
            </a>
            <a className="button" href={profile.github} target="_blank" rel="noreferrer">
              <FaGithub aria-hidden="true" /> <span>GitHub</span>
            </a>
          </div>
        </div>
        <div className={styles.scene}>
          <HeroCity />
        </div>
      </header>

      <main>
        <Ride />
        <Shipped />
        <Reach />
        <Career />
        <Projects />
        <PadWork />
        <WhosThat />
        <Islands />
      </main>

      <footer id="contact" className={`band ${styles.contact}`}>
        <div className="wrap">
          <h2>This is your stop</h2>
          <p className="lede">
            Questions about the work, or just want to talk about maps, mobility and mobile apps? Say
            hello.
          </p>
          <div className={styles.actions}>
            <a
              className="button buttonSolid"
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              <FaLinkedin aria-hidden="true" /> Message me on LinkedIn
            </a>
            <a className="button" href={profile.github} target="_blank" rel="noreferrer">
              <FaGithub aria-hidden="true" /> See my GitHub
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
