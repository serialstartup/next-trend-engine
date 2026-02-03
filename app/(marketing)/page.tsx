import { HeroSection } from "@/components/marketing/hero-section";
import { PlatformBar } from "@/components/marketing/platform-bar";
import { FeaturesSection } from "@/components/marketing/features-section";
import { CtaSection } from "@/components/marketing/cta-section";

export default function LandingPage() {
  return (
    <>
      <HeroSection />
      <PlatformBar />
      <FeaturesSection />
      <CtaSection />
    </>
  );
}
