import Hero from "@/Components/Hero";
import About from "@/Components/About";
import Skills from "@/Components/Skills";
import Experience from "@/Components/Experience";
import Projects from "@/Components/Projects";
import Education from "@/Components/Education";
import Contact from "@/Components/Contact";
import HelloLoader from "@/Components/HelloLoader";
import { EngineeringApproach, PortfolioStats } from "@/Components/Hero";

export default function Home() {
  return (
    <div className="reference-home">
      <HelloLoader />
      <noscript><style>{".hello-loader{display:none}"}</style></noscript>
      <main>
        <Hero />
        <About />
        <PortfolioStats />
        <EngineeringApproach />
        <div className="og">
          <Experience />
          <Projects />
          <Skills />
        </div>
        <Education />
      </main>
      <Contact />
    </div>
  );
}
