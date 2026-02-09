import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import SupportingSection from "@/components/SupportingSection";
import AreaOfFocusSection from "@/components/AreaOfFocusSection";
import BenefitsSection from "@/components/BenefitsSection";
import PricingSection from "@/components/PricingSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import FAQSection from "@/components/FAQSection";
import DownloadSection from "@/components/DownloadSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <HeroSection />
        <SupportingSection />
        <AreaOfFocusSection />
        <BenefitsSection />
        <PricingSection />
        <TestimonialsSection />
        <FAQSection />
        <DownloadSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
