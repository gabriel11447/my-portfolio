import { FaGithub, FaLinkedin } from "react-icons/fa";
import Career from "@/components/Career";
import Dispatch from "@/components/Dispatch";
import Hero from "@/components/Hero";
import Island from "@/components/Island";
import Islands from "@/components/Islands";
import PadWork from "@/components/PadWork";
import Projects from "@/components/Projects";
import Reach from "@/components/Reach";
import Ride from "@/components/Ride";
import RestOffscreen from "@/components/RestOffscreen";
import Shipped from "@/components/Shipped";
import { profile } from "@/data/profile";
import styles from "./page.module.scss";

export default function Home() {
  return (
    <>
      <a className="skip" href="#ride">
        Skip to content
      </a>
      <Island />
      <RestOffscreen />

      <Hero />

      <main>
        <Ride />
        <Shipped />
        <Reach />
        <Dispatch />
        <Career />
        <Projects />
        <PadWork />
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
