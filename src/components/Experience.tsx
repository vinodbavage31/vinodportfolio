import { Briefcase, Calendar, MapPin } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const experiences = [
  {
    title: "AI Engineer",
    company: "Accelyzei Technologies Pvt. Ltd.",
    period: "Feb 2026 – Present",
    location: "Hyderabad, India · On-site",
    bullets: [
      "Developing AI-powered conversational systems using Large Language Models including GPT and open-source models.",
      "Building context-aware chatbots with multi-turn conversations and memory using LangChain.",
      "Designing AI Agents capable of autonomous decision-making, tool usage, and multi-step task execution.",
      "Building NLP pipelines for text classification, semantic search, entity extraction, and summarization using HuggingFace Transformers.",
      "Implementing Retrieval-Augmented Generation (RAG) architectures to improve response accuracy using domain knowledge.",
      "Engineering optimized prompt frameworks using advanced prompt engineering techniques.",
      "Developing production-ready AI APIs using FastAPI.",
    ],
    gradient: "from-primary to-accent",
    borderColor: "border-primary/20",
  },
  {
    title: "Data Science Intern",
    company: "Rubixe – AI Solutions Company",
    period: "May 2025 – Nov 2025",
    location: "Remote",
    bullets: [
      "Led development of predictive models for an ITSM Incident Prediction system using a 45K-record SQL dataset.",
      "Built classification models that achieved 96% accuracy and 0.89 AUC for high-priority incident prediction.",
      "Implemented machine learning pipelines including feature engineering, model training, and evaluation.",
      "Developed time-series models to forecast incident patterns.",
    ],
    gradient: "from-accent to-primary",
    borderColor: "border-accent/20",
  },
  {
    title: "AI / Machine Learning Engineer Intern",
    company: "Rooman Technologies",
    period: "Sep 2024 – Feb 2025",
    location: "Remote",
    bullets: [
      "Built machine learning models for predictive analytics tasks.",
      "Worked on data preprocessing, model training, and evaluation workflows.",
      "Gained hands-on experience in Python, SQL, and applied machine learning pipelines.",
    ],
    gradient: "from-primary to-accent",
    borderColor: "border-primary/20",
  },
];

const Experience = () => {
  const { ref, isVisible } = useScrollAnimation(0.1);

  return (
    <section id="experience" ref={ref} className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-accent/5 via-transparent to-primary/5" />
      <div className="absolute top-1/3 -left-40 w-80 h-80 bg-primary/10 rounded-full blur-[100px]" />
      <div className="absolute bottom-1/3 -right-40 w-80 h-80 bg-accent/10 rounded-full blur-[100px]" />

      <div className="section-container relative z-10">
        <div className={`section-header transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h2 className="section-title">Experience</h2>
        </div>

        <div className="max-w-4xl mx-auto space-y-8">
          {experiences.map((exp, index) => (
            <Card
              key={index}
              className={`glass-card-hover ${exp.borderColor} transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${(index + 1) * 150}ms` }}
            >
              <CardContent className="p-6 md:p-8">
                <div className="flex items-start gap-4">
                  <div className={`p-3 bg-gradient-to-br ${exp.gradient} rounded-xl shrink-0 shadow-lg`}>
                    <Briefcase className="h-5 w-5 text-primary-foreground" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold mb-1">{exp.title}</h3>
                    <p className="text-primary font-medium mb-2">{exp.company}</p>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-4">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5" />
                        {exp.period}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5" />
                        {exp.location}
                      </span>
                    </div>
                    <ul className="space-y-2">
                      {exp.bullets.map((bullet, i) => (
                        <li key={i} className="flex items-start gap-2 text-muted-foreground text-sm leading-relaxed">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0 mt-2" />
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
