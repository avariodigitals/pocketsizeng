import Hero from "@/components/sections/Hero";
import HowItWorks from "@/components/sections/HowItWorks";
import WhyUse from "@/components/sections/WhyUse";
import Categories from "@/components/sections/Categories";
import BudgetHero from "@/components/sections/BudgetHero";
import Trust from "@/components/sections/Trust";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";
import FinalCTA from "@/components/sections/FinalCTA";

export default function Home() {
  return (
    <>
      <Hero />
      <HowItWorks />
      <WhyUse />
      <Categories />
      <BudgetHero />
      <Testimonials />
      <Trust />
      <FAQ />
      <FinalCTA />
    </>
  );
}
