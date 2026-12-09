import { useState, useCallback } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ServiceSlides from './components/ServiceSlides';
import OtherServices from './components/OtherServices';
import AboutSection from './components/AboutSection';
import IndustriesSection from './components/IndustriesSection';
import WhyChooseUs from './components/WhyChooseUs';
import WorkingProcess from './components/WorkingProcess';
import CTASection from './components/CTASection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

export default function App() {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [selectedService, setSelectedService] = useState('');
  const [selectionToken, setSelectionToken] = useState(0);

  const handleSelectServiceAndOpenForm = useCallback((serviceName = '') => {
    if (serviceName) {
      setSelectedService(serviceName);
    }
    setSelectionToken((prev) => prev + 1);
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const handlePreviewSelect = useCallback((slideIndex) => {
    setActiveSlideIndex(slideIndex);
    document.getElementById('audit-services')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1E293B]">
      <Navbar
        onRequestQuote={() => handleSelectServiceAndOpenForm('')}
        onSelectAuditSlide={handlePreviewSelect}
      />
      <main className="flex-1">
        <HeroSection onRequestQuote={handleSelectServiceAndOpenForm} />
        <ServiceSlides
          activeIndex={activeSlideIndex}
          onChangeIndex={setActiveSlideIndex}
          onEnquireService={handleSelectServiceAndOpenForm}
        />
        <OtherServices onSelectService={handleSelectServiceAndOpenForm} />
        <AboutSection />
        <IndustriesSection />
        <WhyChooseUs />
        <WorkingProcess />
        <CTASection onRequestQuote={handleSelectServiceAndOpenForm} />
        <ContactSection
          selectedService={selectedService}
          selectionToken={selectionToken}
        />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
