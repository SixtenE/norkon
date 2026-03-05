import HeroSection from "@/components/hero-section";
import LearnMoreSection from "@/components/learn-more-section";
import WhySection from "@/components/why-section";

export default function Home() {
  return (
    <div className="w-full min-h-screen flex flex-col overflow-x-hidden">
      <HeroSection />
      <LearnMoreSection />
      <WhySection />
    </div>
  );
}
