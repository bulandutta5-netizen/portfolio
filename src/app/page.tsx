import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CursorSpotlight } from "@/components/ui/CursorSpotlight";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { FeaturedWorkSection } from "@/components/sections/FeaturedWorkSection";
import { WorkflowSection } from "@/components/sections/WorkflowSection";
import { WhyWorkSection } from "@/components/sections/WhyWorkSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function HomePage() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#080808] text-white">
      <ScrollProgress />
      <CursorSpotlight />
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <FeaturedWorkSection />
        <WorkflowSection />
        <WhyWorkSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
