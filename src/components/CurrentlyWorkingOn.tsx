import { Rocket } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const items = [
  "Developing AI-powered applications and LLM systems",
  "Building autonomous AI agents and automation workflows",
  "Growing my AI startup Vinxlogix",
  "Running Launch My Career to help job seekers enter the IT industry",
];

const CurrentlyWorkingOn = () => {
  const { ref, isVisible } = useScrollAnimation(0.1);

  return (
    <section ref={ref} className="py-16 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />

      <div className="section-container relative z-10">
        <div className={`section-header mb-10 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h2 className="section-title">Currently Working On</h2>
        </div>

        <div className={`max-w-3xl mx-auto transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: '100ms' }}>
          <div className="space-y-4">
            {items.map((item, index) => (
              <div
                key={index}
                className="flex items-start gap-4 p-4 glass-card rounded-xl border border-border/30 hover:border-primary/40 transition-all duration-300"
              >
                <div className="p-2 bg-gradient-to-br from-primary/20 to-primary/5 rounded-lg shrink-0 mt-0.5">
                  <Rocket className="h-4 w-4 text-primary" />
                </div>
                <p className="text-muted-foreground leading-relaxed">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CurrentlyWorkingOn;
