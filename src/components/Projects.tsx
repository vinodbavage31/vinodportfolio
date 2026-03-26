import { ArrowRight, ExternalLink, Github, Star, Sparkles, Globe, Smartphone, Briefcase, Rocket } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const Projects = () => {
  const { ref, isVisible } = useScrollAnimation(0.1);
  const featuredProjects = [
    {
      title: "ABC TECH — ITSM Incident Analysis & Prediction",
      description:
        "End-to-end ML pipeline analyzing 45K+ ITSM records to predict high-priority incidents (96% accuracy) and identify risky change requests (98% F1-score).",
      technologies: ["Python", "XGBoost", "SQL", "SMOTE", "Scikit-learn"],
      detailsLink: "/abc-tech-itsm",
      liveDemo: "https://proactive-it-insight.lovable.app",
      github: "https://github.com/vinodbavage31/ABC-TECH-PROJECT",
      highlights: ["96% Accuracy", "98% F1-Score", "45K+ Records"],
    },
    {
      title: "Rice Leaf Disease Detection",
      description:
        "Deep learning image classification system using CNNs to detect and classify rice leaf diseases, enabling early intervention for farmers.",
      technologies: ["TensorFlow", "Keras", "CNN", "Python", "Computer Vision"],
      detailsLink: "/rice-leaf-detection",
      liveDemo: "https://riceleafdetection.lovable.app/",
      github: "https://github.com/vinodbavage31",
      highlights: ["4+ Diseases", "Real-time", "CNN Model"],
    },
    {
      title: "Matru Bharati – Full Stack Website",
      type: "Client Project",
      typeIcon: "briefcase" as const,
      description:
        "A comprehensive full-stack website for Matru Bharati, showcasing rich content and features for user engagement and community interaction.",
      technologies: ["Full Stack", "React", "Node.js", "MongoDB"],
      liveDemo: "https://matrubharati.vercel.app/",
      highlights: ["Full Stack", "Client Work", "Community"],
    },
    {
      title: "Launch My Career – Full Stack Website",
      type: "Initiative Website",
      typeIcon: "rocket" as const,
      description:
        "A career-focused platform helping freshers break into corporate roles by highlighting real work skills. Launch Your Career with Proof, Not Promises.",
      technologies: ["Full Stack", "React", "Next.js", "TypeScript"],
      liveDemo: "https://launchmycareer.vercel.app/",
      highlights: ["Career Platform", "Skill Showcase", "Initiative"],
    },
    {
      title: "SmartQ – Mobile App",
      type: "Mobile App",
      typeIcon: "smartphone" as const,
      description:
        "A modern queue management system that lets users join queues via a mobile app, skipping the physical line — reducing wait time and standing stress.",
      technologies: ["React Native", "Mobile", "Real-time", "UX"],
      liveDemo: "https://smart-queue-connect.vercel.app/",
      highlights: ["Mobile App", "Queue Mgmt", "Real-time"],
    },
  ];

  const otherProjects = [
    {
      title: "Game Winner Prediction",
      type: "ML Project",
      typeIcon: "globe" as const,
      description:
        "Predictive analytics system to forecast PUBG game outcomes using historical data and ML algorithms.",
      technologies: ["Python", "Scikit-learn", "Pandas", "Data Analysis"],
      github: "https://github.com/vinodbavage31/PUBG-GameWinnerPred",
    },
    {
      title: "House Price Prediction",
      type: "ML Project",
      typeIcon: "globe" as const,
      description:
        "Real estate price prediction model using regression techniques and feature engineering for accurate valuations.",
      technologies: ["Python", "Regression", "Feature Engineering"],
      github: "https://github.com/vinodbavage31/House-price-pred",
    },
    {
      title: "Bike Rental Analysis",
      type: "ML Project",
      typeIcon: "globe" as const,
      description:
        "Comprehensive analysis and prediction of bike rental trends using temporal patterns and environmental factors.",
      technologies: ["Python", "Time Series", "Pandas", "Visualization"],
      github: "https://github.com/vinodbavage31/bike-rental",
    },
  ];

  const getTypeIcon = (iconName: string) => {
    switch (iconName) {
      case "briefcase": return <Briefcase className="h-3 w-3 mr-1" />;
      case "rocket": return <Rocket className="h-3 w-3 mr-1" />;
      case "smartphone": return <Smartphone className="h-3 w-3 mr-1" />;
      default: return <Globe className="h-3 w-3 mr-1" />;
    }
  };

  return (
    <section id="projects" ref={ref} className="section-padding relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-accent/5" />
      
      {/* Decorative glowing orbs */}
      <div className="absolute top-1/4 -right-32 w-96 h-96 bg-primary/15 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 -left-32 w-96 h-96 bg-accent/15 rounded-full blur-[120px]" />
      
      {/* Grid lines */}
      <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-primary/20 to-transparent" />
      <div className="absolute top-0 right-1/4 w-px h-full bg-gradient-to-b from-transparent via-accent/20 to-transparent" />
      
      <div className="section-container relative z-10">
        <div className={`section-header transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h2 className="section-title">Projects</h2>
          <p className="section-subtitle">
            Real-world machine learning and data science projects showcasing practical problem-solving
          </p>
        </div>

        {/* Featured Projects */}
        <div className="mb-16">
          <div className={`flex items-center gap-3 mb-8 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: '100ms' }}>
            <div className="p-2 bg-gradient-to-br from-primary to-accent rounded-lg shadow-lg">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <h3 className="text-xl font-semibold">Featured Projects</h3>
          </div>
          <div className="grid lg:grid-cols-2 gap-8">
            {featuredProjects.map((project, index) => (
              <Card
                key={index}
                style={{ transitionDelay: `${(index + 1) * 150}ms` }}
                className={`glass-card border-2 border-primary/30 hover:border-primary/60 transition-all duration-500 hover:-translate-y-2 relative overflow-hidden group ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              >
                {/* Gradient overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Neon border glow on hover */}
                <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ boxShadow: 'inset 0 0 30px hsl(190 100% 50% / 0.1), 0 0 30px hsl(190 100% 50% / 0.2)' }}
                />
                
                <CardHeader className="relative">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap gap-2 mb-3">
                        <Badge className="bg-gradient-to-r from-primary to-accent text-primary-foreground border-0 shadow-lg">
                          <Star className="h-3 w-3 mr-1" />
                          Featured
                        </Badge>
                        {project.type && (
                          <Badge className="bg-secondary/80 text-foreground border border-border/60">
                            {getTypeIcon(project.typeIcon)}
                            {project.type}
                          </Badge>
                        )}
                      </div>
                      <CardTitle className="text-xl leading-tight">
                        {project.title}
                      </CardTitle>
                    </div>
                  </div>
                  <CardDescription className="text-base leading-relaxed">
                    {project.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 relative">
                  {/* Highlights */}
                  {project.highlights && project.highlights.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {project.highlights.map((highlight) => (
                        <Badge key={highlight} variant="outline" className="text-xs font-semibold border-primary/50 bg-primary/10 text-primary">
                          {highlight}
                        </Badge>
                      ))}
                    </div>
                  )}

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <Badge key={tech} variant="secondary" className="text-xs bg-secondary/80 border border-border/50">
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap gap-3 pt-2">
                    {project.detailsLink && (
                      <Button asChild size="sm" className="gap-1.5 bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 shadow-lg shadow-primary/20">
                        <Link to={project.detailsLink}>
                          View Details
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </Button>
                    )}
                    {project.liveDemo && (
                      <Button asChild variant="outline" size="sm" className="gap-1.5 border-primary/40 hover:bg-primary/10">
                        <a href={project.liveDemo} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="h-3.5 w-3.5" />
                          Live Demo
                        </a>
                      </Button>
                    )}
                    {project.github && (
                      <Button asChild variant="outline" size="sm" className="gap-1.5 border-border/50 hover:bg-secondary">
                        <a href={project.github} target="_blank" rel="noopener noreferrer">
                          <Github className="h-3.5 w-3.5" />
                          GitHub
                        </a>
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Other Projects */}
        <div>
          <h3 className={`text-xl font-semibold mb-8 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: '400ms' }}>More Projects</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherProjects.map((project, index) => (
              <Card
                key={index}
                style={{ transitionDelay: `${500 + index * 100}ms` }}
                className={`glass-card border border-border/30 hover:border-primary/40 transition-all duration-500 hover:-translate-y-2 group ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              >
                {/* Subtle glow on hover */}
                <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ boxShadow: '0 0 30px hsl(190 100% 50% / 0.1)' }}
                />
                
                <CardHeader className="pb-3">
                  {project.type && (
                    <Badge className="mb-2 w-fit bg-secondary/80 text-foreground border border-border/60 text-xs">
                      {getTypeIcon(project.typeIcon)}
                      {project.type}
                    </Badge>
                  )}
                  <CardTitle className="text-lg">{project.title}</CardTitle>
                  <CardDescription className="text-sm leading-relaxed">
                    {project.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <Badge key={tech} variant="secondary" className="text-xs bg-secondary/80 border border-border/50">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  <Button asChild variant="outline" size="sm" className="gap-1.5 w-full border-border/50 hover:border-primary/50 hover:bg-primary/5">
                    <a href={project.github} target="_blank" rel="noopener noreferrer">
                      <Github className="h-3.5 w-3.5" />
                      View on GitHub
                    </a>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
