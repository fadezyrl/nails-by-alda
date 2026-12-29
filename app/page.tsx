import { Artist } from "./_components/artist";
import { Booking } from "./_components/booking";
import { Hero } from "./_components/hero";
import { LanguageProvider } from "./_components/language-provider";
import { Portfolio } from "./_components/portfolio";
import { ScrollReveal } from "./_components/scroll-reveal";
import { ServiceMenu } from "./_components/service-menu";
import { SiteFooter } from "./_components/site-footer";
import { SiteHeader } from "./_components/site-header";
import { Testimonials } from "./_components/testimonials";

export default function Home() {
  return (
    <LanguageProvider>
      <ScrollReveal />
      <SiteHeader />
      <main id="top">
        <Hero />
        <ServiceMenu />
        <Portfolio />
        <Artist />
        <Testimonials />
        <Booking />
      </main>
      <SiteFooter />
    </LanguageProvider>
  );
}
