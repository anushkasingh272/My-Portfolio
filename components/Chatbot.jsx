"use client";

import { useState, useRef, useEffect } from "react";
import styles from "./Chatbot.module.css";

const KNOWLEDGE = {
  greetings: ["Hi! I'm Anushka's AI assistant 🤖 Ask me anything about her skills, projects, or experience!"],
  
  qa: [
    { keys: ["name", "who", "who are you", "about anushka"], a: "She's Anushka Singh, a B.Tech Computer Science student at Dr. A.P.J. Abdul Kalam Technical University, passionate about AI, ML, and software development." },
    { keys: ["education", "study", "college", "university", "cgpa"], a: "Anushka is pursuing B.Tech in Computer Science at Dr. A.P.J. Abdul Kalam Technical University (Expected 2027) with a CGPA of 7.7/10. She scored 89.15% in ISC and 91.05% in ICSE from Chintels School." },
    { keys: ["skill", "tech", "language", "programming"], a: "She works with Python, C++, Java, C#, SQL. Specializes in Machine Learning with NumPy, Pandas, Matplotlib, OpenCV, and Scikit-learn. Also Flask, REST APIs, Git, and MySQL." },
    { keys: ["ml", "machine learning", "ai"], a: "Anushka is deeply into Machine Learning! She's built AI-driven emotion detection systems using OpenCV and ML classifiers, plus disease prediction systems using classification algorithms. Libraries: NumPy, Pandas, Matplotlib, Scikit-learn." },
    { keys: ["project", "work", "built"], a: "Her standout projects include: (1) AI Interview Behaviour & Emotion Analyzer — real-time emotion detection using OpenCV + ML, and (2) QuickMed — ML disease detection system with Google Maps API integration for nearby hospitals." },
    { keys: ["quickmed", "disease", "medical"], a: "QuickMed is an ML-based disease prediction system that identifies illnesses from user-reported symptoms using classification algorithms. It integrates Google Maps API to recommend nearby hospitals & pharmacies in real-time." },
    { keys: ["interview", "emotion", "opencv"], a: "The AI Interview Behaviour & Emotion Analyzer uses OpenCV + ML classifiers to analyze candidate confidence, stress, and engagement in real-time during mock interviews — with automated feedback reports." },
    { keys: ["contact", "reach", "email", "hire"], a: "📧 anushkasingh02212@gmail.com | 📱 +91-6387603187 | 💼 LinkedIn: anushka-singh-65b95833a | 🐙 GitHub: anushkasingh2726" },
    { keys: ["github"], a: "Check out her GitHub: github.com/anushkasingh2726 — all her projects and code live there!" },
    { keys: ["linkedin"], a: "Find her on LinkedIn: linkedin.com/in/anushka-singh-65b95833a" },
    { keys: ["leetcode", "dsa", "problem"], a: "She maintained a 100-Day LeetCode Streak and solved 150+ problems, building strong DSA foundations across Arrays, Strings, Linked Lists, Stacks, and Queues." },
    { keys: ["achievement", "award", "hackathon"], a: "🏆 HackerRank Certified Python Programmer & Problem Solver, 🎯 Selected for SIH Internal Round, ✅ 150+ LeetCode problems solved in 100 days." },
    { keys: ["certification", "course"], a: "She holds certifications in Machine Learning (Udemy), AWS Solutions Architecture (Forage), Accenture UK Tech Intro, Python & C++ (Infosys Springboard), HTML5/CSS3, and TCS ION IT Primer." },
    { keys: ["internship", "job", "opportunity", "available"], a: "Yes! Anushka is actively seeking internship opportunities in Software Development, ML/AI, and Data Science. Reach out via email or LinkedIn!" },
    { keys: ["location", "where", "based"], a: "She's based in Uttar Pradesh, India — open to remote and on-site opportunities." },
    { keys: ["resume", "cv"], a: "You can request her detailed resume via email at anushkasingh02212@gmail.com" },
  ],
  
  fallback: "Great question! Try asking about her skills, projects, education, achievements, or how to contact her. You can also ask about specific tech like ML, Python, or OpenCV!",
};

