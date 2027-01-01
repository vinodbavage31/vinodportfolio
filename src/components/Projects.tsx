import { useState } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, Github, Globe2, Layers3 } from "lucide-react";
import { Link } from "react-router-dom";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

type Project = {
  title: string;
  category: string;
  description: string;
  kind: "itsm" | "rice" | "school" | "fintech" | "career" | "food" | "queue" | "game" | "housing" | "mobility";
  tags?: string[];
  detailsLink?: string;
  liveDemo?: string;
  github?: string;
};

const featuredProjects: Project[] = [
  {
    title: "ABC TECH — ITSM Incident Analysis & Prediction",
    category: "AI SYSTEMS · PREDICTIVE ANALYTICS",
    description: "End-to-end ML pipeline analyzing 45K+ ITSM records to predict high-priority incidents and identify risky change requests.",
    kind: "itsm",
    tags: ["Python", "XGBoost", "SQL", "SMOTE", "Scikit-learn"],
    detailsLink: "/abc-tech-itsm",
    liveDemo: "https://proactive-it-insight.lovable.app",
    github: "https://github.com/vinodbavage31/ABC-TECH-PROJECT",
  },
  {
    title: "Rice Leaf Disease Detection",
    category: "COMPUTER VISION · DEEP LEARNING",
    description: "A deep-learning image classification system designed to identify rice leaf diseases and support earlier intervention.",
    kind: "rice",
    tags: ["TensorFlow", "Keras", "CNN", "Python", "Computer Vision"],
    detailsLink: "/rice-leaf-detection",
    liveDemo: "https://riceleafdetection.lovable.app/",
    github: "https://github.com/vinodbavage31/RiceLeaf-disease-detection",
  },
  {
    title: "Matrubharati — School Management Platform",
    category: "EDUCATION TECHNOLOGY · FULL-STACK WEB APPLICATION",
    description: "A school management platform designed to digitize administrative operations and improve communication between schools, teachers, students and parents through centralized management and role-based access.",
    kind: "school",
    liveDemo: "https://matrubharati.vercel.app/",
  },
  {
    title: "Chit Fund Management System",
    category: "FINTECH · BUSINESS MANAGEMENT PLATFORM",
    description: "A digital management platform designed to simplify chit fund operations and provide an organized, centralized system for managing member information and financial activities.",
    kind: "fintech",
    liveDemo: "https://rajole.vercel.app/",
  },
  {
    title: "Launch My Career",
    category: "CAREER PLATFORM",
    description: "A platform dedicated to helping aspiring professionals break into the IT industry by providing practical guidance, career insights, and resources to build job-ready skills.",
    kind: "career",
    liveDemo: "https://launchmycareer.vercel.app/",
  },
  {
    title: "Namma Ruchi — Food Discovery Platform",
    category: "STARTUP CONCEPT · FOODTECH",
    description: "An experimental food discovery platform focused on tier-3 cities, helping users explore local food options while improving the digital visibility of local food businesses.",
    kind: "food",
    liveDemo: "https://namma-ruchi-express.vercel.app/",
  },
];

const archiveProjects: Project[] = [
  {
    title: "SmartQ — Mobile App",
    category: "MOBILE · QUEUE MANAGEMENT",
    description: "A modern queue management system that lets users join queues via a mobile app, skipping the physical line — reducing wait time and standing stress.",
    kind: "queue",
    tags: ["React Native", "Mobile", "Real-time", "UX"],
    liveDemo: "https://smart-queue-connect.vercel.app/",
  },
  {
    title: "Game Winner Prediction",
    category: "MACHINE LEARNING",
    description: "Predictive analytics project exploring PUBG game outcomes using historical data.",
    kind: "game",
    tags: ["Python", "Scikit-learn", "Pandas", "Data Analysis"],
    github: "https://github.com/vinodbavage31/PUBG-GameWinnerPred",
  },
  {
    title: "House Price Prediction",
    category: "MACHINE LEARNING",
    description: "A real-estate price prediction model using regression techniques and feature engineering.",
    kind: "housing",
    tags: ["Python", "Regression", "Feature Engineering"],
    github: "https://github.com/vinodbavage31/House-price-pred",
  },
  {
    title: "Bike Rental Analysis",
    category: "DATA ANALYSIS · FORECASTING",
    description: "Analysis and prediction of bike rental trends using temporal patterns and environmental factors.",
    kind: "mobility",
    tags: ["Python", "Time Series", "Pandas", "Visualization"],
    github: "https://github.com/vinodbavage31/bike-rental",
  },
];

