import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Mail, MapPin, Phone } from 'lucide-react';
import { InquiryForm } from '../InquiryForm';

export function ContactSection() {
  const contactDetails = [
    {
      icon: Phone,
      label: 'Phone',
      value: '+1 (555) 123-4567',
      href: 'tel:+15551234567',
    },
    {
      icon: Mail,
      label: 'Email',
      value: 'info@zamzamagrofarms.com',
      href: 'mailto:info@zamzamagrofarms.com',
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Serving farms across the region',
      href: null,
    },
  ];

  return (
    <section id="contact" className="py-20 md:py-28 bg-muted/30">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">
            Get in Touch
          </h2>
          <p className="text-lg text-muted-foreground">
            Ready to find quality livestock for your farm? Contact us today to discuss your needs 
            and learn how we can help you find the perfect sheep or goats.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Contact Details */}
          <div className="lg:col-span-1 space-y-6">
            {contactDetails.map((detail, index) => (
              <Card key={index}>
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <detail.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold mb-1">{detail.label}</p>
                      {detail.href ? (
                        <a 
                          href={detail.href}
                          className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                        >
                          {detail.value}
                        </a>
                      ) : (
                        <p className="text-sm text-muted-foreground">{detail.value}</p>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Inquiry Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="font-serif text-2xl">Send Us a Message</CardTitle>
              </CardHeader>
              <CardContent>
                <InquiryForm />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
