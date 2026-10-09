import { HeroSection } from "@/components/sections/HeroSection";
import { StatsBar } from "@/components/sections/StatsBar";
import { PillarsGrid } from "@/components/sections/PillarsGrid";
import { FeaturedProperties } from "@/components/sections/FeaturedProperties";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { TestimonialCarousel } from "@/components/sections/TestimonialCarousel";
import { CtaBand } from "@/components/sections/CtaBand";

export default function HomePage() {
  return (
    <div className="bg-white text-[#1C1916]">
      {/* HERO SECTION */}
      <HeroSection />

      {/* STATS BAR */}
      <StatsBar />

      {/* CORE PILLARS GRID */}
      <PillarsGrid />

      {/* FEATURED PROPERTIES LISTINGS */}
      <FeaturedProperties />

      {/* HOW IT WORKS PROCESS STEPS */}
      <ProcessSteps />

      {/* TESTIMONIALS */}
      <TestimonialCarousel />

      {/* CTA BAND */}
      <CtaBand />
    </div>
  );
}
