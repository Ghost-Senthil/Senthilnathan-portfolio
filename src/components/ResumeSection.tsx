import React, {useState} from 'react';
import {
  ABOUT_DETAILS,
  EDUCATION_ITEMS,
  EXPERIENCE_ITEMS,
  RESUME_COPY,
  SKILLS_LIST,
  HERO_PROFILE,
} from '../data/portfolioData';
import {SocialIcon, TechLogo} from './SkillIcons';

type ResumeTab = 'experience' | 'education' | 'skills' | 'about';

const TAB_BUTTONS: {id: ResumeTab; label: string}[] = [
  {id: 'experience', label: 'Experience'},
  {id: 'education', label: 'Education'},
  {id: 'skills', label: 'Skills'},
  {id: 'about', label: 'About Me'},
];

interface ResumeSectionProps {
  heroName: string;
}

export const ResumeSection: React.FC<ResumeSectionProps> = ({heroName}) => {
  const [activeTab, setActiveTab] = useState<ResumeTab>('experience');

  const getTabMeta = () => {
    switch (activeTab) {
      case 'experience':
        return RESUME_COPY.experience;
      case 'education':
        return RESUME_COPY.education;
      case 'skills':
        return RESUME_COPY.skills;
      case 'about':
        return RESUME_COPY.about;
    }
  };

  const tabMeta = getTabMeta();
  const [firstWord, ...restWords] = tabMeta.heading.split(' ');
  const restHeading = restWords.join(' ');

  return (
    <section id="resume" className="py-16 sm:py-24 scroll-mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Why Hire Me + 4 Stacked Tab Buttons */}
          <div className="lg:col-span-4">
            <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-[#F5F5F5] tracking-tight mb-4 text-balance">
              Why Hire <span className="text-[#D4AF37]">Me?</span>
            </h2>
            <p className="text-[#B0B0B0] text-sm sm:text-base leading-relaxed mb-7">
              {RESUME_COPY.intro}
            </p>

            <div
              role="tablist"
              aria-label="Resume sections"
              className="flex flex-col gap-3"
            >
              {TAB_BUTTONS.map((tab) => {
                const isSelected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    type="button"
                    aria-selected={isSelected}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full text-center py-3.5 px-5 rounded-xl font-medium text-sm sm:text-base transition-all duration-200 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] cursor-pointer ${
                      isSelected
                        ? 'bg-[#D4AF37] text-[#0A0A0A] font-semibold shadow-[0_0_20px_rgba(212,175,55,0.18)]'
                        : 'bg-[#1A1A1A] text-[#B0B0B0] border border-[#D4AF37]/15 hover:border-[#D4AF37]/60 hover:text-[#F5F5F5]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Dynamic Heading, Description, and Tab Content */}
          <div className="lg:col-span-8" role="tabpanel">
            <div className="mb-6">
              <h3 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#F5F5F5] tracking-tight mb-3">
                {firstWord}{' '}
                <span className="text-[#D4AF37]">{restHeading}</span>
              </h3>
              <p className="text-[#B0B0B0] text-sm sm:text-base leading-relaxed max-w-2xl">
                {tabMeta.description}
              </p>
            </div>

            {activeTab === 'experience' && (
              <div className="resume-scroll max-h-[430px] overflow-y-auto pr-2 sm:pr-3">
                <div className="relative pl-6 sm:pl-8 space-y-5 before:content-[''] before:absolute before:left-[7px] before:top-3 before:bottom-3 before:w-[2px] before:bg-[#D4AF37]/25">
                  {EXPERIENCE_ITEMS.map((item) => (
                    <article
                      key={item.id}
                      className="relative bg-[#1A1A1A] border border-[#D4AF37]/15 rounded-xl p-5 sm:p-6 hover:border-[#D4AF37]/60 transition-colors"
                    >
                      {/* Green timeline indicator node */}
                      <span
                        aria-hidden="true"
                        className="absolute -left-[25px] sm:-left-[33px] top-6 w-3.5 h-3.5 rounded-full bg-[#D4AF37] ring-4 ring-[#0A0A0A]"
                      />
                      <div className="text-xs sm:text-sm font-medium text-[#D4AF37] tabular-nums mb-1.5">
                        {item.date}
                      </div>
                      <h4 className="font-serif-display text-lg sm:text-xl font-bold text-[#F5F5F5] mb-1">
                        {item.title}
                      </h4>
                      <div className="text-sm font-medium text-[#B0B0B0] mb-3">
                        {item.company}
                      </div>
                      <p className="text-[#B0B0B0] text-sm leading-relaxed">
                        {item.description}
                      </p>
                    </article>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'education' && (
              <div className="resume-scroll max-h-[430px] overflow-y-auto pr-2 sm:pr-3">
                <div className="relative pl-6 sm:pl-8 space-y-5 before:content-[''] before:absolute before:left-[7px] before:top-3 before:bottom-3 before:w-[2px] before:bg-[#D4AF37]/25">
                  {EDUCATION_ITEMS.map((item) => (
                    <article
                      key={item.id}
                      className="relative bg-[#1A1A1A] border border-[#D4AF37]/15 rounded-xl p-5 sm:p-6 hover:border-[#D4AF37]/60 transition-colors"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute -left-[25px] sm:-left-[33px] top-6 w-3.5 h-3.5 rounded-full bg-[#D4AF37] ring-4 ring-[#0A0A0A]"
                      />
                      {item.date && (
                        <div className="text-xs sm:text-sm font-medium text-[#D4AF37] tabular-nums mb-1.5">
                          {item.date}
                        </div>
                      )}
                      <div className="text-sm font-semibold text-[#D4AF37] mb-1.5">
                        {item.level}
                      </div>
                      <h4 className="font-serif-display text-lg sm:text-xl font-bold text-[#F5F5F5] mb-1">
                        {item.degree}
                      </h4>
                      <div className="text-sm font-medium text-[#B0B0B0] mb-3">
                        {item.institution}
                      </div>
                      <p className="text-[#B0B0B0] text-sm leading-relaxed">
                        {item.description}
                      </p>
                    </article>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'skills' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {['Programming', 'AI & Machine Learning', 'AI Tools & Development Platforms', 'Computer Skills'].map((group) => (
                  <div key={group} className="rounded-2xl border border-[#D4AF37]/20 bg-[#1A1A1A]/70 p-4 sm:p-5">
                    <h4 className="mb-3 text-sm font-semibold tracking-wide text-[#D4AF37]">{group}</h4>
                    <div className="grid grid-cols-1 gap-3">
                {SKILLS_LIST.filter((skill) => skill.category.startsWith(group)).map((skill) => (
                  <div
                    key={skill.name}
                    className="group min-h-[100px] bg-[#0A0A0A] border border-[#D4AF37]/15 rounded-xl p-4 flex items-center gap-4 hover:border-[#D4AF37]/70 hover:-translate-y-0.5 transition-all duration-200"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-sm font-bold text-[#D4AF37] transition-transform duration-200 group-hover:scale-105" aria-hidden="true">
                      {['google-ai-studio', 'antigravity', 'chatgpt'].includes(skill.id) ? skill.name.split(' ').map((word) => word[0]).join('').slice(0, 2) : <TechLogo id={skill.id} className="w-8 h-8" />}
                    </div>
                    <div className="min-w-0">
                      <span className="block font-medium text-sm sm:text-base text-[#F5F5F5] group-hover:text-[#D4AF37] transition-colors">
                        {skill.name}
                      </span>
                      <span className="mt-1 block text-xs leading-relaxed text-[#B0B0B0]">
                        {skill.category.replace(`${group} · `, '')}
                      </span>
                    </div>
                  </div>
                ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'about' && (
              <div className="space-y-6">
                <p className="text-[#B0B0B0] text-sm sm:text-base leading-relaxed bg-[#1A1A1A] border border-[#D4AF37]/15 rounded-xl p-5 sm:p-6">
                  {RESUME_COPY.about.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {ABOUT_DETAILS.map((detail) => (
                    <div
                      key={detail.label}
                      className="bg-[#1A1A1A] border border-[#D4AF37]/15 rounded-xl px-5 py-4 flex items-center justify-between gap-4"
                    >
                      <span className="text-xs sm:text-sm text-[#B0B0B0] shrink-0">
                        {detail.label}
                      </span>
                      <span className="text-sm sm:text-base font-medium text-[#F5F5F5] text-right">
                        {detail.label === 'Name' ? heroName : detail.value}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3" aria-label="Social profiles">
                  {HERO_PROFILE.socials.map((social) => (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/25 bg-[#1A1A1A] px-4 py-2.5 text-sm font-medium text-[#B0B0B0] transition-colors hover:border-[#D4AF37] hover:text-[#D4AF37] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
                    >
                      <SocialIcon name={social.name} className="h-4 w-4" />
                      <span>{social.name}</span>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
