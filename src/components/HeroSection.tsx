import {Check, Download, Pencil, X} from 'lucide-react';
import React, {useEffect, useState} from 'react';
import {HERO_PROFILE} from '../data/portfolioData';
import {triggerCvDownload} from '../utils/downloadCv';
import {SocialIcon} from './SkillIcons';

interface HeroSectionProps {
  heroName: string;
  onUpdateHeroName: (name: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  heroName,
  onUpdateHeroName,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [draftName, setDraftName] = useState(heroName);
  const [imgFailed, setImgFailed] = useState(false);
  const [cvDownloaded, setCvDownloaded] = useState(false);

  useEffect(() => {
    setDraftName(heroName);
  }, [heroName]);

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = draftName.trim();
    if (cleaned) {
      onUpdateHeroName(cleaned);
    } else {
      setDraftName(heroName);
    }
    setIsEditing(false);
  };

  const handleDownloadCv = () => {
    triggerCvDownload(heroName);
    setCvDownloaded(true);
    setTimeout(() => setCvDownloaded(false), 3000);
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
              {isEditing ? (
                <form
                  onSubmit={handleSaveName}
                  className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-2 w-full max-w-md"
                >
                  <label htmlFor="hero-name-input" className="sr-only">
                    Edit portfolio name
                  </label>
                  <input
                    id="hero-name-input"
                    type="text"
                    value={draftName}
                    onChange={(e) => setDraftName(e.target.value)}
                    maxLength={40}
                    autoFocus
                    className="flex-1 min-w-[200px] px-4 py-2 rounded-lg bg-[#111827] border border-[#80F04A] text-white font-serif-display text-2xl sm:text-3xl focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Save name"
                    className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-[#80F04A] text-[#020817] hover:bg-[#93f564] transition-colors"
                  >
                    <Check className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setDraftName(heroName);
                      setIsEditing(false);
                    }}
                    aria-label="Cancel editing"
                    className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-[#111827] border border-slate-700 text-slate-300 hover:text-white transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </form>
              ) : (
                <div className="inline-flex items-center justify-center lg:justify-start gap-3 group">
                  <h1 className="font-serif-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight text-balance">
                    {heroName}
                  </h1>
                  <button
                    type="button"
                    onClick={() => setIsEditing(true)}
                    title="Edit display name"
                    aria-label="Edit display name"
                    className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#111827] border border-slate-800 text-slate-400 hover:text-[#80F04A] hover:border-[#80F04A] transition-colors focus-visible:outline-2 focus-visible:outline-[#80F04A]"
                  >
                    <Pencil className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>

            <p className="font-serif-display text-2xl sm:text-3xl font-semibold text-white mb-6">
              I&apos;m <span className="text-[#80F04A]">Mentor</span>
            </p>

            <p className="text-slate-300 text-base sm:text-[17px] leading-relaxed max-w-xl mx-auto lg:mx-0 mb-8">
              {HERO_PROFILE.intro}
            </p>

            {/* Download CV + Social Icon Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-6">
              <button
                type="button"
                onClick={handleDownloadCv}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3 rounded-full bg-[#80F04A] text-[#020817] font-semibold text-sm sm:text-base hover:bg-[#93f564] transition-all duration-200 shadow-[0_0_24px_rgba(128,240,74,0.22)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#80F04A] cursor-pointer"
              >
                {cvDownloaded ? (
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
                    className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#80F04A]/70 text-[#80F04A] bg-[#020817] hover:bg-[#80F04A] hover:text-[#020817] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#80F04A]"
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
                className="absolute inset-2 rounded-full bg-[radial-gradient(circle,rgba(128,240,74,0.18)_0%,rgba(6,16,38,0.55)_52%,rgba(2,8,23,0)_76%)] pointer-events-none"
              />

              {/* Rotating Segmented Neon-Green Ring */}
              <svg
                viewBox="0 0 400 400"
                aria-hidden="true"
                className="absolute inset-0 w-full h-full animate-spin-ring pointer-events-none drop-shadow-[0_0_10px_rgba(128,240,74,0.6)]"
              >
                <circle
                  cx="200"
                  cy="200"
                  r="191"
                  fill="none"
                  stroke="#80F04A"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeDasharray="135 45 55 45 145 45"
                />
              </svg>

              {/* Inner Circular Portrait Frame with Thin Glowing Green Border */}
              <div className="relative w-[86%] h-[86%] rounded-full overflow-hidden bg-gradient-to-br from-[#070E1E] via-[#030917] to-[#000000] border-2 border-[#80F04A]/85 shadow-[0_0_28px_rgba(128,240,74,0.32)]">
                {imgFailed ? (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#0F172A] to-[#020817] text-center p-6">
                    <span className="font-serif-display text-4xl font-bold text-[#80F04A]">
                      {heroName
                        .split(' ')
                        .map((part) => part[0])
                        .join('')
                        .slice(0, 2)
                        .toUpperCase()}
                    </span>
                    <span className="mt-2 text-sm text-slate-300">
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
