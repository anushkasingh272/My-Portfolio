"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionWrapper from "./SectionWrapper";
import styles from "./Achievements.module.css";

const achievements = [
  {
    icon: "🏆",
    title: "175+ LeetCode Problems",
    desc: "100-day streak building strong DSA foundation",
    link: "https://leetcode.com/u/anushkasingh272/",
  },
  {
    icon: "🎯",
    title: "Smart India Hackathon",
    desc: "Selected for the Internal Round",
    link: null,
  },
  {
    icon: "✅",
    title: "HackerRank Certified",
    desc: "Python Programmer & Problem Solver",
    link: "https://www.hackerrank.com/profile/Anushkasingh83",
  },
];

const certifications = [
  {
    name: "Machine Learning – Udemy",
    link: "https://www.udemy.com/certificate/UC-3c2edb64-16f7-440d-9374-3821743b5ee3/",
  },
  {
    name: "AWS Solutions Architecture – Forage",
    link: "https://www.theforage.com/completion-certificates/pmnMSL4QiQ9JCgE3W/kkE9HyeNcw6rwCRGw_pmnMSL4QiQ9JCgE3W_hkCTDnSkbCWzNeGqy_1764650192037_completion_certificate.pdf",
  },
  {
    name: "Accenture UK – Intro to Technology – Forage",
    link: "https://www.theforage.com/completion-certificates/ovyvuqqNRQKBjNxbj/EzKFRQ2oEA87PPjsL_ovyvuqqNRQKBjNxbj_hkCTDnSkbCWzNeGqy_1764649689818_completion_certificate.pdf",
  },
  {
    name: "Python Fundamentals – Infosys Springboard",
    link: null,
  },
  {
    name: "HTML5 & CSS3 Advanced – Infosys Springboard",
    link: null,
  },
  {
    name: "TCS ION IT Primer",
    link: "https://www.linkedin.com/feed/update/urn:li:activity:7442884613955575808/",
  },
];

const isPdfLink = (url = "") => /\.pdf($|\?)/i.test(url);

const handleTilt = (e) => {
  const card = e.currentTarget;
  const rect = card.getBoundingClientRect();

  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  const rotateX = ((rect.height / 2 - y) / rect.height) * 12;
  const rotateY = ((x - rect.width / 2) / rect.width) * 12;

  card.style.setProperty("--rx", `${rotateX}deg`);
  card.style.setProperty("--ry", `${rotateY}deg`);
  card.style.setProperty("--mx", `${x}px`);
  card.style.setProperty("--my", `${y}px`);
};

const resetTilt = (e) => {
  const card = e.currentTarget;
  card.style.setProperty("--rx", `0deg`);
  card.style.setProperty("--ry", `0deg`);
  card.style.setProperty("--mx", `50%`);
  card.style.setProperty("--my", `50%`);
};

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.96 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      delay: i * 0.1,
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

