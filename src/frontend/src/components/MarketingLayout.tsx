import { SiteHeader } from './SiteHeader';
import { HeroSection } from './sections/HeroSection';
import { AboutSection } from './sections/AboutSection';
import { OfferingsSection } from './sections/OfferingsSection';
import { ContactSection } from './sections/ContactSection';
import { SiteFooter } from './SiteFooter';

export function MarketingLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <OfferingsSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </div>
  );
}
