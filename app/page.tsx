import HeroSection from "./components/HeroSection";
import FeatureSection from "./components/FeatureSection";
import HowItWorks from "./components/landing/HowItWorks";
import RingSpotlight from "./components/landing/RingSpotlight";
import DayWithCore from "./components/landing/DayWithCore";
import PricingTeaser from "./components/landing/PricingTeaser";
import Faq from "./components/landing/Faq";
import FinalCta from "./components/landing/FinalCta";

export default function Home() {
  return (
    <>
      <HeroSection />
      <HowItWorks />
      <div className="relative border-t border-white/5">
        <FeatureSection />
      </div>
      <RingSpotlight />
      <DayWithCore />
      <PricingTeaser />
      <Faq />
      <FinalCta />
    </>
  );
}
