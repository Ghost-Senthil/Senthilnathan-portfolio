import React, {useState} from 'react';
import {
  ABOUT_DETAILS,
  EDUCATION_ITEMS,
  EXPERIENCE_ITEMS,
  RESUME_COPY,
  SKILLS_LIST,
} from '../data/portfolioData';
import {TechLogo} from './SkillIcons';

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
            <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-white tracking-tight mb-4 text-balance">
              Why Hire <span className="text-[#80F04A]">Me?</span>
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-7">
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
                    className={`w-full text-center py-3.5 px-5 rounded-xl font-medium text-sm sm:text-base transition-all duration-200 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#80F04A] cursor-pointer ${
                      isSelected
                        ? 'bg-[#80F04A] text-[#020817] font-semibold shadow-[0_0_20px_rgba(128,240,74,0.18)]'
                        : 'bg-[#111827] text-slate-200 border border-slate-800 hover:border-[#80F04A]/60 hover:text-white'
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
              <h3 className="font-serif-display text-2xl sm:text-3xl font-bold text-white tracking-tight mb-3">
                {firstWord}{' '}
                <span className="text-[#80F04A]">{restHeading}</span>
              </h3>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl">
                {tabMeta.description}
              </p>
            </div>

            {activeTab === 'experience' && (
              <div className="resume-scroll max-h-[430px] overflow-y-auto pr-2 sm:pr-3">
                <div className="relative pl-6 sm:pl-8 space-y-5 before:content-[''] before:absolute before:left-[7px] before:top-3 before:bottom-3 before:w-[2px] before:bg-slate-800">
                  {EXPERIENCE_ITEMS.map((item) => (
                    <article
                      key={item.id}
                      className="relative bg-[#111827] border border-slate-800/90 rounded-xl p-5 sm:p-6 hover:border-[#80F04A]/60 transition-colors"
                    >
                      {/* Green timeline indicator node */}
                      <span
                        aria-hidden="true"
                        className="absolute -left-[25px] sm:-left-[33px] top-6 w-3.5 h-3.5 rounded-full bg-[#80F04A] ring-4 ring-[#020817]"
                      />
                      <div className="text-xs sm:text-sm font-medium text-[#80F04A] tabular-nums mb-1.5">
                        {item.date}
                      </div>
                      <h4 className="font-serif-display text-lg sm:text-xl font-bold text-white mb-1">
                        {item.title}
                      </h4>
                      <div className="text-sm font-medium text-slate-300 mb-3">
                        {item.company}
                      </div>
                      <p className="text-slate-400 text-sm leading-relaxed">
                        {item.description}
                      </p>
                    </article>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'education' && (
              <div className="resume-scroll max-h-[430px] overflow-y-auto pr-2 sm:pr-3">
                <div className="relative pl-6 sm:pl-8 space-y-5 before:content-[''] before:absolute before:left-[7px] before:top-3 before:bottom-3 before:w-[2px] before:bg-slate-800">
                  {EDUCATION_ITEMS.map((item) => (
                    <article
                      key={item.id}
                      className="relative bg-[#111827] border border-slate-800/90 rounded-xl p-5 sm:p-6 hover:border-[#80F04A]/60 transition-colors"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute -left-[25px] sm:-left-[33px] top-6 w-3.5 h-3.5 rounded-full bg-[#80F04A] ring-4 ring-[#020817]"
                      />
                      <div className="text-xs sm:text-sm font-medium text-[#80F04A] tabular-nums mb-1.5">
                        {item.date}
                      </div>
                      <h4 className="font-serif-display text-lg sm:text-xl font-bold text-white mb-1">
                        {item.degree}
                      </h4>
                      <div className="text-sm font-medium text-slate-300 mb-3">
                        {item.institution}
                      </div>
                      <p className="text-slate-400 text-sm leading-relaxed">
                        {item.description}
                      </p>
                    </article>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'skills' && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {SKILLS_LIST.map((skill) => (
                  <div
                    key={skill.id}
                    className="group aspect-square bg-[#111827] border border-slate-800/90 rounded-xl p-4 flex flex-col items-center justify-center text-center hover:border-[#80F04A] hover:-translate-y-1 transition-all duration-200"
                  >
                    <div className="mb-3 transition-transform duration-200 group-hover:scale-110">
                      <TechLogo id={skill.id} className="w-11 h-11 sm:w-12 sm:h-12" />
                    </div>
                    <span className="font-medium text-sm sm:text-base text-white group-hover:text-[#80F04A] transition-colors">
                      {skill.name}
                    </span>
                    <span className="mt-1 text-xs text-slate-400">
                      {skill.category}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'about' && (
              <div className="space-y-6">
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed bg-[#111827] border border-slate-800/90 rounded-xl p-5 sm:p-6">
                  I specialize in full-stack JavaScript architecture, clean user
                  interface engineering, and mentoring growing developers. From
                  rapid MVP builds to scalable production systems, I focus on
                  clarity, accessibility, and long-term maintainability.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {ABOUT_DETAILS.map((detail) => (
                    <div
                      key={detail.label}
                      className="bg-[#111827] border border-slate-800/90 rounded-xl px-5 py-4 flex items-center justify-between gap-4"
                    >
                      <span className="text-xs sm:text-sm text-slate-400 shrink-0">
                        {detail.label}
                      </span>
                      <span className="text-sm sm:text-base font-medium text-white text-right">
                        {detail.label === 'Name' ? heroName : detail.value}
                      </span>
                    </div>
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
