import HeroSection from "@/components/hero/HeroSection";
import BrandIntroduction from "@/components/sections/BrandIntroduction";
import LocationShowcase from "@/components/sections/LocationShowcase";
import ProjectShowcase from "@/components/sections/ProjectShowcase";
import InteractiveMasterplan from "@/components/sections/InteractiveMasterplan";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import BuyingJourney from "@/components/sections/BuyingJourney";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";
import FinalCTA from "@/components/sections/FinalCTA";

export default function Home() {
  return (
    <main className="relative">
      <HeroSection />
      <BrandIntroduction />
      <LocationShowcase />
      <ProjectShowcase />
      <InteractiveMasterplan />
      <WhyChooseUs />
      <BuyingJourney />
      <Testimonials />
      <FAQ />
      <FinalCTA />
    </main>
  );
}
