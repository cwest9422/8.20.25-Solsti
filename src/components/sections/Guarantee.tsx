import { Section } from "@/components/ui/section";

export const Guarantee = () => {
  return (
    <Section id="guarantee" className="section-spacing bg-background">
      <div className="max-w-4xl mx-auto text-center space-y-8 fade-in-section">
        <div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Our Commitments to You
          </h2>
          <div className="w-24 h-0.5 mx-auto" style={{ background: '#d4af37' }}></div>
        </div>
        
        <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
          At Solsti.ai, our work continues until the agreed outcomes are met. This isn't about promises — it's about delivering results worth talking about.
        </p>
      </div>
    </Section>
  );
};