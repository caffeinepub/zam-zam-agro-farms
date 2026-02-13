import { Card, CardContent } from '@/components/ui/card';
import { Award, Heart, Shield, Users } from 'lucide-react';

export function AboutSection() {
  const values = [
    {
      icon: Shield,
      title: 'Quality Assurance',
      description: 'Every animal is carefully inspected to ensure health, breed standards, and overall quality.',
    },
    {
      icon: Heart,
      title: 'Ethical Practices',
      description: 'We prioritize animal welfare and sustainable farming practices in all our operations.',
    },
    {
      icon: Users,
      title: 'Trusted Network',
      description: 'Built on years of relationships with reputable farmers and breeders across the region.',
    },
    {
      icon: Award,
      title: 'Expert Guidance',
      description: 'Our experienced team provides consultation on breed selection, care, and market trends.',
    },
  ];

  return (
    <section id="about" className="py-20 md:py-28 bg-muted/30">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">
            About Zam Zam Agro Farms
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            With deep roots in agricultural communities, Zam Zam Agro Farms has built a reputation 
            for integrity, quality, and reliability in livestock trading. We understand that whether 
            you're a farmer expanding your herd, a breeder seeking quality stock, or a commercial 
            buyer, you need animals you can trust.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, index) => (
            <Card key={index} className="border-border/50 hover:shadow-soft transition-shadow">
              <CardContent className="pt-6">
                <div className="flex flex-col items-center text-center">
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <value.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{value.title}</h3>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
