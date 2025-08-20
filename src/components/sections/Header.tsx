import { Button } from "@/components/ui/button";

export const Header = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border max-md:bg-background/95">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 max-md:px-6">
        <div className="flex items-center justify-between h-16 max-md:h-14">
          {/* Logo */}
          <div className="flex items-center">
            <img 
              src="/lovable-uploads/c352670b-aa12-49db-a45f-30773e02e667.png" 
              alt="Solsti.ai" 
              className="h-12 w-auto max-md:h-10"
            />
          </div>
          
          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => scrollToSection('about')}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              About
            </button>
            <button 
              onClick={() => scrollToSection('services')}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Services
            </button>
            <button 
              onClick={() => scrollToSection('results')}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Results
            </button>
            <button 
              onClick={() => scrollToSection('guarantee')}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Guarantee
            </button>
          </nav>
          
          {/* CTA Button */}
          <Button 
            onClick={() => scrollToSection('contact')}
            className="hidden sm:inline-flex max-md:text-sm max-md:px-4 max-md:py-2"
          >
            Get Started
          </Button>
          
          {/* Mobile Menu Button */}
          <Button 
            onClick={() => scrollToSection('contact')}
            className="md:hidden text-sm px-4 py-2 bg-primary text-primary-foreground rounded-xl"
          >
            Start
          </Button>
        </div>
      </div>
    </header>
  );
};