function getAnswer(question) {
  const q = question.toLowerCase().trim();
  if (!q) return null;
  if (q.match(/^(hi|hello|hey|namaste)/)) return KNOWLEDGE.greetings[0];

  for (const item of KNOWLEDGE.qa) {
    if (item.keys.some((k) => q.includes(k))) return item.a;
  }
  return KNOWLEDGE.fallback;
}

function speak(text) {
  if (typeof window === "undefined" || !window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text.replace(/[📧📱💼🐙🏆🎯✅🤖]/g, ""));
  utter.rate = 1.0;
  utter.pitch = 1.1;
  utter.volume = 0.9;
  const voices = window.speechSynthesis.getVoices();
  const fem = voices.find(v => v.name.toLowerCase().includes("female") || v.name.includes("Samantha") || v.name.includes("Zira"));
  if (fem) utter.voice = fem;
  window.speechSynthesis.speak(utter);
}

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { from: "bot", text: "Hi! I'm Anushka's AI assistant 🤖 Ask me anything about her skills, projects, or experience!" },
  ]);
  const [input, setInput] = useState("");
  const [listening, setListening] = useState(false);
  const [voiceOn, setVoiceOn] = useState(true);
  const messagesEndRef = useRef(null);
  const recognitionRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) return;
    const recog = new SR();
    recog.continuous = false;
    recog.lang = "en-US";
    recog.interimResults = false;
    recog.onresult = (e) => {
      const transcript = e.results[0][0].transcript;
      setInput(transcript);
      setTimeout(() => handleSend(transcript), 200);
    };
    recog.onend = () => setListening(false);
    recog.onerror = () => setListening(false);
    recognitionRef.current = recog;
  }, []);

  function handleSend(textOverride) {
    const text = (textOverride || input).trim();
    if (!text) return;

    setMessages((m) => [...m, { from: "user", text }]);
    setInput("");

    setTimeout(() => {
      const ans = getAnswer(text);
      setMessages((m) => [...m, { from: "bot", text: ans }]);
      if (voiceOn) speak(ans);
    }, 400);
  }

  function startListening() {
    if (!recognitionRef.current) {
      alert("Voice recognition not supported in this browser");
      return;
    }
    setListening(true);
    recognitionRef.current.start();
  }

  function toggleVoice() {
    setVoiceOn((v) => {
      if (v) window.speechSynthesis?.cancel();
      return !v;
    });
  }

  return (
    <>
      {!open && (
        <button className={styles.fab} onClick={() => setOpen(true)} aria-label="Open chat">
          <span className={styles.fabPulse} />
          <span className={styles.fabIcon}>💬</span>
        </button>
      )}

      {open && (
        <div className={styles.chatWindow}>
          <div className={styles.header}>
            <div className={styles.headerInfo}>
              <div className={styles.avatar}>AS</div>
              <div>
                <div className={styles.headerTitle}>Anushka's AI</div>
                <div className={styles.headerStatus}>
                  <span className={styles.statusDot} /> Online
                </div>
              </div>
            </div>
            <div className={styles.headerActions}>
              <button onClick={toggleVoice} className={styles.iconBtn} aria-label="Toggle voice">
                {voiceOn ? "🔊" : "🔇"}
              </button>
              <button onClick={() => setOpen(false)} className={styles.iconBtn} aria-label="Close">✕</button>
            </div>
          </div>

          <div className={styles.messages}>
            {messages.map((m, i) => (
              <div key={i} className={`${styles.msg} ${m.from === "user" ? styles.user : styles.bot}`}>
                {m.text}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <div className={styles.suggestions}>
            {["Skills?", "Projects?", "Contact?", "ML experience?"].map((s) => (
              <button key={s} onClick={() => handleSend(s)} className={styles.suggestion}>
                {s}
              </button>
            ))}
          </div>

          <form
            className={styles.inputRow}
            onSubmit={(e) => { e.preventDefault(); handleSend(); }}
          >
            <input
              type="text"
              placeholder="Ask anything..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className={styles.input}
            />
            <button
              type="button"
              onClick={startListening}
              className={`${styles.micBtn} ${listening ? styles.listening : ""}`}
              aria-label="Voice input"
            >
              🎤
            </button>
            <button type="submit" className={styles.sendBtn} aria-label="Send">
              ➤
            </button>
          </form>
        </div>
      )}
    </>
  );
}