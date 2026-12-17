import {
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  X,
} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import React, {useEffect, useState} from 'react';
import {PROJECTS_LIST, ProjectItem} from '../data/portfolioData';
import {SocialIcon} from './SkillIcons';

export const ProjectsSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [previewProject, setPreviewProject] = useState<ProjectItem | null>(
    null,
  );
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const currentProject = PROJECTS_LIST[activeIndex];
  const total = PROJECTS_LIST.length;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    if (!previewProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPreviewProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [previewProject]);

  return (
    <section id="projects" className="py-16 sm:py-24 scroll-mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-14">
          <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#F5F5F5] tracking-tight text-balance">
            Latest <span className="text-[#D4AF37]">Projects</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Project Number, Details, Tech Stack, Action Buttons */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentProject.id}
                initial={{opacity: 0, y: 10}}
                animate={{opacity: 1, y: 0}}
                exit={{opacity: 0, y: -10}}
                transition={{duration: 0.2}}
              >
                <div className="font-serif-display text-5xl sm:text-6xl font-bold text-transparent [-webkit-text-stroke:1.5px_#D4AF37] tabular-nums mb-4 select-none">
                  {currentProject.number}
                </div>

                <h3 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#F5F5F5] mb-3 text-balance">
                  {currentProject.title}
                </h3>

                <p className="text-[#B0B0B0] text-sm sm:text-base leading-relaxed mb-5">
                  {currentProject.description}
                </p>

                {/* Unboxed neon green tech stack with middot separators */}
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm font-medium text-[#D4AF37] mb-6">
                  {currentProject.techStack.map((tech, idx) => (
                    <React.Fragment key={tech}>
                      <span>{tech}</span>
                      {idx < currentProject.techStack.length - 1 && (
                        <span aria-hidden="true" className="text-slate-500">
                          ·
                        </span>
                      )}
                    </React.Fragment>
                  ))}
                </div>

                <div className="border-t border-[#D4AF37]/15 pt-6 flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setPreviewProject(currentProject)}
                    aria-label={`Preview ${currentProject.title}`}
                    title="Website Preview"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1A1A1A] border border-[#D4AF37]/25 text-[#F5F5F5] text-sm font-medium hover:bg-[#D4AF37] hover:text-[#0A0A0A] hover:border-[#D4AF37] transition-all duration-200 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] cursor-pointer"
                  >
                    <span>Live Preview</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>

                  <a
                    href={currentProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${currentProject.title} GitHub repository`}
                    title="GitHub Repository"
                    className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#1A1A1A] border border-[#D4AF37]/25 text-[#F5F5F5] hover:bg-[#D4AF37] hover:text-[#0A0A0A] hover:border-[#D4AF37] transition-all duration-200 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
                  >
                    <SocialIcon name="GitHub" className="w-5 h-5" />
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Column: Large Project Preview Image & Circular Carousel Arrows */}
          <div className="lg:col-span-7 order-1 lg:order-2">
            <div className="relative rounded-2xl overflow-hidden bg-[#1A1A1A] border border-[#D4AF37]/15 aspect-[16/10] shadow-2xl">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentProject.id}
                  initial={{opacity: 0, scale: 0.985}}
                  animate={{opacity: 1, scale: 1}}
                  exit={{opacity: 0, scale: 0.985}}
                  transition={{duration: 0.22}}
                  className="w-full h-full"
                >
                  {failedImages[currentProject.id] ? (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#1A1A1A] to-[#0A0A0A] p-8 text-center">
                      <span className="font-serif-display text-4xl font-bold text-[#D4AF37] tabular-nums mb-2">
                        {currentProject.number}
                      </span>
                      <span className="font-serif-display text-xl text-[#F5F5F5]">
                        {currentProject.title}
                      </span>
                    </div>
                  ) : (
                    <img
                      src={currentProject.image}
                      alt={`${currentProject.title} interface preview`}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({
                          ...prev,
                          [currentProject.id]: true,
                        }))
                      }
                      className="w-full h-full object-cover object-center cursor-pointer"
                      onClick={() => setPreviewProject(currentProject)}
                    />
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Carousel Controls */}
            <div className="mt-5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                {PROJECTS_LIST.map((proj, idx) => (
                  <button
                    key={proj.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`View project ${proj.number}: ${proj.title}`}
                    className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                      idx === activeIndex
                        ? 'w-7 bg-[#D4AF37]'
                        : 'w-2.5 bg-slate-700 hover:bg-slate-500'
                    }`}
                  />
                ))}
                <span className="ml-3 text-xs sm:text-sm text-[#B0B0B0] tabular-nums">
                  {currentProject.number} / 0{total}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous project"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#1A1A1A] border border-[#D4AF37]/25 text-[#F5F5F5] hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next project"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#1A1A1A] border border-[#D4AF37]/25 text-[#F5F5F5] hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Project Preview Modal */}
      {previewProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="preview-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          onClick={() => setPreviewProject(null)}
        >
          <div
            className="relative w-full max-w-3xl bg-[#1A1A1A] border border-[#D4AF37]/15 rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#D4AF37]/15">
              <div>
                <span className="text-xs font-medium text-[#D4AF37] tabular-nums">
                  Project {previewProject.number} · {previewProject.category}
                </span>
                <h4
                  id="preview-modal-title"
                  className="font-serif-display text-xl sm:text-2xl font-bold text-[#F5F5F5]"
                >
                  {previewProject.title}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setPreviewProject(null)}
                aria-label="Close project preview"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#1A1A1A] border border-[#D4AF37]/25 text-[#B0B0B0] hover:text-[#F5F5F5] hover:border-[#D4AF37] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-5 max-h-[80vh] overflow-y-auto">
              <div className="rounded-xl overflow-hidden border border-[#D4AF37]/15 bg-[#0A0A0A] aspect-[16/9]">
                {failedImages[previewProject.id] ? (
                  <div className="w-full h-full flex items-center justify-center text-[#B0B0B0]">
                    {previewProject.title}
                  </div>
                ) : (
                  <img
                    src={previewProject.image}
                    alt={`${previewProject.title} full preview`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                )}
              </div>

              <p className="text-[#B0B0B0] text-sm sm:text-base leading-relaxed">
                {previewProject.description}
              </p>

              <div className="space-y-2">
                <div className="text-xs font-semibold text-[#B0B0B0]">
                  Key Deliverables
                </div>
                <ul className="space-y-2">
                  {previewProject.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2.5 text-sm text-slate-200"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-[#D4AF37]/15">
                <div className="text-sm font-medium text-[#D4AF37]">
                  {previewProject.techStack.join(' · ')}
                </div>
                <div className="flex items-center gap-3">
                  <a
                    href={previewProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1A1A1A] border border-[#D4AF37]/25 text-[#F5F5F5] text-sm font-medium hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors"
                  >
                    <SocialIcon name="GitHub" className="w-4 h-4" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={previewProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#D4AF37] text-[#0A0A0A] text-sm font-semibold hover:bg-[#FFD700] transition-colors"
                  >
                    <span>Visit Site</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
