import { Section } from "@/components/ui/section";
import { Card } from "@/components/ui/card";
import { Target, Zap, Brain, BarChart3 } from "lucide-react";
const services = [{
  title: "Precision Prospecting",
  description: "Find the Right People, Every Time. Your best customers aren't hiding — they're just buried under noise. We cut through it, personalize at scale, and make sure every touchpoint feels intentional.",
  icon: Target,
  features: ["Qualified prospects who actually want what you're selling", "Higher conversion rates from day one", "Less time chasing dead ends"]
}, {
  title: "Onboarding by Design",
  description: "Onboarding That Sticks. The first 30 days decide if customers stay. We make sure they do — with onboarding built to feel effortless, personal, and impossible to ignore.",
  icon: Zap,
  features: ["Users reach their first success within 48 hours", "Sticky engagement that builds into habit", "Clear path from trial to paying customer"]
}, {
  title: "Retention Intelligence",
  description: "Keep Them Before They Leave. We spot the warning signs early and intervene with precision — turning potential churn into deeper commitment.",
  icon: Brain,
  features: ["Early warning system for at-risk accounts", "Proactive interventions that actually work", "Customer satisfaction that grows over time"]
}, {
  title: "Investor Enablement",
  description: "Numbers That Tell Your Story. Board-ready metrics and growth narratives that move conversations forward, not backward.",
  icon: BarChart3,
  features: ["Investor-grade reporting without the scramble", "Growth story that writes itself", "Confidence in every board meeting"]
}];
export const Services = () => {
  return <Section id="services" className="section-spacing bg-background relative overflow-hidden">
      {/* Flowing Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-card/30 to-transparent" />
        <div className="absolute -top-16 -right-16 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-16 -left-16 w-96 h-96 bg-primary/3 rounded-full blur-3xl" />
      </div>
      
      <div className="relative z-10">
        <div className="text-left mb-24 fade-in-section max-w-none">
          <div className="flex items-center gap-4 mb-12">
            <div className="text-xs font-medium uppercase tracking-widest text-primary">GROWTH ARCHITECTURE</div>
            <div className="flex-1 h-px bg-gradient-to-r from-primary/40 to-transparent" />
          </div>
          
          <div className="max-w-5xl">
            <h2 className="text-5xl md:text-7xl font-bold text-foreground mb-12 text-balance leading-[0.9]">
              Your Head of Traction — 
              <div className="relative inline-block">
                <span className="gold-accent">In a Box</span>
                <div className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-primary to-primary/40 rounded-full" />
              </div>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl leading-relaxed">
              Four connected systems. One goal: sustained growth without the overhead of a full team.
            </p>
          </div>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12 max-md:gap-6 max-md:grid-cols-1">
          {services.map((service, index) => {
          const IconComponent = service.icon;
          return <Card key={index} className="p-12 group transition-all duration-200 fade-in-section relative overflow-hidden max-md:p-6" style={{
            animationDelay: `${index * 0.1}s`
          }}>
                <div className="space-y-8 max-md:space-y-6">
                  <div className="flex items-start gap-6 max-md:gap-4 max-md:flex-col max-md:text-center">
                    <div className="flex-shrink-0 max-md:mx-auto">
                      <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-200 max-md:w-14 max-md:h-14">
                        <IconComponent size={32} className="text-primary max-md:size-7" strokeWidth={1.5} />
                      </div>
                    </div>
                    <div className="space-y-4 flex-1 max-md:space-y-3">
                      <h3 className="text-2xl md:text-3xl font-bold text-foreground max-md:text-xl">
                        {service.title}
                      </h3>
                      <p className="text-muted-foreground text-lg leading-relaxed max-md:text-base">
                        {service.description}
                      </p>
                    </div>
                  </div>
                  
                  <div className="space-y-4 ml-22 max-md:ml-0 max-md:space-y-3">
                    {service.features.map((feature, featureIndex) => 
                      <div key={featureIndex} className="flex items-start gap-4 max-md:gap-3 max-md:justify-center max-md:text-center">
                        <div className="w-2 h-2 bg-primary rounded-full mt-3 flex-shrink-0 max-md:hidden" />
                        <span className="text-foreground leading-relaxed max-md:text-sm max-md:block max-md:w-full">{feature}</span>
                      </div>
                    )}
                  </div>
                </div>
              </Card>;
        })}
        </div>
      </div>
    </Section>;
};