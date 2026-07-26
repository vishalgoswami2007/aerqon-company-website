import EngineeringSection from "../components/sections/EngineeringSection";
import FinalCTASection from "../components/sections/FinalCTASection";
import HeroSection from "../components/sections/HeroSection";
import ProblemSection from "../components/sections/ProblemSection";
import ProcessSection from "../components/sections/ProcessSection";
import ProductSystemsSection from "../components/sections/ProductSystemsSection";
import VisionSection from "../components/sections/VisionSection";

function HomePage() {
  return (
    <>
      <HeroSection />
      <ProblemSection />
      <ProductSystemsSection />
      <EngineeringSection />
      <ProcessSection />
      <VisionSection />
      <FinalCTASection />
    </>
  );
}

export default HomePage;