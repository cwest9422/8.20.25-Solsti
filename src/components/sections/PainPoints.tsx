import { Section } from "@/components/ui/section";
import { Card } from "@/components/ui/card";

const painPoints = [
  {
    problem: "Low Adoption? We've Been There.",
    description: "The features your team built to win customers often go unused — not because they're wrong, but because onboarding misses the moment.",
    solution: "Guided flows that get users to value, fast."
  },
  {
    problem: "Churn Before You've Even Started",
    description: "Most trial users disappear before they see real value — not because the product is wrong, but because the first 30 days miss the mark.",
    solution: "Retention triggers that keep them engaged long enough to stick."
  },
  {
    problem: "Metrics That Don't Hold Up",
    description: "Investors want numbers they can trust — not last-minute scrambles and hopeful projections.",
    solution: "Automated reporting that's ready when they ask."
  }
];

const outcomes = [
  {
    title: "Active Users, Not Just Sign-Ups",
    metric: "3x more",
    description: "Users who stick around and actually use your core features within the first month."
  },
  {
    title: "Pipeline You Can Count On",
    metric: "Consistent",
    description: "Qualified prospects booking demos without you chasing them down every week."
  },
  {
    title: "Numbers That Impress Investors",
    metric: "Board-ready",
    description: "Growth metrics and retention data that move conversations forward, not backward."
  }
];

export const PainPoints = () => {
  return (
    <Section id="pain-points" className="section-spacing bg-background">
      <div className="grid lg:grid-cols-2 gap-20">
        {/* Pain Points */}
        <div className="fade-in-section">
          <div className="mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-8">
              Common Bottlenecks, <span className="gold-accent">Solved Quietly</span>
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              These are the growth bottlenecks we solve for HealthTech founders every day.
            </p>
          </div>
          
          <div className="space-y-6">
            {painPoints.map((point, index) => (
              <Card key={index} className="p-6">
                <div className="space-y-4">
                  <h3 className="text-lg font-bold text-foreground">
                    {point.problem}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    "{point.description}"
                  </p>
                  <div className="flex items-start gap-3 pt-2">
                    <span className="text-primary text-lg font-light mt-1">—</span>
                    <span className="text-primary font-medium">
                      Solution: {point.solution}
                    </span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
        
        {/* Outcomes */}
        <div className="fade-in-section">
          <div className="mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-8">
              What You'll <span className="gold-accent">Achieve</span>
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Measurable shifts in the first 90 days.
            </p>
          </div>
          
          <div className="space-y-6">
            {outcomes.map((outcome, index) => (
              <Card key={index} className="p-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-primary-foreground text-xs font-bold">
                        ✓
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-foreground">
                      {outcome.title}
                    </h3>
                  </div>
                  <div className="ml-10">
                    <div className="text-primary font-medium text-base mb-2">
                      {outcome.metric}
                    </div>
                    <p className="text-muted-foreground leading-relaxed">
                      {outcome.description}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
};