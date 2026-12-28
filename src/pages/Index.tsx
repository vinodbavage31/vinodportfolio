import { lazy, Suspense } from "react";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";

const About = lazy(() => import("@/components/About"));
const Experience = lazy(() => import("@/components/Experience"));
const Skills = lazy(() => import("@/components/Skills"));
const FounderStudio = lazy(() => import("@/components/FounderStudio"));
const Projects = lazy(() => import("@/components/Projects"));
const Certifications = lazy(() => import("@/components/Certifications"));
const Contact = lazy(() => import("@/components/Contact"));
const Footer = lazy(() => import("@/components/Footer"));
const AIAssistant = lazy(() => import("@/components/AIAssistant"));

const SectionFallback = () => <div className="min-h-[160px]" aria-hidden="true" />;

const Index = () => (
  <div className="min-h-screen bg-background text-foreground">
    <Navigation />
    <main>
      <Hero />
      <Suspense fallback={<SectionFallback />}>
        <About />
        <Experience />
        <Skills />
        <FounderStudio />
        <Projects />
        <Certifications />
        <Contact />
      </Suspense>
    </main>
    <Suspense fallback={null}>
      <Footer />
      <AIAssistant />
    </Suspense>
  </div>
);

export default Index;