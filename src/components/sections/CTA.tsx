import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export const CTA = () => {
  return (
    <Section id="contact" className="section-spacing bg-gradient-hero relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-neural opacity-30" />
      
      <div className="relative z-10 grid lg:grid-cols-2 gap-16 items-stretch max-md:gap-8 max-md:grid-cols-1">
        {/* Left Side - CTA Content */}
        <div className="text-center lg:text-left space-y-8 flex flex-col justify-center max-md:space-y-6 max-md:text-center">
          <h2 className="text-4xl md:text-6xl font-bold text-foreground max-md:text-3xl">
            Let's Begin the
            <span className="block text-primary">Conversation</span>
          </h2>
          
          <p className="text-xl text-muted-foreground max-w-lg mx-auto lg:mx-0 max-md:text-lg max-md:max-w-none">
            If you're building something worth lasting, we can help you strengthen it. Tell us about your current priorities, and we'll share a tailored perspective on how AI systems can support them.
          </p>
          
          <div className="space-y-4 max-md:space-y-3">
            <Button size="lg" className="text-lg px-8 py-6 w-full sm:w-auto max-md:w-full max-md:text-base max-md:py-4">
              Arrange a Consultation
            </Button>
            
            <p className="text-sm text-muted-foreground italic max-md:text-xs">30-minute call • Focused on your goals • Practical, tailored insights</p>
          </div>
        </div>
        
        {/* Right Side - Contact Form */}
        <Card className="p-8 flex flex-col justify-center max-md:p-6">
          <div className="space-y-6 max-md:space-y-4">
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-2 max-md:text-xl max-md:text-center">
                Get Started Today
              </h3>
              <p className="text-muted-foreground max-md:text-sm max-md:text-center">
                Tell us about your current priorities and we'll get back to you within 24 hours.
              </p>
            </div>
            
            <form className="space-y-4 max-md:space-y-3">
              <div className="grid grid-cols-2 gap-4 max-md:grid-cols-1 max-md:gap-3">
                <div className="space-y-2">
                  <Label htmlFor="firstName" className="text-foreground text-sm">
                    First Name
                  </Label>
                  <Input id="firstName" placeholder="John" className="form-input h-12 max-md:h-11" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName" className="text-foreground text-sm">
                    Last Name
                  </Label>
                  <Input id="lastName" placeholder="Doe" className="form-input h-12 max-md:h-11" />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="email" className="text-foreground text-sm">
                  Email
                </Label>
                <Input id="email" type="email" placeholder="john@healthtech.com" className="form-input h-12 max-md:h-11" />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="company" className="text-foreground text-sm">
                  Company
                </Label>
                <Input id="company" placeholder="Your HealthTech Company" className="form-input h-12 max-md:h-11" />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="message" className="text-foreground text-sm">
                  Current Growth Challenge
                </Label>
                <Textarea id="message" placeholder="Tell us about your biggest growth bottleneck..." className="form-input min-h-24 max-md:min-h-20" />
              </div>
              
              <Button type="submit" className="form-button w-full text-lg py-6 max-md:text-base max-md:py-4 rounded-xl">
                Send Message
              </Button>
            </form>
          </div>
        </Card>
      </div>
    </Section>
  );
};