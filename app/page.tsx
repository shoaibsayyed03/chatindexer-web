import { Header } from "@/components/landing/header";
import { HeroSection } from "@/components/landing/hero-section";
import { ProblemSection } from "@/components/landing/problem-section";
import { FeaturesSection } from "@/components/landing/features-section";
import { ScreenshotsSection } from "@/components/landing/screenshots-section";
import { HowItWorksSection } from "@/components/landing/how-it-works-section";
import { PrivacySection } from "@/components/landing/privacy-section";
import { CTASection } from "@/components/landing/cta-section";
import { Footer } from "@/components/landing/footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="min-h-screen">
        <HeroSection />
        <ProblemSection />
        <FeaturesSection />
        <ScreenshotsSection />
        <HowItWorksSection />
        <PrivacySection />
        <CTASection />
        <Footer />
      </main>
    </>
  );
}
