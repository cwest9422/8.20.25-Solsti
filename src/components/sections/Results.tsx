import { Section } from "@/components/ui/section";
import { Card } from "@/components/ui/card";

const deliverables = [
  {
    title: "Steady flow of qualified opportunities",
    description: "Regular pipeline of prospects engaging with your solution",
    metric: "Monthly",
    period: "flow"
  },
  {
    title: "Measurable increases in active users",
    description: "Onboarded and engaged users within the first quarter",
    metric: "90",
    period: "days"
  },
  {
    title: "Onboarding flows tailored to your product",
    description: "Custom activation sequences designed for your specific audience",
    metric: "100%",
    period: "customized"
  },
  {
    title: "Real-time insight into usage and retention",
    description: "Growth signals and investor-ready dashboards",
    metric: "Real-time",
    period: "reporting"
  }
];

export const Results = () => {
  return (
    <Section id="results" className="section-spacing bg-card relative overflow-hidden">
      {/* Flowing Background Transition */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-background/50 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-background/30 to-transparent" />
        <div className="absolute top-1/4 right-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl animate-pulse" />
      </div>
      
      <div className="relative z-10">
        <div className="text-center mb-20 fade-in-section">
          <div className="inline-flex items-center gap-4 mb-8">
            <div className="w-12 h-px bg-primary/40" />
            <div className="text-sm uppercase tracking-widest text-primary font-medium">PROVEN OUTCOMES</div>
            <div className="w-12 h-px bg-primary/40" />
          </div>
          
          <h2 className="text-4xl md:text-6xl font-bold text-foreground mb-8">
            Outcomes You Can <span className="gold-accent relative">
              Count On
              <div className="absolute -bottom-1 left-0 w-full h-0.5 bg-primary/60" />
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            Clear, measurable shifts you'll see in the first 90 days — not "eventually" or "someday."
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {deliverables.map((item, index) => (
            <Card 
              key={index}
              className="p-6 text-center transition-all duration-200 fade-in-section group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="space-y-4">
                <div>
                  <div className="text-4xl font-bold text-primary mb-1">
                    {item.metric}
                  </div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wide font-medium">
                    {item.period}
                  </div>
                </div>
                
                <div className="space-y-3">
                  <h3 className="text-lg font-bold text-foreground leading-tight">
                    {item.title}
                  </h3>
                  
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </Section>
  );
};