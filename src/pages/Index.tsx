import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import CurrentlyWorkingOn from "@/components/CurrentlyWorkingOn";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Initiatives from "@/components/Initiatives";
import Certifications from "@/components/Certifications";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import AIBackground from "@/components/AIBackground";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground relative">
      <AIBackground />
      <Navigation />
      <main>
        <Hero />
        <About />
        <CurrentlyWorkingOn />
        <Experience />
        <Skills />
        <Projects />
        <Initiatives />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
