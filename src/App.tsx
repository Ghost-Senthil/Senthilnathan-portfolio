/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useEffect, useState} from 'react';
import {ContactSection} from './components/ContactSection';
import {Footer} from './components/Footer';
import {Header, NAV_SECTIONS} from './components/Header';
import {HeroSection} from './components/HeroSection';
import {ProjectsSection} from './components/ProjectsSection';
import {ResumeSection} from './components/ResumeSection';
import {ServicesSection} from './components/ServicesSection';
import {HERO_PROFILE} from './data/portfolioData';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const [heroName, setHeroName] = useState<string>(() => {
    try {
      return (
        localStorage.getItem('coding_tiger_hero_name') || HERO_PROFILE.defaultName
      );
    } catch {
      return HERO_PROFILE.defaultName;
    }
  });

  const handleUpdateHeroName = (nextName: string) => {
    setHeroName(nextName);
    try {
      localStorage.setItem('coding_tiger_hero_name', nextName);
    } catch {
      // Ignore storage failures
    }
  };

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  const handleSelectService = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    scrollToSection('contact');
  };

  useEffect(() => {
    const sectionIds = NAV_SECTIONS.map((s) => s.id);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target?.id) {
          setActiveSection(visible.target.id);
        }
      },
      {
        rootMargin: '-35% 0px -50% 0px',
        threshold: 0.05,
      },
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#020817] text-white flex flex-col">
      <Header activeSection={activeSection} onNavigate={scrollToSection} />

      <main className="flex-1">
        {/* 1. Home Section */}
        <HeroSection
          heroName={heroName}
          onUpdateHeroName={handleUpdateHeroName}
        />

        {/* 2. My Services Section */}
        <ServicesSection onSelectService={handleSelectService} />

        {/* 3. Resume Section (Experience, Education, Skills, About Me) */}
        <ResumeSection heroName={heroName} />

        {/* 4. Projects Section */}
        <ProjectsSection />

        {/* 5. Contact Section */}
        <ContactSection selectedService={selectedService} />
      </main>

      <Footer heroName={heroName} />
    </div>
  );
}
