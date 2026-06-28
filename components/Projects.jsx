"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import SectionWrapper from "./SectionWrapper";
import styles from "./Projects.module.css";

const projects = [
  {
    title: "InterviAIQ",
    subtitle: "AI Interview Behaviour & Emotion Analyzer",
    period: "2025 – 2026",
    tech: ["Python", "OpenCV", "TensorFlow", "Flask"],
    desc: "Real-time emotion detection tool using OpenCV and ML classifiers to analyze candidate confidence, stress, and engagement during mock interviews.",
    highlights: [
      "Real-time facial emotion analysis",
      "Automated feedback report generation",
      "End-to-end ML pipeline",
    ],
    visual: "interview",
    gradient: "linear-gradient(135deg, #1a0f0a 0%, #3d1f0f 50%, #1a0f0a 100%)",
    accentColor: "#f59e0b",
    link: "#",
    status: "In Progress",
  },
  {
    title: "ZENVYRA",
    subtitle: "Recruiter-Ready Developer Platform",
    period: "2025",
    tech: ["TypeScript", "Next.js", "LLM", "RAG"],
    desc: "Full-stack application that transforms raw GitHub data into a recruiter-ready experience using GitHub Intelligence, LLM refinement, and RAG.",
    highlights: [
      "GitHub Intelligence API integration",
      "LLM-driven content refinement",
      "RAG-based smart Q&A system",
    ],
    visual: "zenvyra",
    gradient: "linear-gradient(135deg, #0f0a1f 0%, #2d1f4d 50%, #0f0a1f 100%)",
    accentColor: "#a78bfa",
    link: "https://github.com/anushkasingh272/ZENVYRA",
    status: "Live",
  },
  {
    title: "QuickMed",
    subtitle: "Disease Detection System",
    period: "2025",
    tech: ["Python", "ML", "Flask", "Google Maps API"],
    desc: "ML-based disease prediction system that identifies potential illnesses from user-reported symptoms with high accuracy.",
    highlights: [
      "Symptom-based disease classification",
      "Nearby hospitals via Maps API",
      "Flask web interface",
    ],
    visual: "medical",
    gradient: "linear-gradient(135deg, #0a1f1a 0%, #0f3d35 50%, #0a1f1a 100%)",
    accentColor: "#10b981",
    link: "#",
    status: "Completed",
  },
  {
    title: "PulseAI",
    subtitle: "Stroke Risk Prediction System",
    period: "2025",
    tech: ["Python", "Scikit-learn", "Pandas", "Jupyter"],
    desc: "ML-based stroke risk prediction system that analyzes health parameters to detect potential stroke risk and support preventive care.",
    highlights: [
      "Multi-feature health analysis",
      "High recall classification models",
      "Preventive care recommendations",
    ],
    visual: "pulse",
    gradient: "linear-gradient(135deg, #0a1f15 0%, #14532d 50%, #0a1f15 100%)",
    accentColor: "#22c55e",
    link: "https://github.com/anushkasingh272/PulseAI",
    status: "Completed",
  },
  {
    title: "DigitAI",
    subtitle: "Handwritten Digit Recognition",
    period: "2025",
    tech: ["Python", "TensorFlow", "Keras", "CNN"],
    desc: "CNN-based handwritten digit recognition system trained on MNIST dataset achieving ~90% accuracy with deep learning fundamentals.",
    highlights: [
      "Convolutional Neural Network",
      "~99% accuracy on MNIST",
      "Dropout & batch normalization",
    ],
    visual: "neural",
    gradient: "linear-gradient(135deg, #0a142d 0%, #1e3a8a 50%, #0a142d 100%)",
    accentColor: "#38bdf8",
    link: "https://github.com/anushkasingh272/DigitAI",
    status: "Completed",
  },
  {
    title: "Titanic",
    subtitle: "Survival Prediction ML Model",
    period: "2024",
    tech: ["Python", "Pandas", "Scikit-learn", "Matplotlib"],
    desc: "Classic ML project predicting passenger survival using feature engineering and multiple classification algorithms.",
    highlights: [
      "Exhaustive Exploratory Data Analysis",
      "Feature engineering & cleaning",
      "Logistic Regression & Random Forest",
    ],
    visual: "data",
    gradient: "linear-gradient(135deg, #0a1f24 0%, #155e75 50%, #0a1f24 100%)",
    accentColor: "#06b6d4",
    link: "https://github.com/anushkasingh272/Titanic-machine-kearning",
    status: "Completed",
  },
  {
    title: "NLP-Learning",
    subtitle: "Natural Language Processing",
    period: "2024",
    tech: ["Python", "NLTK", "SpaCy", "Jupyter"],
    desc: "Hands-on NLP experiments covering text preprocessing, tokenization, sentiment analysis and word embeddings.",
    highlights: [
      "Tokenization, stemming, lemmatization",
      "TF-IDF & word embeddings",
      "Sentiment analysis pipelines",
    ],
    visual: "nlp",
    gradient: "linear-gradient(135deg, #1f0a18 0%, #831843 50%, #1f0a18 100%)",
    accentColor: "#ec4899",
    link: "https://github.com/anushkasingh272/NLP-Learning",
    status: "Ongoing",
  },
];

