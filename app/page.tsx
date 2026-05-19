import Hero from '@/components/sections/Hero';
import LogoMarquee from '@/components/sections/LogoMarquee';
import Stats from '@/components/sections/Stats';
import Features from '@/components/sections/Features';
import ProductDemo from '@/components/sections/ProductDemo';
import UseCases from '@/components/sections/UseCases';
import Testimonials from '@/components/sections/Testimonials';
import Pricing from '@/components/sections/Pricing';
import FAQSection from '@/components/sections/FAQSection';
import FinalCTA from '@/components/sections/FinalCTA';

export default function HomePage() {
  return (
    <>
      <Hero />
      <LogoMarquee />
      <Stats />
      <Features />
      <ProductDemo />
      <UseCases />
      <Testimonials />
      <Pricing />
      <FAQSection />
      <FinalCTA />
    </>
  );
}
