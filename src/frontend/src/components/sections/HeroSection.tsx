import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export function HeroSection() {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToOfferings = () => {
    document.getElementById('offerings')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative overflow-hidden">
      {/* Hero Image with Overlay */}
      <div className="relative h-[600px] md:h-[700px]">
        <img 
          src="/assets/generated/zam-zam-hero.dim_1920x800.png"
          alt="Pastoral farm with sheep and goats"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/40" />
        
        {/* Hero Content */}
        <div className="relative container h-full flex items-center">
          <div className="max-w-2xl animate-fade-in">
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
              Premium Sheep & Goat Trading
            </h1>
            <p className="text-lg md:text-xl text-foreground/80 mb-8 leading-relaxed">
              Welcome to Zam Zam Agro Farms, your trusted partner in quality livestock trading. 
              We connect buyers and sellers with healthy, well-bred sheep and goats for farming, 
              breeding, and commercial purposes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                onClick={scrollToContact}
                className="text-base"
              >
                Get Started
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                onClick={scrollToOfferings}
                className="text-base"
              >
                View Our Livestock
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