// ============== SVG VISUALS ==============
const VisualArt = ({ type, color }) => {
  const visuals = {
    interview: (
      <svg viewBox="0 0 400 225" className={styles.svgArt}>
        <defs>
          <radialGradient id="faceGlow">
            <stop offset="0%" stopColor={color} stopOpacity="0.5" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="200" cy="112" r="90" fill="url(#faceGlow)" />
        <circle cx="200" cy="100" r="55" fill="none" stroke={color} strokeWidth="1.5" opacity="0.8" />
        <line x1="145" y1="80" x2="255" y2="80" stroke={color} strokeWidth="1" opacity="0.4" strokeDasharray="3 3" />
        <line x1="135" y1="100" x2="265" y2="100" stroke={color} strokeWidth="1" opacity="0.6" strokeDasharray="3 3" />
        <line x1="145" y1="120" x2="255" y2="120" stroke={color} strokeWidth="1" opacity="0.4" strokeDasharray="3 3" />
        <circle cx="180" cy="95" r="3" fill={color} />
        <circle cx="220" cy="95" r="3" fill={color} />
        <path d="M 180 115 Q 200 130 220 115" stroke={color} strokeWidth="2" fill="none" />
        <path d="M 130 60 L 130 75 M 130 60 L 145 60" stroke={color} strokeWidth="2" />
        <path d="M 270 60 L 270 75 M 270 60 L 255 60" stroke={color} strokeWidth="2" />
        <path d="M 130 165 L 130 150 M 130 165 L 145 165" stroke={color} strokeWidth="2" />
        <path d="M 270 165 L 270 150 M 270 165 L 255 165" stroke={color} strokeWidth="2" />
      </svg>
    ),
    zenvyra: (
      <svg viewBox="0 0 400 225" className={styles.svgArt}>
        <polygon points="200,70 240,90 240,135 200,155 160,135 160,90" fill="none" stroke={color} strokeWidth="2" />
        <polygon points="200,85 225,98 225,127 200,140 175,127 175,98" fill={color} opacity="0.15" />
        <text x="200" y="125" textAnchor="middle" fill={color} fontSize="28" fontWeight="700" fontFamily="Georgia">Z</text>
        <circle cx="80" cy="60" r="6" fill={color} />
        <circle cx="320" cy="60" r="6" fill={color} />
        <circle cx="60" cy="165" r="6" fill={color} />
        <circle cx="340" cy="165" r="6" fill={color} />
        <line x1="80" y1="60" x2="170" y2="92" stroke={color} strokeWidth="1" opacity="0.5" />
        <line x1="320" y1="60" x2="230" y2="92" stroke={color} strokeWidth="1" opacity="0.5" />
        <line x1="60" y1="165" x2="165" y2="135" stroke={color} strokeWidth="1" opacity="0.5" />
        <line x1="340" y1="165" x2="235" y2="135" stroke={color} strokeWidth="1" opacity="0.5" />
      </svg>
    ),
    medical: (
      <svg viewBox="0 0 400 225" className={styles.svgArt}>
        <rect x="180" y="60" width="40" height="105" rx="4" fill={color} opacity="0.9" />
        <rect x="150" y="90" width="100" height="40" rx="4" fill={color} opacity="0.9" />
        <path d="M 80 100 Q 60 130 80 160 Q 100 170 110 160" stroke={color} strokeWidth="2.5" fill="none" opacity="0.6" />
        <circle cx="115" cy="158" r="6" fill="none" stroke={color} strokeWidth="2" opacity="0.6" />
        <polyline points="40,200 80,200 90,185 100,215 110,180 120,200 160,200" fill="none" stroke={color} strokeWidth="1.5" opacity="0.7" />
        <path d="M 320 80 Q 320 95 332 105 Q 344 95 344 80 A 12 12 0 0 0 320 80 Z" fill={color} opacity="0.7" />
      </svg>
    ),
    pulse: (
      <svg viewBox="0 0 400 225" className={styles.svgArt}>
        <path d="M 200 160 C 200 160 140 130 140 95 C 140 75 155 65 170 65 C 185 65 200 80 200 80 C 200 80 215 65 230 65 C 245 65 260 75 260 95 C 260 130 200 160 200 160 Z" fill="none" stroke={color} strokeWidth="2.5" opacity="0.9" />
        <path d="M 200 150 C 200 150 150 125 150 95 C 150 80 162 73 173 73 C 185 73 200 88 200 88 C 200 88 215 73 227 73 C 238 73 250 80 250 95 C 250 125 200 150 200 150 Z" fill={color} opacity="0.2" />
        <polyline points="50,112 130,112 145,90 160,130 175,80 190,140 205,100 220,112 360,112" fill="none" stroke={color} strokeWidth="2" opacity="0.85" />
      </svg>
    ),
    neural: (
      <svg viewBox="0 0 400 225" className={styles.svgArt}>
        {[60, 90, 120, 150, 180].map((cy, i) => (<circle key={`i${i}`} cx="60" cy={cy} r="6" fill={color} opacity="0.8" />))}
        {[55, 95, 135, 175].map((cy, i) => (<circle key={`h1${i}`} cx="160" cy={cy} r="7" fill={color} opacity="0.9" />))}
        {[55, 95, 135, 175].map((cy, i) => (<circle key={`h2${i}`} cx="240" cy={cy} r="7" fill={color} opacity="0.9" />))}
        {[80, 115, 150].map((cy, i) => (<circle key={`o${i}`} cx="340" cy={cy} r="8" fill={color} />))}
        {[60, 90, 120, 150, 180].map((y1, i) =>
          [55, 95, 135, 175].map((y2, j) => (<line key={`c1-${i}-${j}`} x1="60" y1={y1} x2="160" y2={y2} stroke={color} strokeWidth="0.4" opacity="0.3" />))
        )}
        {[55, 95, 135, 175].map((y1, i) =>
          [55, 95, 135, 175].map((y2, j) => (<line key={`c2-${i}-${j}`} x1="160" y1={y1} x2="240" y2={y2} stroke={color} strokeWidth="0.4" opacity="0.3" />))
        )}
        {[55, 95, 135, 175].map((y1, i) =>
          [80, 115, 150].map((y2, j) => (<line key={`c3-${i}-${j}`} x1="240" y1={y1} x2="340" y2={y2} stroke={color} strokeWidth="0.4" opacity="0.4" />))
        )}
      </svg>
    ),
    data: (
      <svg viewBox="0 0 400 225" className={styles.svgArt}>
        <path d="M 0 170 Q 50 160 100 170 T 200 170 T 300 170 T 400 170 L 400 225 L 0 225 Z" fill={color} opacity="0.2" />
        <path d="M 0 180 Q 50 170 100 180 T 200 180 T 300 180 T 400 180" fill="none" stroke={color} strokeWidth="1.5" opacity="0.6" />
        <path d="M 170 140 L 230 140 L 220 165 L 180 165 Z" fill={color} opacity="0.9" />
        <rect x="190" y="115" width="6" height="25" fill={color} opacity="0.9" />
        <rect x="204" y="120" width="6" height="20" fill={color} opacity="0.9" />
        <circle cx="60" cy="60" r="3" fill={color} opacity="0.8" />
        <circle cx="90" cy="80" r="3" fill={color} opacity="0.6" />
        <circle cx="320" cy="55" r="3" fill={color} opacity="0.6" />
        <circle cx="340" cy="80" r="3" fill={color} opacity="0.8" />
      </svg>
    ),
    nlp: (
      <svg viewBox="0 0 400 225" className={styles.svgArt}>
        <path d="M 50 60 Q 50 50 60 50 L 170 50 Q 180 50 180 60 L 180 95 Q 180 105 170 105 L 85 105 L 70 120 L 70 105 L 60 105 Q 50 105 50 95 Z" fill={color} opacity="0.2" stroke={color} strokeWidth="1.5" />
        <rect x="65" y="65" width="80" height="3" rx="1.5" fill={color} opacity="0.7" />
        <rect x="65" y="75" width="100" height="3" rx="1.5" fill={color} opacity="0.5" />
        <rect x="65" y="85" width="60" height="3" rx="1.5" fill={color} opacity="0.7" />
        <path d="M 220 130 Q 220 120 230 120 L 350 120 Q 360 120 360 130 L 360 175 Q 360 185 350 185 L 245 185 L 230 200 L 230 185 Q 220 185 220 175 Z" fill={color} opacity="0.3" stroke={color} strokeWidth="1.5" />
        <rect x="235" y="135" width="100" height="3" rx="1.5" fill={color} opacity="0.8" />
        <rect x="235" y="145" width="80" height="3" rx="1.5" fill={color} opacity="0.6" />
        <rect x="235" y="155" width="110" height="3" rx="1.5" fill={color} opacity="0.8" />
      </svg>
    ),
  };
  return visuals[type] || null;
};

