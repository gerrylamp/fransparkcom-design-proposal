import { GraduationCap, TrendingUp, Users, Shield } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const features = [
  {
    icon: GraduationCap,
    title: "Expert Education",
    description: "Comprehensive courses and resources powered by LearnWorlds integration. Master franchise investment from industry leaders.",
  },
  {
    icon: TrendingUp,
    title: "Proven Strategies",
    description: "Access investment strategies from a $400M portfolio. Learn what works in real estate and franchise ventures.",
  },
  {
    icon: Users,
    title: "Community Network",
    description: "Connect with fellow investors, share insights, and build relationships that accelerate your success.",
  },
  {
    icon: Shield,
    title: "Trusted Guidance",
    description: "Benefit from decades of experience with transparent, ethical approaches to franchise investment.",
  },
];

const Features = () => {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container px-4 mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Everything You Need to <span className="text-primary">Succeed</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            FranSPARK combines education, strategy, and community to empower your franchise investment journey.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 animate-slide-up">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card 
                key={index}
                className="group hover:shadow-elevated transition-all duration-300 hover:-translate-y-1 bg-card border-2"
              >
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-gradient-primary flex items-center justify-center mb-4 group-hover:shadow-glow transition-shadow">
                    <Icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;
