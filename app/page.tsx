import Hero from './(sections)/Hero';
import Features from './(sections)/Features';
import HowItWorks from './(sections)/HowItWorks';
import Testimonials from './(sections)/Testimonials';
import PricingOrCTA from './(sections)/PricingOrCTA';
import FAQ from './(sections)/FAQ';
import StickyHeader from '@/components/StickyHeader';
import MobileBottomBar from '@/components/MobileBottomBar';

export default function Home() {
  return (
    <>
      <StickyHeader />
      <main className="flex min-h-screen flex-col">
        <Hero />
        <Features />
        <HowItWorks />
        <Testimonials />
        <PricingOrCTA />
        <FAQ />
      </main>
      <MobileBottomBar />
    </>
  );
}