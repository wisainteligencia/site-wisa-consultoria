import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import CorporateSystemsSection from "@/components/CorporateSystemsSection";
import HowWeWorkSection from "@/components/HowWeWorkSection";
import ForWhoSection from "@/components/ForWhoSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import { useState } from "react";
import PrivacyPolicyModal from "@/components/PrivacyPolicyModal";

const Index = () => {
  const [privacyOpen, setPrivacyOpen] = useState(false); 

  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <CorporateSystemsSection />
      <HowWeWorkSection />
      <ForWhoSection />
      <CTASection />
      
      <Footer onOpenPrivacy={() => setPrivacyOpen(true)} /> 
      
      <PrivacyPolicyModal
        open={privacyOpen}
        onClose={() => setPrivacyOpen(false)}
      />  
    </main>
  );
};

export default Index;