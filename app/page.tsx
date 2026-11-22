import Hero from "@/Components/Hero";
import Navbar from "@/Components/Navbar";
import About from "@/Components/About";
import Skills from "@/Components/Skills";
import Experience from "@/Components/Experience";
import Projects from "@/Components/Projects";
import Education from "@/Components/Education";
import Contact from "@/Components/Contact";
import Footer from "@/Components/Footer";


export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
