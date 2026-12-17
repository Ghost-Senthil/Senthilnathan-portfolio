import {Check, Download, LoaderCircle} from 'lucide-react';
import React, {useState} from 'react';
import {HERO_PROFILE} from '../data/portfolioData';
import {triggerCvDownload} from '../utils/downloadCv';
import {SocialIcon} from './SkillIcons';

interface HeroSectionProps {
  heroName: string;
}

export const HeroSection: React.FC<HeroSectionProps> = ({heroName}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const [cvDownloaded, setCvDownloaded] = useState(false);
  const [isDownloadingCv, setIsDownloadingCv] = useState(false);

  const handleDownloadCv = async () => {
    if (isDownloadingCv) return;
    setIsDownloadingCv(true);
    try {
      await triggerCvDownload(heroName);
      setCvDownloaded(true);
      setTimeout(() => setCvDownloaded(false), 3000);
    } catch (error) {
      console.error('Resume PDF download failed:', error);
      window.alert('The resume PDF could not be generated. Please try again.');
    } finally {
      setIsDownloadingCv(false);
    }
  };

  return (
    <section
      id="home"
      className="pt-12 pb-20 sm:pt-16 sm:pb-24 lg:py-24 scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-10">
          {/* Left Side: Hero Copy & Actions */}
          <div className="lg:col-span-7 order-2 lg:order-1 text-center lg:text-left">
            <div className="mb-3">
              <div className="inline-flex items-center justify-center lg:justify-start">
                  <h1 className="font-serif-display text-4xl sm:text-5xl lg:text-6xl font-bold text-[#F5F5F5] tracking-tight text-balance">
                  {heroName}
                </h1>
              </div>
            </div>

            <p className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#F5F5F5] mb-6">
              <span className="bg-gradient-to-r from-[#D4AF37] to-[#FFD700] bg-clip-text text-transparent">{HERO_PROFILE.subtitle}</span>
            </p>

            <p className="text-[#B0B0B0] text-base sm:text-[17px] leading-relaxed max-w-xl mx-auto lg:mx-0 mb-8">
              {HERO_PROFILE.intro}
            </p>

            {/* Download CV + Social Icon Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-6">
              <button
                type="button"
                onClick={handleDownloadCv}
                disabled={isDownloadingCv}
                aria-busy={isDownloadingCv}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3 rounded-full bg-[#D4AF37] text-[#0A0A0A] font-semibold text-sm sm:text-base hover:bg-[#FFD700] transition-all duration-200 shadow-[0_0_20px_rgba(212,175,55,0.12)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] cursor-pointer"
              >
                {isDownloadingCv ? (
                  <>
                    <LoaderCircle className="w-4 h-4 animate-spin" />
                    <span>Preparing PDF...</span>
                  </>
                ) : cvDownloaded ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>CV Downloaded</span>
                  </>
                ) : (
                  <>
                    <span>Download CV</span>
                    <Download className="w-4 h-4" />
                  </>
                )}
              </button>

              <div
                aria-label="Social links"
                className="flex items-center gap-3.5"
              >
                {HERO_PROFILE.socials.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    title={social.name}
                    className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#D4AF37]/70 text-[#D4AF37] bg-[#0A0A0A] hover:bg-[#D4AF37] hover:text-[#0A0A0A] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
                  >
                    <SocialIcon name={social.name} className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Side: Circular Profile Photo with Glowing Green Border & Rotating Segmented Ring */}
          <div className="lg:col-span-5 order-1 lg:order-2 flex justify-center">
            <div className="relative w-72 h-72 sm:w-84 sm:h-84 lg:w-[400px] lg:h-[400px] flex items-center justify-center">
              {/* Subtle Dark Navy / Neon Green Ambient Glow Backdrop */}
              <div
                aria-hidden="true"
                className="absolute inset-2 rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.12)_0%,rgba(26,26,26,0.55)_52%,rgba(10,10,10,0)_76%)] pointer-events-none"
              />

              {/* Rotating Segmented Neon-Green Ring */}
              <svg
                viewBox="0 0 400 400"
                aria-hidden="true"
                className="absolute inset-0 w-full h-full animate-spin-ring pointer-events-none drop-shadow-[0_0_10px_rgba(212,175,55,0.6)]"
              >
                <circle
                  cx="200"
                  cy="200"
                  r="191"
                  fill="none"
                  stroke="#D4AF37"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeDasharray="135 45 55 45 145 45"
                />
              </svg>

              {/* Inner Circular Portrait Frame with Thin Glowing Green Border */}
              <div className="relative w-[86%] h-[86%] rounded-full overflow-hidden bg-gradient-to-br from-[#1A1A1A] via-[#111111] to-[#0A0A0A] border-2 border-[#D4AF37]/85 shadow-[0_0_28px_rgba(212,175,55,0.32)]">
                {imgFailed ? (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#1A1A1A] to-[#0A0A0A] text-center p-6">
                    <span className="font-serif-display text-4xl font-bold text-[#D4AF37]">
                      {heroName
                        .split(' ')
                        .map((part) => part[0])
                        .join('')
                        .slice(0, 2)
                        .toUpperCase()}
                    </span>
                    <span className="mt-2 text-sm text-[#B0B0B0]">
                      {heroName}
                    </span>
                  </div>
                ) : (
                  <img
                    src={HERO_PROFILE.avatarUrl}
                    alt={`${heroName} portrait`}
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="w-full h-full object-cover object-[50%_14%] scale-[1.04]"
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
