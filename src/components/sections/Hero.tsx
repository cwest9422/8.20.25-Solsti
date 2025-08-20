import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import heroImage from "@/assets/hero-brain.jpg";

export const Hero = () => {
  return (
    <Section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-0">
      {/* Immersive Background with Brain Image */}
      <div className="absolute inset-0">
        <div 
          className="absolute inset-0 bg-cover bg-center scale-125 translate-x-[-5%] md:scale-125 md:translate-x-[-5%]"
          style={{ 
            backgroundImage: `url(${heroImage})`,
            filter: 'drop-shadow(0 0 40px hsl(var(--primary) / 0.15))'
          }}
        />
        {/* Reduced neural-mesh intensity for readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/60 to-background/80 md:from-background/95 md:via-background/75 md:to-background/85 max-md:from-background/98 max-md:via-background/90 max-md:to-background/95" />
        <div className="absolute inset-0 bg-gradient-neural opacity-25 max-md:opacity-15" />
        {/* Additional center-left fade for headline readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-background/15 via-transparent to-transparent w-1/2" />
      </div>
      
      {/* Floating Geometric Accents - Hidden on mobile */}
      <div className="absolute top-20 right-20 w-32 h-32 border border-primary/20 rounded-full opacity-60 animate-pulse max-md:hidden" />
      <div className="absolute bottom-32 left-16 w-24 h-24 bg-primary/10 rounded-lg rotate-45 opacity-40 max-md:hidden" />
      
      {/* Main Content */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 lg:px-8 max-md:px-4">
        <div className="grid lg:grid-cols-12 gap-8 items-center min-h-screen max-md:gap-6 max-md:text-center">
          {/* Left Side - Overlaid Text Content */}
          <div className="lg:col-span-7 text-left space-y-8 animate-fade-in-up max-md:col-span-12 max-md:space-y-6 max-md:text-center max-md:pt-20">
            <div className="space-y-4 max-md:space-y-3">
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.1] tracking-tight hero-headline">
                <span className="block text-foreground drop-shadow-sm mb-2">AI Growth Systems</span>
                <span className="block text-primary drop-shadow-sm mb-2">for Wellness</span>
                <span className="block text-primary drop-shadow-sm">& HealthTech Agencies</span>
              </h1>
            </div>
            
            <div className="w-16 h-1 bg-gradient-to-r from-primary to-primary/40 rounded-full max-md:mx-auto" />
            
            <p className="text-xl md:text-2xl text-muted-foreground max-w-xl leading-relaxed backdrop-blur-sm bg-background/20 p-4 rounded-lg border border-primary/10 hero-sub">
              Built to help founders scale adoption, tighten operations, and grow without piling on people or pressure.
            </p>
            
            <div className="pt-6 hero-ctas">
              <Button 
                size="lg" 
                className="text-xl px-12 py-8 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 backdrop-blur-sm btn"
                aria-label="Schedule a consultation to discuss your agency's AI growth strategy"
              >
                Arrange a Consultation
                <div className="ml-3 w-2 h-2 bg-current rounded-full animate-pulse" />
              </Button>
            </div>
          </div>
          
          {/* Right Side - Enhanced Hub Graphic */}
          <div className="lg:col-span-5 relative max-md:hidden hero-graphic">
            {/* Glassmorphism Panel for Visual Interest */}
            <div className="absolute inset-0 bg-gradient-to-bl from-primary/5 via-transparent to-primary/10 backdrop-blur-sm rounded-3xl border border-primary/20 opacity-60" />
            
            {/* Enhanced Hub Graphic with Labels */}
            <div className="relative space-y-6 p-8">
              <div className="bg-card/80 backdrop-blur-sm border border-border/50 rounded-2xl p-6 hover:scale-105 transition-transform duration-500 shadow-[0_0_20px_rgba(205,170,89,0.1)] border-primary/20">
                <div className="text-3xl font-bold text-primary drop-shadow-sm">GTM</div>
                <div className="text-sm text-foreground font-medium drop-shadow-sm">Go-to-Market</div>
              </div>
              <div className="bg-card/80 backdrop-blur-sm border border-border/50 rounded-2xl p-6 ml-8 hover:scale-105 transition-transform duration-500 delay-100 shadow-[0_0_20px_rgba(205,170,89,0.1)] border-primary/20">
                <div className="text-3xl font-bold text-primary drop-shadow-sm">Scale</div>
                <div className="text-sm text-foreground font-medium drop-shadow-sm">Operations</div>
              </div>
              <div className="bg-card/80 backdrop-blur-sm border border-border/50 rounded-2xl p-6 hover:scale-105 transition-transform duration-500 delay-200 shadow-[0_0_20px_rgba(205,170,89,0.1)] border-primary/20">
                <div className="text-3xl font-bold text-primary drop-shadow-sm">Retain</div>
                <div className="text-sm text-foreground font-medium drop-shadow-sm">& Automate</div>
              </div>
            </div>
          </div>
          
          {/* Mobile-only metrics section */}
          <div className="md:hidden col-span-12 hero-metrics">
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-card/60 backdrop-blur-sm border border-border/30 rounded-xl p-4 text-center shadow-[0_0_15px_rgba(205,170,89,0.08)]">
                <div className="text-2xl font-bold text-primary mb-1 drop-shadow-sm">GTM</div>
                <div className="text-xs text-foreground font-medium">Go-to-Market</div>
              </div>
              <div className="bg-card/60 backdrop-blur-sm border border-border/30 rounded-xl p-4 text-center shadow-[0_0_15px_rgba(205,170,89,0.08)]">
                <div className="text-2xl font-bold text-primary mb-1 drop-shadow-sm">Scale</div>
                <div className="text-xs text-foreground font-medium">Operations</div>
              </div>
              <div className="bg-card/60 backdrop-blur-sm border border-border/30 rounded-xl p-4 text-center shadow-[0_0_15px_rgba(205,170,89,0.08)]">
                <div className="text-2xl font-bold text-primary mb-1 drop-shadow-sm">Retain</div>
                <div className="text-xs text-foreground font-medium">& Automate</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Enhanced Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce max-md:bottom-4">
        <div className="w-8 h-12 border-2 border-primary/60 rounded-full flex justify-center backdrop-blur-sm bg-background/20 max-md:w-6 max-md:h-10">
          <div className="w-1.5 h-4 bg-primary rounded-full mt-3 animate-pulse max-md:w-1 max-md:h-3 max-md:mt-2" />
        </div>
      </div>
    </Section>
  );
};