// ============== PROJECT CARD ==============
function ProjectCard({ p, i }) {
  const cardRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // SUBTLE TILT (kam tilt)
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [3, -3]), {
    stiffness: 200,
    damping: 25,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-3, 3]), {
    stiffness: 200,
    damping: 25,
  });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.article
      ref={cardRef}
      className={styles.project}
      style={{
        "--accent": p.accentColor,
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay: (i % 2) * 0.1, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className={styles.borderGlow}></div>

      <div className={styles.visual} style={{ background: p.gradient }}>
        <div className={styles.visualNoise}></div>
        <div className={styles.visualGrid}></div>

        <div
          className={styles.spotlight}
          style={{
            background: `radial-gradient(300px circle at ${mousePos.x}px ${mousePos.y}px, ${p.accentColor}30, transparent 60%)`,
          }}
        ></div>

        <VisualArt type={p.visual} color={p.accentColor} />

        <div className={styles.visualStatus}>
          <span className={styles.statusDot}></span>
          {p.status}
        </div>

        <div className={styles.visualNum}>
          <span className={styles.numSlash}>/</span>
          {String(i + 1).padStart(2, "0")}
        </div>

        <div className={styles.visualCorner}>
          <span className={styles.cornerDot}></span>
          <span className={styles.cornerText}>PROJECT</span>
        </div>

        <div className={styles.visualFooter}>
          <span className={styles.footerLine}></span>
          {p.tech.slice(0, 3).join(" · ")}
        </div>

        <div className={styles.visualShine}></div>
        <div className={styles.visualVignette}></div>
      </div>

      <div className={styles.projectBody}>
        <div className={styles.projectHead}>
          <div className={styles.titleWrap}>
            <h3 className={styles.mainTitle}>
              {p.link && p.link !== "#" ? (
                <a href={p.link} target="_blank" rel="noopener noreferrer">
                  {p.title}
                  <span className={styles.arrow}>↗</span>
                </a>
              ) : (
                <>
                  {p.title}
                  <span className={styles.arrow}>↗</span>
                </>
              )}
            </h3>
            <p className={styles.subTitle}>{p.subtitle}</p>
          </div>
          <span className={styles.period}>{p.period}</span>
        </div>

        <p className={styles.desc}>{p.desc}</p>

        <ul className={styles.highlights}>
          {p.highlights.map((h) => (
            <li key={h}>
              <span className={styles.bullet}></span>
              {h}
            </li>
          ))}
        </ul>

        <div className={styles.tech}>
          {p.tech.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  return (
    <SectionWrapper id="projects" className={styles.projects}>
      <div className={styles.bgGlow} />
      <div className={styles.bgGlowTwo} />

      <div className={styles.container}>
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className={styles.label}></span>
          <h2 className={styles.title}>
            Selected <em>work</em> — built
            <br />
            with <span className={styles.highlight}>intent</span>.
          </h2>
        </motion.div>

        <div className={styles.list}>
          {projects.map((p, i) => (
            <ProjectCard key={p.title} p={p} i={i} />
          ))}
        </div>

        <motion.div
          className={styles.cta}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p>More projects on GitHub</p>
          <a
            href="https://github.com/anushkasingh272"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.githubBtn}
          >
            <span>View All on GitHub</span>
            <span className={styles.btnArrow}>→</span>
          </a>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}