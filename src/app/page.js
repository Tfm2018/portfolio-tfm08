import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Experience from "./components/Experience";

export default function Home() {
  return (
    <div>
      <Navbar />

      {/* Section Hero */}
      <section id="hero">
        <Hero />
      </section>

      {/* Section Compétences */}
      <section id="skills">
        <Skills />
      </section>

      {/* Section Expériences professionnelles */}
      <section id="experience">
        <Experience />
      </section>

      {/* Section Projets */}
      <section id="projects">
        <Projects />
      </section>

      {/* Section Formation */}
      <section id="education">
        <Education />
      </section>

      {/* Section Contact */}
      <section id="contact">
        <Contact />
      </section>
    </div>
  );
}

