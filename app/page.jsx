"use client";

import VideoHero from "../components/VideoHero";
import About from "../components/About";
import Skills from "../components/Skills";
import Projects from "../components/Projects";
import Achievements from "../components/Achievements";
import Contact from "../components/Contact";
import Chatbot from "../components/Chatbot";
import CustomCursor from "../components/CustomCursor";

export default function Home() {
  function handleScrollNext() {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <>
      <CustomCursor />
      <main>
        <VideoHero
          videoSrc="/hero-video.mp4"
          firstName="Anushka"
          lastName="Singh"
          role="Software Developer"
          roleDetail="Building with Python, ML & AI — open to internship opportunities."
          onScrollNext={handleScrollNext}
        />
        <About />
        <Skills />
        <Projects />
        <Achievements />
        <Contact />
        <Chatbot />
      </main>
    </>
  );
}