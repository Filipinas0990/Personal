import HeroSection from "@/components/landing/HeroSection";
import BenefitsSection from "@/components/landing/BenefitsSection";
import DifferentialsSection from "@/components/landing/DifferentialsSection";
import TargetAudienceSection from "@/components/landing/TargetAudienceSection";
import ServicesSection from "@/components/landing/ServicesSection";
import FooterSection from "@/components/landing/FooterSection";

const Index = () => {
  return (
    <main className="min-h-screen bg-background font-sans">
      <HeroSection />
      <BenefitsSection />
      <DifferentialsSection />
      <TargetAudienceSection />
      <ServicesSection />
      <FooterSection />
    </main>
  );
};

export default Index;
