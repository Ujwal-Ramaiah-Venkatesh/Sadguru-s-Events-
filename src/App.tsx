import { useCallback, useEffect, useState } from 'react';
import { BookingModal } from './components/BookingModal';
import { BrochuresSection } from './components/BrochuresSection';
import { CelebrationsGrid } from './components/CelebrationsGrid';
import { DesktopConcierge } from './components/DesktopConcierge';
import { ExperienceProcessSection } from './components/ExperienceProcessSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { MobileBottomNav } from './components/MobileBottomNav';
import { Navbar, NavSectionId } from './components/Navbar';
import { PackagesSection } from './components/PackagesSection';
import { RealMomentsGallery } from './components/RealMomentsGallery';
import { ServicesSection } from './components/ServicesSection';
import { SignatureShowcase } from './components/SignatureShowcase';
import { SplashLoader } from './components/SplashLoader';
import { TestimonialsAndContactSection } from './components/TestimonialsAndContactSection';
import { WeddingAccordion } from './components/WeddingAccordion';
import { PackageTier, SpotlightSetup } from './data/eventsData';

export function App() {
  const [activeSection, setActiveSection] = useState<NavSectionId>('home');
  const [modalOpen, setModalOpen] = useState(false);
  const [modalSubject, setModalSubject] = useState('');

  const handleNavigate = useCallback((id: NavSectionId) => {
    setActiveSection(id);
    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const openBooking = useCallback((subject = '') => {
    setModalSubject(subject);
    setModalOpen(true);
  }, []);

  const scrollToPackages = useCallback(() => {
    const el = document.getElementById('packages');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  // Live active-section highlighting matching the 5 primary nav items
  useEffect(() => {
    const sections: NavSectionId[] = ['home', 'services', 'brochures', 'gallery', 'contact'];
    const handleScroll = () => {
      if (window.scrollY < 160) {
        setActiveSection('home');
        return;
      }

      const scrollAnchor = window.scrollY + 180;
      let current: NavSectionId = 'home';
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollAnchor) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-canvas text-ink">
      <SplashLoader />

      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onBookClick={() => openBooking('Custom Event Consultation')}
      />

      <main>
        <Hero
          onViewPackages={scrollToPackages}
          onBookClick={() => openBooking('Wedding & Event Consultation')}
        />

        <CelebrationsGrid onSelectCategory={(label) => openBooking(label)} />

        <SignatureShowcase
          onBookSetup={(setup: SpotlightSetup) => openBooking(`Setup: ${setup.title}`)}
          onExploreGallery={() => handleNavigate('gallery')}
        />

        <ExperienceProcessSection />

        <WeddingAccordion onInquireCeremony={(title) => openBooking(`Ceremony: ${title}`)} />

        <PackagesSection
          onSelectPackage={(categoryLabel: string, tier: PackageTier) =>
            openBooking(`${categoryLabel} — ${tier.name} Package`)
          }
        />

        <ServicesSection onInquireService={(title) => openBooking(`Service: ${title}`)} />

        <BrochuresSection />

        <RealMomentsGallery />

        <TestimonialsAndContactSection />
      </main>

      <Footer onNavigate={handleNavigate} />

      <MobileBottomNav activeSection={activeSection} onNavigate={handleNavigate} />

      <DesktopConcierge />

      <BookingModal
        open={modalOpen}
        initialSubject={modalSubject}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}

export default App;
