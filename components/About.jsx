"use client";

import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";
import styles from "./About.module.css";

const infoCards = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M22 10v6M2 10l10-5 10 5-10 5z" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M6 12v5c0 1.5 3 3 6 3s6-1.5 6-3v-5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Education",
    primary: "B.Tech Computer Science",
    secondary: "Dr. A.P.J. Abdul Kalam Technical University",
    meta: "CGPA: 7.7 / 10  •  Expected 2027",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
    title: "Based In",
    primary: "Uttar Pradesh, India",
    secondary: "Open to remote & on-site opportunities",
    meta: "Available Immediately",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v6l4 2" strokeLinecap="round" />
      </svg>
    ),
    title: "Current Focus",
    primary: "AI / ML / Python",
    secondary: "DSA • System Design • Full-Stack Development",
    meta: "175+ Problems Solved on LeetCode",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 2L2 7l10 5 10-5-10-5z" strokeLinejoin="round" />
        <path d="M2 17l10 5 10-5M2 12l10 5 10-5" strokeLinejoin="round" />
      </svg>
    ),
    title: "Projects Built",
    primary: "7+ End-to-End Products",
    secondary: "From AI emotion analyzers to disease detection systems",
    meta: "All shipped & open-source on GitHub",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" strokeLinejoin="round" />
      </svg>
    ),
    title: "Achievements",
    primary: "Smart India Hackathon",
    secondary: "Selected for Internal Round • 6+ Tech Certifications",
    meta: "HackerRank Python Certified",
  },
];

export default function About() {
  return (
    <SectionWrapper id="about" className={styles.about}>
      <div className={styles.bgGlow} />
      <div className={styles.bgGlowTwo} />

      <div className={styles.container}>
        <div className={styles.topGrid}>
          {/* ---------- LEFT: Title + Bio ---------- */}
          <motion.div
            className={styles.leftCol}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className={styles.kicker}>
              <span className={styles.kickerDot}></span>
              <span>ABOUT ME</span>
            </div>

            <h2 className={styles.title}>
              Crafting <em className={styles.italicGold}>intelligent</em>
              <br />
              systems
              <br />
              in the <em className={styles.italicBlue}>AI</em> era.
            </h2>

            <div className={styles.bio}>
              <p>
                I'm <strong>Anushka Singh</strong>, a B.Tech Computer Science
                student passionate about building{" "}
                <span className={styles.accent}>AI-powered solutions</span> that
                solve real-world problems.
              </p>
              <p>
                From{" "}
                <span className={styles.accent}>
                  emotion-detecting interview tools
                </span>{" "}
                to{" "}
                <span className={styles.accent}>
                  ML-based disease prediction systems
                </span>
                , I love turning ideas into intelligent, end-to-end products
                that actually ship.
              </p>
              <p>
                I'm a{" "}
                <span className={styles.accent}>tenacious problem-solver</span>{" "}
                who believes in showing up daily — whether it's grinding DSA,
                debugging tough bugs, or shipping new features. I value clean
                code, clear thinking, and continuous growth.
              </p>
              <p>
                Currently exploring{" "}
                <span className={styles.accent}>Machine Learning</span> deeply,
                refining my problem-solving skills, and seeking internship
                opportunities to ship impactful work with great teams.
              </p>
            </div>

            <div className={styles.quickFacts}>
              <div className={styles.fact}>
                <span className={styles.factNumber}>7+</span>
                <span className={styles.factLabel}>Projects Shipped</span>
              </div>
              <div className={styles.factDivider}></div>
              <div className={styles.fact}>
                <span className={styles.factNumber}>175+</span>
                <span className={styles.factLabel}>DSA Problems</span>
              </div>
              <div className={styles.factDivider}></div>
              <div className={styles.fact}>
                <span className={styles.factNumber}>6+</span>
                <span className={styles.factLabel}>Certifications</span>
              </div>
            </div>

            <div className={styles.ctaRow}>
              <a href="#projects" className={styles.primaryBtn}>
                <span className={styles.btnIcon}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 3l14 9-14 9V3z" strokeLinejoin="round" />
                  </svg>
                </span>
                View My Work
              </a>
              <a href="#contact" className={styles.secondaryBtn}>
                <span className={styles.btnIcon}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </span>
                Get In Touch
              </a>
            </div>
          </motion.div>

          {/* ---------- RIGHT: Info Cards ---------- */}
          <motion.div
            className={styles.rightCol}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            {infoCards.map((card, i) => (
              <motion.div
                key={card.title}
                className={styles.infoCard}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 + i * 0.08 }}
              >
                <div className={styles.cardIconWrap}>
                  <div className={styles.cardIconGlow}></div>
                  <div className={styles.cardIcon}>{card.icon}</div>
                </div>

                <div className={styles.cardContent}>
                  <h3 className={styles.cardTitle}>{card.title}</h3>
                  <p className={styles.cardPrimary}>
                    <strong>{card.primary}</strong>
                  </p>
                  <p className={styles.cardSecondary}>{card.secondary}</p>
                  <p className={styles.cardMeta}>{card.meta}</p>
                </div>

                <div className={styles.cardShine}></div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
}