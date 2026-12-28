import { ArrowDown, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import profileImage from "@/assets/profile-new.jpg";

const Hero = () => (
  <section id="home" className="hero-section relative overflow-hidden">
    <div className="section-container relative z-10 py-24 md:py-32">
      <div className="grid items-center gap-14 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
        <div className="order-2 space-y-8 lg:order-1">
          <div className="space-y-5">
            <p className="eyebrow">AI ENGINEER · HYDERABAD, INDIA</p>
            <h1 className="hero-name">
              Vinod <span className="text-primary">Bavage</span>
            </h1>
            <p className="max-w-3xl text-3xl font-semibold leading-tight tracking-tight text-foreground md:text-5xl">
              AI Engineer. <span className="text-primary">Startup Builder.</span>
              <br className="hidden sm:block" /> Turning ideas into intelligent products.
            </p>
          </div>

          <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Building enterprise AI applications, agentic workflows and practical products that solve real problems.
          </p>

          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg" className="gap-2 rounded-full px-6">
              <a href="#projects">
                Explore projects <ArrowDown className="h-4 w-4" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full px-6">
              <a href="#about">A little about me</a>
            </Button>
          </div>
        </div>

        <div className="order-1 flex justify-center lg:order-2 lg:justify-end">
          <figure className="portrait-wrap">
            <img
              src={profileImage}
              alt="Vinod Bavage"
              width="480"
              height="600"
              loading="eager"
              decoding="async"
              fetchPriority="high"
              className="portrait-image"
            />
            <figcaption className="portrait-caption">
              <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
              Hyderabad, Telangana, India
            </figcaption>
          </figure>
        </div>
      </div>
    </div>
    <div className="hero-rule" aria-hidden="true" />
  </section>
);

export default Hero;