export default function Achievements() {
  const [selectedCert, setSelectedCert] = useState(null);

 const [particles, setParticles] = useState([]);

useEffect(() => {
  setParticles(
    Array.from({ length: 18 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      size: Math.random() * 8 + 4,
      drift: Math.random() * 30 - 15,
      float: Math.random() * 60 + 30,
      duration: Math.random() * 8 + 8,
      delay: Math.random() * 5,
    }))
  );
}, []);

  useEffect(() => {
    if (!selectedCert) return;

    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedCert(null);
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedCert]);

  return (
    <>
      <SectionWrapper id="achievements" className={styles.section}>
        <div className={styles.bgGlow} />
        <div className={styles.bgGlowTwo} />

        <div className={styles.particles} aria-hidden="true">
          {particles.map((p) => (
            <motion.span
              key={p.id}
              className={styles.particle}
              style={{
                left: `${p.left}%`,
                top: `${p.top}%`,
                width: `${p.size}px`,
                height: `${p.size}px`,
              }}
              animate={{
                y: [0, -p.float, 0],
                x: [0, p.drift, 0],
                opacity: [0.15, 0.85, 0.15],
                scale: [1, 1.8, 1],
              }}
              transition={{
                duration: p.duration,
                repeat: Infinity,
                delay: p.delay,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>

        <div className={styles.container}>
          <motion.div
            className={styles.header}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65 }}
          >
            <span className={styles.label}></span>

            <h2 className={styles.title}>
              Milestones that <em>shape</em>
              <br />
              my <span className={styles.highlight}>journey</span>.
            </h2>
          </motion.div>

          <div className={styles.achievements}>
            {achievements.map((a, index) => (
              <motion.div
                key={a.title}
                className={`${styles.cardWrap} ${a.link ? styles.clickableShell : ""}`}
                variants={cardVariants}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.25 }}
                custom={index}
                onMouseMove={handleTilt}
                onMouseLeave={resetTilt}
              >
                {a.link ? (
                  <a
                    href={a.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.achCard}
                  >
                    <div className={styles.achIcon}>{a.icon}</div>
                    <h3>{a.title}</h3>
                    <p>{a.desc}</p>
                    <span className={styles.cardHint}>View profile ↗</span>
                  </a>
                ) : (
                  <div className={styles.achCard}>
                    <div className={styles.achIcon}>{a.icon}</div>
                    <h3>{a.title}</h3>
                    <p>{a.desc}</p>
                    <span className={styles.cardHint}>Milestone</span>
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          <motion.div
            className={styles.certsBlock}
            variants={cardVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            custom={3}
          >
            <div className={styles.blockHeader}>
              <h3 className={styles.certsTitle}>Certifications</h3>
              <span className={styles.certsSub}>
                Click any certificate to open preview modal
              </span>
            </div>

            <div className={styles.certsList}>
              {certifications.map((c, index) => (
                <motion.div
                  key={c.name}
                  className={styles.certWrap}
                  variants={cardVariants}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.1 }}
                  custom={index + 4}
                  onMouseMove={handleTilt}
                  onMouseLeave={resetTilt}
                >
                  <button
                    type="button"
                    className={styles.certItem}
                    onClick={() => setSelectedCert(c)}
                  >
                    <span className={styles.certCheck}>✓</span>

                    <span className={styles.certText}>
                      <span className={styles.certName}>{c.name}</span>
                      <span className={styles.certMeta}>
                        {c.link ? "Preview / Open certificate" : "Link coming soon"}
                      </span>
                    </span>

                    <span className={styles.certArrow}>↗</span>
                  </button>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </SectionWrapper>

      <AnimatePresence>
        {selectedCert && (
          <motion.div
            className={styles.modalOverlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
          >
            <motion.div
              className={styles.modal}
              initial={{ opacity: 0, y: 40, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.97 }}
              transition={{ type: "spring", stiffness: 220, damping: 22 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className={styles.modalGradient} />
              <button
                className={styles.modalClose}
                onClick={() => setSelectedCert(null)}
                aria-label="Close modal"
              >
                ×
              </button>

              <div className={styles.modalHeader}>
                <span className={styles.modalBadge}>Certificate Preview</span>
                <h3>{selectedCert.name}</h3>
                <p>
                  {selectedCert.link
                    ? "If embedded preview is not supported, open it in a new tab."
                    : "Public certificate link is not available yet."}
                </p>
              </div>

              <div className={styles.modalBody}>
                {selectedCert.link ? (
                  isPdfLink(selectedCert.link) ? (
                    <iframe
                      src={selectedCert.link}
                      title={selectedCert.name}
                      className={styles.modalFrame}
                    />
                  ) : (
                    <div className={styles.modalPlaceholder}>
                      <div className={styles.placeholderIcon}>📄</div>
                      <h4>External Certificate Page</h4>
                      <p>
                        This certificate is hosted on an external site like
                        Udemy/LinkedIn and may not allow embedded preview.
                        Please use the button below.
                      </p>
                    </div>
                  )
                ) : (
                  <div className={styles.modalPlaceholder}>
                    <div className={styles.placeholderIcon}>⏳</div>
                    <h4>Link Coming Soon</h4>
                    <p>
                      Certificate added successfully, but public verification
                      link is not available yet.
                    </p>
                  </div>
                )}
              </div>

              <div className={styles.modalActions}>
                {selectedCert.link ? (
                  <a
                    href={selectedCert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.modalPrimary}
                  >
                    Open Certificate ↗
                  </a>
                ) : (
                  <button className={`${styles.modalPrimary} ${styles.disabled}`} disabled>
                    Link Coming Soon
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  className={styles.modalSecondary}
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}