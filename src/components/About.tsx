import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";

const achievements = [
  "$400M+ Real Estate & Franchise Portfolio",
  "20+ Years of Investment Excellence",
  "50+ Successful Franchise Partnerships",
  "Proven Track Record in Multiple Markets",
];

const About = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container px-4 mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in">
            <div className="inline-block px-4 py-2 mb-6 bg-primary/10 rounded-full">
              <span className="text-sm font-semibold text-primary">About FranSPARK</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
              Empowering Investors with
              <span className="block text-primary mt-2">Knowledge & Opportunity</span>
            </h2>

            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Founded by Joe Tagliente, a proven entrepreneur managing a $400M portfolio, 
              FranSPARK is dedicated to democratizing access to franchise investment education 
              and opportunities. We believe everyone deserves the tools and knowledge to build 
              sustainable wealth through strategic investments.
            </p>

            <div className="space-y-4 mb-8">
              {achievements.map((achievement, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-secondary flex-shrink-0 mt-0.5" />
                  <span className="text-foreground font-medium">{achievement}</span>
                </div>
              ))}
            </div>

            <Button variant="default" size="lg">
              Learn More About Our Mission
            </Button>
          </div>

          <div className="relative animate-slide-up">
            <div className="relative rounded-2xl overflow-hidden shadow-elevated">
              <div className="aspect-[4/3] bg-gradient-primary flex items-center justify-center p-8">
                <div className="text-center text-primary-foreground">
                  <div className="text-6xl font-bold mb-4">$400M+</div>
                  <div className="text-2xl font-semibold mb-2">Portfolio Value</div>
                  <div className="text-lg opacity-90">Managed & Growing</div>
                </div>
              </div>
            </div>

            {/* Decorative elements */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-secondary/20 rounded-full blur-2xl -z-10" />
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-primary/20 rounded-full blur-2xl -z-10" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