const ProjectPreview = ({ kind, category }: { kind: Project["kind"]; category: string }) => (
  <div className={`project-preview preview-${kind}`} aria-hidden="true">
    <div className="preview-window">
      <div className="preview-topbar"><span /><span /><span /><i /></div>
      <div className="preview-content">
        <div className="preview-sidebar"><b /><b /><b /><b /><b /></div>
        <div className="preview-workspace">
          <span className="preview-label">{category}</span>
          {kind === "itsm" || kind === "housing" || kind === "mobility" ? (
            <div className="preview-chart"><i /><i /><i /><i /><i /><i /><i /><i /></div>
          ) : kind === "rice" || kind === "food" ? (
            <div className="preview-tiles"><i /><i /><i /><i /></div>
          ) : kind === "school" || kind === "career" ? (
            <div className="preview-list"><i /><i /><i /><i /></div>
          ) : kind === "fintech" || kind === "game" ? (
            <div className="preview-columns"><i /><i /><i /></div>
          ) : (
            <div className="preview-route"><i /><i /><i /><i /></div>
          )}
        </div>
      </div>
    </div>
  </div>
);

const Projects = () => {
  const { ref, isVisible } = useScrollAnimation(0.06);
  const [showArchive, setShowArchive] = useState(false);
  const projects = showArchive ? [...featuredProjects, ...archiveProjects] : featuredProjects;

  return (
    <section id="projects" ref={ref} className="section-padding section-divider">
      <div className="section-container">
        <div className={`section-intro reveal ${isVisible ? "is-visible" : ""}`}>
          <p className="eyebrow">SELECTED WORK</p>
          <h2 className="section-heading">Projects</h2>
          <p className="section-lede">A selection of ideas, experiments and practical software—built around problems worth solving.</p>
        </div>

        <div className="project-grid">
          {projects.map((project, index) => (
            <article key={project.title} className={`project-card reveal ${isVisible ? "is-visible" : ""} ${index < 2 ? "project-card-primary" : ""}`} style={{ transitionDelay: `${Math.min(index, 3) * 70}ms` }}>
              <ProjectPreview kind={project.kind} category={project.category} />
              <div className="project-card-copy">
                <p className="eyebrow">{project.category}</p>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>

                {project.tags && (
                  <div className="project-tags" aria-label={`${project.title} technologies`}>
                    {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                  </div>
                )}

                <div className="project-actions">
                  {project.detailsLink && (
                    <Link to={project.detailsLink} className="project-action-primary">
                      View Details <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  )}
                  {project.liveDemo && (
                    <a href={project.liveDemo} target="_blank" rel="noopener noreferrer" className={project.detailsLink ? "project-action-secondary" : "project-action-primary"}>
                      <Globe2 className="h-4 w-4" aria-hidden="true" />
                      {project.detailsLink ? "Live Demo" : "Open Live Website"}
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-action-secondary">
                      <Github className="h-4 w-4" aria-hidden="true" /> GitHub <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <button type="button" className="archive-toggle" onClick={() => setShowArchive((shown) => !shown)} aria-expanded={showArchive}>
            <Layers3 className="h-4 w-4" aria-hidden="true" />
            {showArchive ? "Show selected projects" : "View more projects"}
            {showArchive ? <ArrowRight className="h-4 w-4" aria-hidden="true" /> : <ArrowDown className="h-4 w-4" aria-hidden="true" />}
          </button>
        </div>
      </div>
    </section>
  );
};

export default Projects;
