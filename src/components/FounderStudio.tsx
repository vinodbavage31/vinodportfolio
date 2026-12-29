import { ArrowUpRight, BriefcaseBusiness, Code2, Lightbulb, Sparkles } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const focusAreas = [
  { label: "AI Systems", icon: Sparkles },
  { label: "Web Development", icon: Code2 },
  { label: "Digital Products", icon: Lightbulb },
  { label: "Technology Solutions", icon: BriefcaseBusiness },
];

const FounderStudio = () => {
  const { ref, isVisible } = useScrollAnimation(0.08);

  return (
    <section ref={ref} className="section-padding studio-section">
      <div className="section-container">
        <div className={`studio-panel reveal ${isVisible ? "is-visible" : ""}`}>
          <div className="studio-copy">
            <p className="eyebrow">INDEPENDENTLY BUILDING</p>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-6xl">VinTech <span className="text-primary">Solutions</span></h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
              Building digital products that turn ideas into working technology.
            </p>
            <a href="mailto:bavagevinod604@gmail.com?subject=Start%20a%20project" className="studio-cta">
              Start a Project <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
          <ul className="studio-focus" aria-label="VinTech Solutions focus areas">
            {focusAreas.map(({ label, icon: Icon }, index) => (
              <li key={label}>
                <span className="studio-index">0{index + 1}</span>
                <Icon className="h-[18px] w-[18px] text-primary" aria-hidden="true" />
                <span>{label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default FounderStudio;