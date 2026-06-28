"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import dynamic from "next/dynamic";
import styles from "./VideoHero.module.css";

const CinematicLayer = dynamic(() => import("./CinematicLayer"), { ssr: false });

export default function VideoHero({
  videoSrc = "/hero-video.mp4",
  firstName = "Anushka",
  lastName = "Singh",
  role = "Software Developer",
  roleDetail = "Building with Python, ML & AI — open to internship opportunities.",
  navLinks = ["About", "Skills", "Projects", "Achievements", "Contact"],
  onScrollNext,
}) {
  const fgVideoRef = useRef(null);
  const heroRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    tl.to(`.${styles.hero}`, { opacity: 1, duration: 0.6 })
      .fromTo(`.${styles.navbar}`, { opacity: 0, y: -16 }, { opacity: 1, y: 0, duration: 0.5 }, 0.15)
      .fromTo(`.${styles.eyebrow}`, { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: 0.5 }, 0.35)
      .fromTo(`.${styles.nameBlock}`, { opacity: 0, x: -40 }, { opacity: 1, x: 0, duration: 0.9, ease: "power4.out" }, 0.45)
      .fromTo(`.${styles.role}`, { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: 0.5 }, 0.95)
      .fromTo(`.${styles.statsRow}`, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5 }, 1.05)
      .fromTo(`.${styles.ctaRow}`, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.5 }, 1.2)
      .fromTo(`.${styles.socials}`, { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.5 }, 1.3);

    return () => tl.kill();
  }, []);

  // Single click pe video + awaaz on, sirf ek baar (no repeat)
  useEffect(() => {
    const video = fgVideoRef.current;
    if (!video) return;

    video.loop = false; // repeat nahi hoga

    let started = false;
    function startOnClick() {
      if (started) return;
      started = true;
      video.muted = false;   // 🔊 awaaz on
      video.currentTime = 0; // shuru se
      video.play().catch(() => {});
      window.removeEventListener("click", startOnClick);
    }

    window.addEventListener("click", startOnClick, { once: true });

    return () => window.removeEventListener("click", startOnClick);
  }, []);

  return (
    <section ref={heroRef} className={styles.hero} style={{ opacity: 0 }} id="home">
      <video
        ref={fgVideoRef}
        className={styles.bgVideo}
        src={videoSrc}
        playsInline
        muted
      />
      <div className={styles.gradientOverlay} />
      <div className={styles.sideGradient} />
      <CinematicLayer />

      <nav className={styles.navbar}>
        <div className={styles.navBrand}>
          <span className={styles.navAvatar}>AS</span>
          <span className={styles.navName}>{firstName} {lastName}</span>
        </div>
        <ul className={styles.navLinks}>
          {navLinks.map((link) => (
            <li key={link}><a href={`#${link.toLowerCase()}`}>{link}</a></li>
          ))}
        </ul>
        <a href="https://github.com/anushkasingh272" target="_blank" rel="noopener noreferrer" className={styles.navCta}>
          GitHub ↗
        </a>
      </nav>

      <div className={styles.content}>
        <div className={styles.leftContent}>
          <p className={styles.eyebrow}>
            <span className={styles.eyebrowDot}></span>
            AVAILABLE FOR INTERNSHIPS
          </p>

          <h1 className={styles.nameBlock}>
            <span className={styles.nameLine}>{firstName}</span>
            <span className={styles.nameLine}>{lastName}</span>
          </h1>

          <p className={styles.role}>
            <strong>{role}</strong>
            <span className={styles.roleDetail}>{roleDetail}</span>
          </p>

          <div className={styles.statsRow}>
            <div className={styles.stat}>
              <span className={styles.statNum}>150+</span>
              <span className={styles.statLabel}>LeetCode</span>
            </div>
            <div className={styles.statDivider} />
            <div className={styles.stat}>
              <span className={styles.statNum}>7.7</span>
              <span className={styles.statLabel}>CGPA</span>
            </div>
            <div className={styles.statDivider} />
            <div className={styles.stat}>
              <span className={styles.statNum}>5+</span>
              <span className={styles.statLabel}>Projects</span>
            </div>
          </div>

          <div className={styles.ctaRow}>
            <a href="#projects" className={styles.ctaPrimary}>
              View Projects <span className={styles.arrow}>→</span>
            </a>
            <a href="#contact" className={styles.ctaSecondary}>Let's Connect</a>
          </div>

          <div className={styles.socials}>
            <a href="https://github.com/anushkasingh272" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <GitHubIcon />
            </a>
            <a href="https://linkedin.com/in/anushka-singh-65b95833a" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <LinkedInIcon />
            </a>
            <a href="mailto:anushkasingh02212@gmail.com" aria-label="Email">
              <MailIcon />
            </a>
          </div>
        </div>
      </div>

      <button type="button" className={styles.scrollIndicator} onClick={onScrollNext} aria-label="Scroll down">
        <span>SCROLL</span>
        <span className={styles.scrollLine}><span className={styles.scrollPulse} /></span>
      </button>
    </section>
  );
}

function GitHubIcon() { return <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58v-2.17c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.74.08-.73.08-.73 1.21.08 1.85 1.24 1.85 1.24 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.11-3.18 0 0 1.01-.32 3.3 1.23.96-.27 1.98-.4 3-.41 1.02.01 2.04.14 3 .41 2.29-1.55 3.3-1.23 3.3-1.23.65 1.66.24 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.61-2.8 5.62-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.21.7.83.58C20.57 21.79 24 17.3 24 12c0-6.63-5.37-12-12-12z"/></svg>; }
function LinkedInIcon() { return <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45C23.2 24 24 23.23 24 22.28V1.72C24 .77 23.2 0 22.22 0z"/></svg>; }
function MailIcon() { return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>; }