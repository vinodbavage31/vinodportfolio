import { lazy, Suspense } from "react";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import AIBackground from "@/components/AIBackground";
import AIAssistant from "@/components/AIAssistant";

// Lazy load below-fold sections
const About = lazy(() => import("@/components/About"));
const CurrentlyWorkingOn = lazy(() => import("@/components/CurrentlyWorkingOn"));
const Experience = lazy(() => import("@/components/Experience"));
const Skills = lazy(() => import("@/components/Skills"));
const Projects = lazy(() => import("@/components/Projects"));
const Initiatives = lazy(() => import("@/components/Initiatives"));
const Certifications = lazy(() => import("@/components/Certifications"));
const Contact = lazy(() => import("@/components/Contact"));
const Footer = lazy(() => import("@/components/Footer"));

const SectionFallback = () => (
  <div className="min-h-[200px]" />
);

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground relative">
      <AIBackground />
      <Navigation />
      <main>
        <Hero />
        <Suspense fallback={<SectionFallback />}>
          <About />
          <CurrentlyWorkingOn />
          <Experience />
          <Skills />
          <Projects />
          <Initiatives />
          <Certifications />
          <Contact />
        </Suspense>
      </main>
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
      <AIAssistant />
    </div>
  );
};

export default Index;
