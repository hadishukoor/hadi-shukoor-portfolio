import React, { useState, useEffect } from 'react';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TechMarquee } from './components/TechMarquee';
import { IntroTextLayer } from './components/IntroTextLayer';
import { PhilosophySection } from './components/PhilosophySection';
import { WorkflowSection } from './components/WorkflowSection';
import { PersonalIntro } from './components/PersonalIntro';
import { ExperienceSection } from './components/ExperienceSection';
import { SelectedWork } from './components/SelectedWork';
import { EngineeringTerritory } from './components/EngineeringTerritory';
import { StackSection } from './components/StackSection';
import { AIEngineeringSection } from './components/AIEngineeringSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ContactModal } from './components/ContactModal';
import { FloatingChat } from './components/FloatingChat';
import { IntroLoader } from './components/IntroLoader';

function PortfolioApp() {
  const [contactOpen, setContactOpen] = useState(false);
  const [detailedInquiry, setDetailedInquiry] = useState(false);
  const [selectedService, setSelectedService] = useState('');
  const [activeSection, setActiveSection] = useState('hero');

  const scrollToSection = (sectionId: string, record = true) => {
    const aliases: Record<string, string> = { workflow: 'philosophy', territory: 'stack', 'ai-engineering': 'philosophy' };
    const id = aliases[sectionId] || sectionId;
    const element = document.getElementById(id);
    if (!element) return;
    if (record && location.hash !== `#${id}`) history.pushState(null, '', `#${id}`);
    element.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    element.tabIndex = -1; element.focus({ preventScroll: true });
    setActiveSection(id);
  };
  useEffect(() => {
    const navigate = () => scrollToSection(location.hash.slice(1) || 'hero', false);
    if (location.hash) requestAnimationFrame(navigate);
    window.addEventListener('popstate', navigate);
    window.addEventListener('hashchange', navigate);
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) setActiveSection(entry.target.id);
    }, { rootMargin: '-15% 0px -65% 0px' });
    document.querySelectorAll('main section[id]').forEach(section => observer.observe(section));
    return () => { observer.disconnect(); window.removeEventListener('popstate', navigate); window.removeEventListener('hashchange', navigate); };
  }, []);

  const handleOpenQuickContact = () => {
    setDetailedInquiry(false);
    setSelectedService('');
    setContactOpen(true);
  };

  const handleOpenDetailedInquiry = (serviceType = '') => {
    setSelectedService(serviceType);
    setDetailedInquiry(true);
    setContactOpen(true);
  };

  return (
    <div className="home-page min-h-screen bg-[#e3d9d1] text-[#363636] relative selection:bg-[#248a61] selection:text-white transition-colors duration-300 overflow-x-hidden">
      {/* System Initializing Engineering Intro Loader */}
      <IntroLoader />

      {/* Fixed Navigation Bar with Language Switcher */}
      <Navbar
        onOpenContact={handleOpenQuickContact}
        onNavigate={scrollToSection}
        activeSection={activeSection}
      />

      {/* Main Portfolio Architecture */}
      <main>
        {/* 1. Hero Section */}
        <Hero
          onExploreWork={() => scrollToSection('work')}
          onOpenContact={handleOpenQuickContact}
        />

        <SelectedWork />
        <PersonalIntro onExploreExperience={() => scrollToSection('experience')} onOpenContact={handleOpenQuickContact} />
        <ExperienceSection />
        <StackSection />
        <PhilosophySection />

        {/* 12. Main Page Direct Contact Hub */}
        <ContactSection onOpenDetailedInquiry={() => handleOpenDetailedInquiry()} />
      </main>

      {/* 13. Footer */}
      <Footer
        onNavigate={scrollToSection}
        onOpenContact={handleOpenQuickContact}
      />

      {/* 14. Project / Connection Modal */}
      <ContactModal
        isOpen={contactOpen}
        onClose={() => setContactOpen(false)}
        preselectedService={selectedService}
        defaultToDetailedForm={detailedInquiry}
      />

      {/* 15. Floating Message Hadi Button */}
      <FloatingChat onOpenContact={handleOpenQuickContact} />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <PortfolioApp />
    </LanguageProvider>
  );
}
