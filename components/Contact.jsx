"use client";

import SectionWrapper from "./SectionWrapper";
import styles from "./Contact.module.css";

export default function Contact() {
  return (
    <SectionWrapper id="contact" className={styles.contact}>
      <div className={styles.bgGlow} />
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.label} data-animate></span>
          <h2 className={styles.title} data-animate>
            Let's build something<br/>
            <em>extraordinary</em>.
          </h2>
          <p className={styles.subtitle} data-animate>
            Open to internships, collaborations, and meaningful conversations about AI, ML, and software.
          </p>
        </div>

        <div className={styles.grid}>
          <a href="mailto:anushkasingh02212@gmail.com" className={styles.contactCard} data-animate>
            <div className={styles.icon}>✉️</div>
            <h3>Email</h3>
            <p>anushkasingh02212@gmail.com</p>
            <span className={styles.action}>Send a message →</span>
          </a>

          <a href="https://www.linkedin.com/in/anushka-singh-65b95833a/" target="_blank" rel="noopener noreferrer" className={styles.contactCard} data-animate>
            <div className={styles.icon}>💼</div>
            <h3>LinkedIn</h3>
            <p>Anushka Singh</p>
            <span className={styles.action}>Connect →</span>
          </a>

          <a href="https://github.com/anushkasingh272" target="_blank" rel="noopener noreferrer" className={styles.contactCard} data-animate>
            <div className={styles.icon}>🐙</div>
            <h3>GitHub</h3>
            <p>@anushkasingh272</p>
            <span className={styles.action}>View code →</span>
          </a>

          <a href="tel:+916387603187" className={styles.contactCard} data-animate>
            <div className={styles.icon}>📱</div>
            <h3>Phone</h3>
            <p>+91 6387603187</p>
            <span className={styles.action}>Give a call →</span>
          </a>
        </div>

        <footer className={styles.footer} data-animate>
          <p>© {new Date().getFullYear()} Anushka Singh — Crafted with intention.</p>
          <p className={styles.footerMeta}>Uttar Pradesh, India</p>
        </footer>
      </div>
    </SectionWrapper>
  );
}