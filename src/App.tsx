import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServicesOverview } from './components/ServicesOverview';
import { DemoShowcase } from './components/DemoShowcase';
import { DetailedServices } from './components/DetailedServices';
import { Packages } from './components/Packages';
import { HowItWorks } from './components/HowItWorks';
import { ContactForm } from './components/ContactForm';
import { Footer } from './components/Footer';
import { LegalModal } from './components/LegalModal';
import { Language, APP_META, getInitialLanguage } from './i18n';

export default function App() {
  const [language, setLanguage] = useState<Language>(getInitialLanguage);
  const [selectedPackage, setSelectedPackage] = useState<
    'BASIC' | 'ADVANCED' | 'PREMIUM' | 'Allgemeine Anfrage'
  >('Allgemeine Anfrage');
  const [legalModalType, setLegalModalType] = useState<'impressum' | 'datenschutz' | null>(null);

  useEffect(() => {
    const meta = APP_META[language];
    document.documentElement.lang = meta.htmlLang;
    document.title = meta.title;
    try {
      window.localStorage.setItem('bells_language', language);
    } catch {
      // Ignore storage access errors in restricted iframes
    }
  }, [language]);

  const scrollToContact = () => {
    const elem = document.getElementById('contact');
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToDemo = () => {
    const elem = document.getElementById('demo-landingpage');
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectPackage = (pkg: 'BASIC' | 'ADVANCED' | 'PREMIUM') => {
    setSelectedPackage(pkg);
    scrollToContact();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F8F8] text-[#122526] overflow-x-hidden">
      {/* Top Header: Wordmark on left, DE/SI toggle & single CTA on right */}
      <Header
        language={language}
        onLanguageChange={setLanguage}
        onCtaClick={scrollToContact}
      />

      <main className="flex-1">
        {/* Section 1: Hero (BLUE: #57BBBD) */}
        <Hero
          language={language}
          onPrimaryCtaClick={scrollToContact}
          onSecondaryCtaClick={scrollToDemo}
        />

        {/* Section 2: Services & Who We Help (LIGHT: #FFFFFF) */}
        <ServicesOverview language={language} />

        {/* Section 3: Dedicated Demo Showcase (BLUE: #57BBBD) */}
        <DemoShowcase language={language} />

        {/* Detailed Service Sections & Interplay Journey */}
        <DetailedServices language={language} onCtaClick={scrollToContact} />

        {/* Section 4: Packages - BASIC, ADVANCED, PREMIUM (DARK: #122526) */}
        <Packages language={language} onSelectPackage={handleSelectPackage} />

        {/* Section 5: Collaboration & Transparency (LIGHT: #F8F8F8) */}
        <HowItWorks language={language} />

        {/* Section 6: Contact - Lead Form (BLUE: #57BBBD) */}
        <ContactForm
          language={language}
          selectedPackage={selectedPackage}
          onPrivacyClick={() => setLegalModalType('datenschutz')}
        />
      </main>

      {/* Footer (DARK: #122526) */}
      <Footer
        language={language}
        onOpenImpressum={() => setLegalModalType('impressum')}
        onOpenDatenschutz={() => setLegalModalType('datenschutz')}
      />

      {/* Modals for Impressum & Datenschutz */}
      <LegalModal
        language={language}
        type={legalModalType}
        onClose={() => setLegalModalType(null)}
      />
    </div>
  );
}

