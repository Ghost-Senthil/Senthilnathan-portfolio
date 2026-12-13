import React from 'react';
import {HERO_PROFILE} from '../data/portfolioData';
import {SocialIcon} from './SkillIcons';

interface FooterProps {
  heroName: string;
}

export const Footer: React.FC<FooterProps> = ({heroName}) => {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800/80 bg-[#020817] py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs sm:text-sm text-slate-400 text-center sm:text-left">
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
              className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-slate-800 text-slate-400 hover:border-[#80F04A] hover:text-[#80F04A] transition-colors"
            >
              <SocialIcon name={social.name} className="w-3.5 h-3.5" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};
