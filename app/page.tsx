import Hero from "@/components/sections/hero";
import WhatIs from "@/components/sections/what-is";
import HowItWorks from "@/components/sections/how-it-works";
import Comparison from "@/components/sections/comparison";
import Benefits from "@/components/sections/benefits";
import Features from "@/components/sections/features";
import FAQ from "@/components/sections/faq";
import Testimonials from "@/components/sections/testimonials";
import CTA from "@/components/sections/cta";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <WhatIs />
      <HowItWorks />
      <Comparison />
      <Benefits />
      <Features />
      <Testimonials />
      <FAQ />
      <CTA />
    </main>
  );
}
