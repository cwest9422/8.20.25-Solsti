import { Section } from "@/components/ui/section";
import { Card } from "@/components/ui/card";
import { Sparkles } from "lucide-react";

export const About = () => {
  return (
    <Section id="about" className="section-spacing bg-card">
      <div className="grid md:grid-cols-2 gap-20 items-stretch max-md:gap-8 max-md:grid-cols-1">
        <div className="space-y-6 fade-in-section max-w-xl max-md:max-w-none max-md:space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground leading-tight max-md:text-3xl max-md:text-center">
            From the Trenches, Not the Sidelines
          </h2>
          
          <div className="space-y-5 text-muted-foreground text-lg leading-relaxed max-md:text-base max-md:space-y-4 max-md:text-center">
            <p>
              Fifteen years of building, scaling, and exiting taught me this: growth isn't luck — it's the quiet work of the right systems. I've been where you are, and I've built what you need.
            </p>
          </div>
        </div>
        
        <Card className="p-8 text-center fade-in-section flex flex-col justify-center relative overflow-hidden max-md:p-6 max-md:mt-8">
          <div className="space-y-6 max-md:space-y-4">
            <blockquote className="text-xl md:text-2xl font-light italic text-foreground leading-relaxed tracking-wide max-md:text-lg" style={{ fontFamily: 'Georgia, serif', lineHeight: '1.6' }}>
              "Growth is never luck. It's the outcome of systems working quietly in the background."
            </blockquote>
            
            <div className="space-y-3 pt-4 max-md:pt-2 max-md:space-y-2">
              <div className="w-12 h-0.5 mx-auto bg-primary" />
              <div className="text-sm uppercase tracking-widest max-md:text-xs">
                <span className="text-primary font-medium">Chris Weston</span>
                <span className="text-muted-foreground">, Founder</span>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </Section>
  );
};