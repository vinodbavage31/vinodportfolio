import { Lightbulb, Rocket } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const initiatives = [
  {
    name: "Vinxlogix",
    description: "An early-stage AI startup focused on building intelligent digital products, automation systems, and AI-powered solutions for modern businesses.",
    icon: Rocket,
    gradient: "from-primary to-accent",
    borderColor: "border-primary/20",
  },
  {
    name: "Launch My Career",
    description: "A platform dedicated to helping aspiring professionals break into the IT industry by providing practical guidance, career insights, and resources to build job-ready skills.",
    icon: Lightbulb,
    gradient: "from-accent to-primary",
    borderColor: "border-accent/20",
  },
];

const Initiatives = () => {
  const { ref, isVisible } = useScrollAnimation(0.1);

  return (
    <section ref={ref} className="py-16 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/5 to-transparent" />

      <div className="section-container relative z-10">
        <div className={`section-header mb-10 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h2 className="section-title">Initiatives</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {initiatives.map((item, index) => (
            <Card
              key={index}
              className={`glass-card-hover ${item.borderColor} transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${(index + 1) * 150}ms` }}
            >
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className={`p-3 bg-gradient-to-br ${item.gradient} rounded-xl shrink-0 shadow-lg`}>
                    <item.icon className="h-5 w-5 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">{item.name}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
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

export default Initiatives;
