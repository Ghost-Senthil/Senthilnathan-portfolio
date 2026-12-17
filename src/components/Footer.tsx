import React from 'react';
import {HERO_PROFILE} from '../data/portfolioData';
import {SocialIcon} from './SkillIcons';

interface FooterProps {
  heroName: string;
}

export const Footer: React.FC<FooterProps> = ({heroName}) => {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#D4AF37]/20/80 bg-[#0A0A0A] py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs sm:text-sm text-[#B0B0B0] text-center sm:text-left">
          &copy; {year} {heroName}. All rights reserved.
        </p>

        <div className="flex items-center gap-3">
          {HERO_PROFILE.socials.map((social) => (
            <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.name}
              className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#D4AF37]/20 text-[#B0B0B0] hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors"
            >
              <SocialIcon name={social.name} className="w-3.5 h-3.5" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};
