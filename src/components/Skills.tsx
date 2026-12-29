import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Activity, Bot, CloudCog, Code2, Database, LineChart } from "lucide-react";

const skillCategories = [
  {
    title: "AI Engineering",
    icon: Bot,
    skills: ["Large Language Models", "Agentic AI", "RAG", "AI Agents", "Prompt Engineering", "NLP", "LangChain", "HuggingFace Transformers", "FastAPI"],
  },
  {
    title: "AI Evaluation & Observability",
    icon: Activity,
    skills: ["LLM Evaluation", "AI Observability", "Retrieval Quality", "Latency Optimization", "Cost Optimization"],
  },
  {
    title: "Cloud & Deployment",
    icon: CloudCog,
    skills: ["AWS", "Amazon Bedrock", "Production Deployment Workflows"],
  },
  {
    title: "Data & Backend",
    icon: Database,
    skills: ["Python", "FastAPI", "PostgreSQL", "Vector Databases", "SQL", "MySQL", "Supabase", "Firebase", "REST APIs"],
  },
  {
    title: "Machine Learning",
    icon: LineChart,
    skills: ["Scikit-learn", "XGBoost", "Supervised Learning", "Unsupervised Learning", "Classification", "Regression", "Forecasting", "Feature Engineering", "Model Evaluation", "TensorFlow", "Keras", "CNNs", "Computer Vision"],
  },
  {
    title: "Web Development",
    icon: Code2,
    skills: ["React", "Vite", "Node.js", "JavaScript", "TypeScript", "Tailwind CSS", "Responsive UI/UX"],
  },
];

const Skills = () => {
  const { ref, isVisible } = useScrollAnimation(0.06);

  return (
    <section id="skills" ref={ref} className="section-padding section-divider">
      <div className="section-container">
        <div className={`section-intro reveal ${isVisible ? "is-visible" : ""}`}>
          <p className="eyebrow">TOOLS & PRACTICE</p>
          <h2 className="section-heading">Skills & Expertise</h2>
          <p className="section-lede">A practical toolkit across AI engineering, applied machine learning and product development.</p>
        </div>

        <div className="skills-grid">
          {skillCategories.map(({ title, icon: Icon, skills }, index) => (
            <article key={title} className={`skill-block reveal ${isVisible ? "is-visible" : ""}`} style={{ transitionDelay: `${index * 55}ms` }}>
              <div className="skill-block-heading">
                <span className="skill-icon"><Icon className="h-[18px] w-[18px]" aria-hidden="true" /></span>
                <h3>{title}</h3>
              </div>
              <ul className="skill-list">
                {skills.map((skill) => <li key={skill}>{skill}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
