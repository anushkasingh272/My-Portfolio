"use client";

import SectionWrapper from "./SectionWrapper";
import styles from "./Experience.module.css";

export default function Experience() {
  return (
    <SectionWrapper id="experience" className={styles.section}>
      {/* Background Glow Effect */}
      <div className={styles.bgGlow} aria-hidden="true" />
      
      <div className={styles.container}>
        <header className={styles.header}>
          <span className={styles.label}>Experience</span>
          <h2 className={styles.title}>
            Professional <em>Growth</em><br />
            & <span className={styles.highlight}>Learning</span>.
          </h2>
        </header>

        <div className={styles.timeline}>
          {/* Card 1: Python Internship */}
          <article className={styles.card} data-animate>
            <div className={styles.timeBadge}>
              <time className={styles.date}>2024 - Present</time>
              <span className={styles.type}>Virtual Program</span>
            </div>
            
            <div className={styles.mainContent}>
              <div className={styles.cardTop}>
                <div className={styles.companyInfo}>
                  <div className={styles.logoWrap}>🐍</div>
                  <div>
                    <h3 className={styles.jobTitle}>Python Developer Virtual Internship</h3>
                    <p className={styles.orgName}>Forage / Industry Simulation</p>
                  </div>
                </div>
                <div className={styles.scoreBox}>
                  <strong className={styles.scoreNum}>7.0</strong>
                  <span className={styles.scoreOutof}>/ 10</span>
                </div>
              </div>

              <ul className={styles.featureList}>
                <li>Built end-to-end Python applications focusing on backend logic and data processing</li>
                <li>Implemented object-oriented programming principles with clean, maintainable code structure</li>
                <li>Gained exposure to industry-standard version control workflows (Git & GitHub)</li>
                <li>Completed modules covering algorithmic thinking and debugging best practices</li>
              </ul>

              <div className={styles.techStack}>
                {["Python", "OOP", "Problem Solving", "Git"].map((tech) => (
                  <span key={tech} className={styles.techTag}>{tech}</span>
                ))}
              </div>

              <a 
                href="https://github.com/anushkasingh272" 
                target="_blank" 
                rel="noopener noreferrer" 
                className={styles.githubBtn}
              >
                View Work Samples on GitHub ↗
              </a>
            </div>
          </article>

          {/* Card 2: AWS */}
          <article className={styles.card} data-animate>
            <div className={styles.timeBadge}>
              <time className={styles.date}>2024</time>
              <span className={styles.type}>Certification</span>
            </div>
            
            <div className={styles.mainContent}>
              <div className={styles.cardTop}>
                <div className={styles.companyInfo}>
                  <div className={styles.logoWrap}>☁️</div>
                  <div>
                    <h3 className={styles.jobTitle}>AWS Solutions Architecture</h3>
                    <p className={styles.orgName}>Forage / Amazon Web Services</p>
                  </div>
                </div>
                <div className={`${styles.scoreBox} ${styles.certified}`}>
                  ✓ Done
                </div>
              </div>

              <ul className={styles.featureList}>
                <li>Designed scalable cloud architecture solutions for simulated enterprise scenarios</li>
                <li>Practiced infrastructure-as-code concepts and deployment strategies</li>
              </ul>

              <div className={styles.techStack}>
                {["AWS", "Cloud Computing", "Architecture"].map((tech) => (
                  <span key={tech} className={styles.techTag}>{tech}</span>
                ))}
              </div>
            </div>
          </article>

          {/* Card 3: Accenture */}
          <article className={styles.card} data-animate>
            <div className={styles.timeBadge}>
              <time className={styles.date}>2024</time>
              <span className={styles.type}>Virtual Experience</span>
            </div>
            
            <div className={styles.mainContent}>
              <div className={styles.cardTop}>
                <div className={styles.companyInfo}>
                  <div className={styles.logoWrap}>🎯</div>
                  <div>
                    <h3 className={styles.jobTitle}>Accenture UK - Technology Intro</h3>
                    <p className={styles.orgName}>Accenture / Forage</p>
                  </div>
                </div>
                <div className={`${styles.scoreBox} ${styles.certified}`}>
                  ✓ Done
                </div>
              </div>

              <ul className={styles.featureList}>
                <li>Explored emerging technology trends and digital transformation strategies</li>
                <li>Completed simulation tasks on project management and agile methodologies</li>
              </ul>
            </div>
          </article>
        </div>
      </div>
    </SectionWrapper>
  );
}