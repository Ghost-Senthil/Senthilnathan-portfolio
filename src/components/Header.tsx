import {Menu, X} from 'lucide-react';
import React, {useState} from 'react';
import {HERO_PROFILE} from '../data/portfolioData';
import {SocialIcon} from './SkillIcons';

export interface NavSection {
  id: string;
  label: string;
}

export const NAV_SECTIONS: NavSection[] = [
  {id: 'home', label: 'Home'},
  {id: 'services', label: 'Services'},
  {id: 'resume', label: 'Resume'},
  {id: 'projects', label: 'Projects'},
  {id: 'contact', label: 'Contact'},
];

interface HeaderProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export const Header: React.FC<HeaderProps> = ({activeSection, onNavigate}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    onNavigate(sectionId);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#0A0A0A]/95 backdrop-blur-md border-b border-[#D4AF37]/20/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Logo + Portfolio Title */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="inline-flex items-center gap-2.5 text-white hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37] rounded"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 32 32"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <rect
              x="2"
              y="2"
              width="28"
              height="28"
              rx="7"
              fill="#1A1A1A"
              stroke="#D4AF37"
              strokeWidth="2"
            />
            <path
              d="M11 11L7 16L11 21M21 11L25 16L21 21M18 9L14 23"
              stroke="#D4AF37"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="font-serif-display text-xl sm:text-2xl font-bold tracking-tight text-white">
            Senthilnathan<span className="text-[#FFD700]">.</span>
          </span>
        </a>

        {/* Zone 2: Desktop Single-Line Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_SECTIONS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37] rounded ${
                  isActive
                    ? 'text-[#D4AF37]'
                    : 'text-[#B0B0B0] hover:text-[#D4AF37]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-0.5 bg-[#D4AF37] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary CTA (Desktop) + Hamburger Toggle (Mobile) */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden lg:flex items-center gap-2">
            {HERO_PROFILE.socials.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${social.name} profile`}
                title={social.name}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#D4AF37]/25 text-[#B0B0B0] transition-colors hover:border-[#D4AF37] hover:text-[#D4AF37] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
              >
                <SocialIcon name={social.name} className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('contact');
            }}
            className="hidden md:inline-flex items-center justify-center px-5 py-2 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#FFD700] text-[#0A0A0A] text-sm font-semibold hover:brightness-110 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
          >
            Hire Me
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg bg-[#1A1A1A] border border-[#D4AF37]/20 text-white hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#D4AF37]/20 bg-[#0A0A0A] px-4 py-4 space-y-1"
        >
          {NAV_SECTIONS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`block px-4 py-3 rounded-lg text-base font-medium transition-colors ${
                  isActive
                    ? 'bg-[#1A1A1A] text-[#D4AF37]'
                    : 'text-[#B0B0B0] hover:bg-[#1A1A1A] hover:text-[#D4AF37]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <div className="pt-2">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('contact');
              }}
              className="block w-full text-center px-5 py-3 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#FFD700] text-[#0A0A0A] text-sm font-semibold hover:brightness-110 transition-colors"
            >
              Hire Me
            </a>
          </div>
          <div className="flex items-center justify-center gap-3 pt-4">
            {HERO_PROFILE.socials.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${social.name} profile`}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF37]/25 text-[#B0B0B0] transition-colors hover:border-[#D4AF37] hover:text-[#D4AF37] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
              >
                <SocialIcon name={social.name} className="h-4 w-4" />
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
};
