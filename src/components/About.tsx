import { ArrowUpRight, MapPin, Building2, Sparkles } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const About = () => {
  const { ref, isVisible } = useScrollAnimation(0.08);

  return (
    <section id="about" ref={ref} className="section-padding section-divider">
      <div className="section-container">
        <div className={`editorial-grid reveal ${isVisible ? "is-visible" : ""}`}>
          <div>
            <p className="eyebrow mb-4">A LITTLE CONTEXT</p>
            <h2 className="section-heading max-w-sm">Engineering that meets real life.</h2>
            <div className="mt-8 space-y-5 text-base leading-relaxed text-muted-foreground md:text-lg">
              <p>
                I'm an AI Engineer at Accelyzei Technologies, focused on building and scaling enterprise-grade AI applications. My work revolves around frontier LLMs, Agentic AI and Retrieval-Augmented Generation (RAG), turning emerging AI capabilities into reliable, practical solutions.
              </p>
              <p>
                I work across the AI engineering lifecycle, from ingestion and retrieval pipelines to evaluation, observability and deployment.
              </p>
              <p>
                Beyond my professional work, I'm building VinTech Solutions and developing digital products, client platforms and experimental ideas. I enjoy combining AI, engineering and thoughtful design to create technology that solves real problems.
              </p>
              <p>Outside engineering, I livestream and play games on YouTube.</p>
            </div>
          </div>

          <aside className="about-rail" aria-label="Professional details">
            <div className="about-detail">
              <MapPin className="h-5 w-5 text-primary" aria-hidden="true" />
              <div><p className="eyebrow">BASED IN</p><p className="mt-1 text-foreground">Hyderabad, Telangana, India</p></div>
            </div>
            <div className="about-detail">
              <Building2 className="h-5 w-5 text-primary" aria-hidden="true" />
              <div><p className="eyebrow">CURRENT ROLE</p><p className="mt-1 text-foreground">AI Engineer · Accelyzei Technologies</p></div>
            </div>
            <div className="about-detail">
              <Sparkles className="h-5 w-5 text-primary" aria-hidden="true" />
              <div><p className="eyebrow">BUILDING</p><p className="mt-1 text-foreground">VinTech Solutions</p></div>
            </div>
            <a href="#projects" className="about-rail-link">
              See what I’m building <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default About;