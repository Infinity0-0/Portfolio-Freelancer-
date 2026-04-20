import { useEffect } from "react";
import Universe3D from "@/components/Universe3D";
import StarryBackground from "@/components/StarryBackground";
import ConstellationCursor from "@/components/ConstellationCursor";
import ThemeTransition from "@/components/ThemeTransition";
import Nav from "@/components/portfolio/Nav";
import SectionIndicator from "@/components/portfolio/SectionIndicator";
import Hero from "@/components/portfolio/Hero";
import About from "@/components/portfolio/About";
import Skills from "@/components/portfolio/Skills";
import Projects from "@/components/portfolio/Projects";
import Experience from "@/components/portfolio/Experience";
import Contact from "@/components/portfolio/Contact";
import Footer from "@/components/portfolio/Footer";

const Portfolio = () => {
  useEffect(() => {
    document.title = "Kartik Singh — Full-Stack Developer";
    const meta =
      document.querySelector('meta[name="description"]') || document.head.appendChild(document.createElement("meta"));
    meta.setAttribute("name", "description");
    meta.setAttribute(
      "content",
      "Kartik Singh — Full-Stack Developer specializing in Python, Django, FastAPI and React. Available for freelance work."
    );
  }, []);

  return (
    <main className="relative min-h-screen text-ink">
      <Universe3D />
      <StarryBackground />
      <ConstellationCursor />
      <ThemeTransition />
      <Nav />
      <SectionIndicator />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Contact />
      <Footer />
    </main>
  );
};

export default Portfolio;

