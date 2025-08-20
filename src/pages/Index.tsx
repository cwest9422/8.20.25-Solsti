import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { Results } from "@/components/sections/Results";
import { PainPoints } from "@/components/sections/PainPoints";
import { Guarantee } from "@/components/sections/Guarantee";
import { CTA } from "@/components/sections/CTA";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero />
      <About />
      <Services />
      <Results />
      <PainPoints />
      <Guarantee />
      <CTA />
    </div>
  );
};

export default Index;
