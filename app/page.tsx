import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Navebar from "@/components/Navbar";
import Contact from "@/components/Contact";
import About from "@/components/About";
import Skills from "@/components/Skills";

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Skills />  
      <Projects />
      <Navebar />
      <Contact />
    </main>
  );
}
