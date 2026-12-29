import { ArrowUpRight, BriefcaseBusiness, CalendarDays, MapPin } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const currentResponsibilities = [
  "Building enterprise AI applications using frontier LLMs and AWS Bedrock.",
  "Designing Agentic RAG systems, including document ingestion, indexing, retrieval and context-aware generation.",
  "Developing AI agents and multi-step workflow automation.",
  "Working with PostgreSQL and vector-based retrieval systems.",
  "Implementing LLM evaluation and observability to improve quality, reliability, latency and cost.",
  "Contributing to AI architecture, deployment workflows and scalable application infrastructure.",
];

const earlierRoles = [
  { title: "Data Science Intern", company: "Rubixe – AI Solutions Company", period: "May 2025 – Nov 2025" },
  { title: "AI / Machine Learning Engineer Intern", company: "Rooman Technologies", period: "Sep 2024 – Feb 2025" },
];

const Experience = () => {
  const { ref, isVisible } = useScrollAnimation(0.1);

  return (
    <section id="experience" ref={ref} className="section-padding section-divider">
      <div className="section-container">
        <div className={`section-intro reveal ${isVisible ? "is-visible" : ""}`}>
          <p className="eyebrow">THE WORK</p>
          <h2 className="section-heading">Experience</h2>
        </div>

        <div className="experience-layout">
          <article className={`experience-feature reveal ${isVisible ? "is-visible" : ""}`}>
            <div className="experience-mark"><BriefcaseBusiness className="h-5 w-5" aria-hidden="true" /></div>
            <div>
              <p className="eyebrow">CURRENT ROLE</p>
              <h3 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">AI Engineer</h3>
              <p className="mt-2 text-lg text-primary">Accelyzei Technologies Pvt. Ltd.</p>
              <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-2"><CalendarDays className="h-4 w-4" aria-hidden="true" />Feb 2026 – Present</span>
                <span className="inline-flex items-center gap-2"><MapPin className="h-4 w-4" aria-hidden="true" />Hyderabad, India · On-site</span>
              </div>
              <ul className="mt-8 grid gap-x-8 gap-y-4 md:grid-cols-2">
                {currentResponsibilities.map((item) => (
                  <li key={item} className="experience-point"><span aria-hidden="true" />{item}</li>
                ))}
              </ul>
            </div>
          </article>

          <aside className="earlier-roles" aria-label="Earlier experience">
            <p className="eyebrow">BEFORE THAT</p>
            {earlierRoles.map((role) => (
              <article key={role.company} className="earlier-role">
                <h3 className="font-medium text-foreground">{role.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{role.company}</p>
                <p className="mt-2 text-xs text-muted-foreground">{role.period}</p>
              </article>
            ))}
            <a href="#projects" className="about-rail-link mt-2">
              See applied work <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default Experience;
