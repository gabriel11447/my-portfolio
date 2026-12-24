"use client";

import { FaGithub, FaLinkedin, FaUniversalAccess } from "react-icons/fa";
import NewTab from "@/components/NewTab";
import Words from "@/components/Words";
import { profile } from "@/data/profile";
import { useCopy } from "@/i18n";
import { pop } from "@/lib/pop";
import styles from "./Contact.module.scss";

export default function Contact() {
  const { contact, access } = useCopy();
  return (
    <footer id="contact" className={`band ${styles.contact}`}>
      <div className="wrap">
        <h2 ref={pop} data-words>
          <Words text={contact.title} />
        </h2>
        <p className="lede" ref={pop}>
          {contact.text}
        </p>
        <div className={styles.actions} ref={pop}>
          <a
            className="button buttonSolid"
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
          >
            <FaLinkedin aria-hidden="true" /> {contact.linkedin}
            <NewTab />
          </a>
          <a className="button" href={profile.github} target="_blank" rel="noreferrer">
            <FaGithub aria-hidden="true" /> {contact.github}
            <NewTab />
          </a>
        </div>

        <div id="access" className={styles.access} ref={pop}>
          <FaUniversalAccess aria-hidden="true" />
          <div>
            <h3>{access.title}</h3>
            <p>{access.text}</p>
            <p>{access.help}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
