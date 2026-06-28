"use client";

import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";
import styles from "./Skills.module.css";

const categories = [
  {
    title: "Languages",
    accent: "#60a5fa",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
    skills: [
      { name: "Python", logo: "python" },
      { name: "C++", logo: "cplusplus" },
      { name: "Java", logo: "java" },
    ],
  },
  {
    title: "AI / ML",
    accent: "#a78bfa",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M9.5 2a3 3 0 013 3 3 3 0 013-3 3 3 0 013 3 3 3 0 010 6 3 3 0 010 6 3 3 0 01-3 3 3 3 0 01-3 3 3 3 0 01-3-3 3 3 0 01-3-3 3 3 0 010-6 3 3 0 010-6 3 3 0 013-3z" strokeLinejoin="round" />
      </svg>
    ),
    skills: [
      { name: "Machine Learning", logo: "tensorflow" },
      { name: "OpenCV", logo: "opencv" },
      { name: "NumPy", logo: "numpy" },
      { name: "Pandas", logo: "pandas" },
      { name: "Matplotlib", logo: "matplotlib" },
      { name: "Scikit-learn", logo: "scikitlearn" },
    ],
  },
  {
    title: "Web & Backend",
    accent: "#f59e0b",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
      </svg>
    ),
    skills: [
      { name: "HTML5", logo: "html5" },
      { name: "CSS3", logo: "css3" },
      { name: "JavaScript", logo: "javascript" },
      { name: "API", logo: null },
    ],
  },
  {
    title: "Core CS",
    accent: "#a78bfa",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <rect x="9" y="9" width="6" height="6" />
        <line x1="9" y1="2" x2="9" y2="4" />
        <line x1="15" y1="2" x2="15" y2="4" />
        <line x1="9" y1="20" x2="9" y2="22" />
        <line x1="15" y1="20" x2="15" y2="22" />
        <line x1="20" y1="9" x2="22" y2="9" />
        <line x1="20" y1="14" x2="22" y2="14" />
        <line x1="2" y1="9" x2="4" y2="9" />
        <line x1="2" y1="14" x2="4" y2="14" />
      </svg>
    ),
    skills: [
      { name: "DSA", logo: null },
      { name: "OOP", logo: null },
      { name: "DBMS", logo: null },
      { name: "System Design", logo: null },
      { name: "Algorithms", logo: null },
    ],
  },
  {
    title: "Databases",
    accent: "#22c55e",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M21 12a9 3 0 01-18 0M21 5v14a9 3 0 01-18 0V5" />
      </svg>
    ),
    skills: [
      { name: "MySQL", logo: "mysql" },
      { name: "SQL", logo: "postgresql" },
      { name: "DBMS Design", logo: null },
    ],
  },
  {
    title: "Tools",
    accent: "#06b6d4",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z" />
      </svg>
    ),
    skills: [
      { name: "Git", logo: "git" },
      { name: "GitHub", logo: "github" },
      { name: "VS Code", logo: "vscode" },
      { name: "Jupyter", logo: "jupyter" },
    ],
  },
];

function SkillPill({ skill, accent }) {
  const logoUrl = skill.logo
    ? `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${skill.logo}/${skill.logo}-original.svg`
    : null;

  return (
    <span className={styles.skillPill} style={{ "--pill-accent": accent }}>
      {logoUrl ? (
        <img
          src={logoUrl}
          alt={skill.name}
          className={styles.pillLogo}
          onError={(e) => {
            e.target.style.display = "none";
          }}
        />
      ) : (
        <span className={styles.pillDot}></span>
      )}
      <span>{skill.name}</span>
      <span className={styles.pillShine}></span>
    </span>
  );
}

function CategoryCard({ cat, i }) {
  return (
    <motion.div
      className={styles.card}
      style={{ "--accent": cat.accent }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.7,
        delay: (i % 3) * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <div className={styles.cardHeader}>
        <div className={styles.iconWrap}>
          <div className={styles.iconGlow}></div>
          <div className={styles.icon}>{cat.icon}</div>
        </div>
        <div className={styles.headerText}>
          <h3 className={styles.cardTitle}>{cat.title}</h3>
          <span className={styles.skillCount}>
            {cat.skills.length} SKILLS
          </span>
        </div>
      </div>

      <div className={styles.skills}>
        {cat.skills.map((skill) => (
          <SkillPill key={skill.name} skill={skill} accent={cat.accent} />
        ))}
      </div>

      {/* Big watermark number */}
      <div className={styles.bigNum}>0{i + 1}</div>

      {/* Bottom accent line */}
      <div className={styles.bottomLine}></div>

      {/* Card shine */}
      <div className={styles.cardShine}></div>
    </motion.div>
  );
}

export default function TechStack() {
  return (
    <SectionWrapper id="tech-stack" className={styles.section}>
      <div className={styles.bgGlowOne} />
      <div className={styles.bgGlowTwo} />

      <div className={styles.container}>
        {/* ---------- Header ---------- */}
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className={styles.kicker}>
            <span className={styles.kickerIcon}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <polyline points="16 18 22 12 16 6" />
                <polyline points="8 6 2 12 8 18" />
              </svg>
            </span>
            <span>BEHIND THE BUILD</span>
          </div>

          <h2 className={styles.title}>
            Technologies <em className={styles.italicBlue}>I Work With</em>
            <span className={styles.dot}>.</span>
          </h2>

          <p className={styles.subtitle}>
            Technologies, frameworks, and tools I use to bring ideas to life.
          </p>

          <div className={styles.divider}>
            <span className={styles.dividerLine}></span>
            <span className={styles.dividerStar}>✦</span>
            <span className={styles.dividerLine}></span>
          </div>
        </motion.div>

        {/* ---------- Grid ---------- */}
        <div className={styles.grid}>
          {categories.map((cat, i) => (
            <CategoryCard key={cat.title} cat={cat} i={i} />
          ))}
        </div>

        {/* ---------- Bottom Tagline ---------- */}
        <motion.div
          className={styles.tagline}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <span className={styles.taglineIcon}>✦</span>
          <span>Always learning. Always building. Always improving.</span>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}