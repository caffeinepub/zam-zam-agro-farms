import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle2 } from 'lucide-react';
import { LivestockGallery } from '@/components/LivestockGallery';
import { sheepGallery, goatGallery } from '@/content/livestockGalleries';

export function OfferingsSection() {
  const sheepOfferings = [
    'Breeding ewes and rams',
    'Market-ready lambs',
    'Wool and meat breeds',
    'Purebred and crossbred options',
  ];

  const goatOfferings = [
    'Dairy and meat goats',
    'Breeding bucks and does',
    'Kids for raising',
    'Various breeds available',
  ];

  const services = [
    'Sourcing quality livestock from trusted farms',
    'Health certification and documentation',
    'Breed matching and selection guidance',
    'Logistics coordination support',
    'Market price consultation',
    'Post-purchase care advice',
  ];

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="offerings" className="py-20 md:py-28">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">
            Our Livestock Offerings
          </h2>
          <p className="text-lg text-muted-foreground">
            We specialize in connecting you with healthy, quality sheep and goats suited to your 
            specific needs—whether for breeding, farming, or commercial purposes.
          </p>
        </div>

        {/* Sheep & Goats */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {/* Sheep */}
          <Card className="overflow-hidden">
            <div className="p-6 pb-4">
              <LivestockGallery images={sheepGallery.images} title={sheepGallery.title} />
            </div>
            <CardHeader>
              <CardTitle className="font-serif text-2xl">Sheep</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {sheepOfferings.map((item, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Goats */}
          <Card className="overflow-hidden">
            <div className="p-6 pb-4">
              <LivestockGallery images={goatGallery.images} title={goatGallery.title} />
            </div>
            <CardHeader>
              <CardTitle className="font-serif text-2xl">Goats</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {goatOfferings.map((item, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Services */}
        <div className="bg-muted/30 rounded-lg p-8 md:p-12">
          <div className="max-w-3xl mx-auto">
            <h3 className="font-serif text-2xl md:text-3xl font-bold mb-6 text-center">
              Our Trading Services
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              {services.map((service, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">{service}</span>
                </div>
              ))}
            </div>
            <div className="text-center">
              <Button size="lg" onClick={scrollToContact}>
                Request a Quote
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
