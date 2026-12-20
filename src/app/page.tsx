import { HeroSection } from "@/components/sections/HeroSection";
import { TrustBar } from "@/components/sections/TrustBar";
import { SymptomChecker } from "@/components/sections/SymptomChecker";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { PromoBanner } from "@/components/sections/PromoBanner";
import { BrandsAndGallery } from "@/components/sections/BrandsAndGallery";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { BookingAndLocation } from "@/components/sections/BookingAndLocation";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustBar />
      <SymptomChecker />
      <ServicesGrid />
      <ProcessSteps />
      <PromoBanner />
      <BrandsAndGallery />
      <TestimonialsSection />
      <FaqSection />
      <BookingAndLocation />
    </>
  );
}
