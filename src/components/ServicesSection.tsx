import {
  ArrowUpRight,
  Camera,
  Code2,
  GraduationCap,
  Palette,
  PenTool,
  TrendingUp,
} from 'lucide-react';
import React from 'react';
import {SERVICES_LIST, ServiceItem} from '../data/portfolioData';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

const ServiceIcon: React.FC<{name: ServiceItem['iconName']}> = ({name}) => {
  const iconClass = 'w-7 h-7 sm:w-8 sm:h-8 text-[#D4AF37]';
  switch (name) {
    case 'Code2':
      return <Code2 className={iconClass} />;
    case 'Palette':
      return <Palette className={iconClass} />;
    case 'TrendingUp':
      return <TrendingUp className={iconClass} />;
    case 'PenTool':
      return <PenTool className={iconClass} />;
    case 'GraduationCap':
      return <GraduationCap className={iconClass} />;
    case 'Camera':
      return <Camera className={iconClass} />;
  }
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectService,
}) => {
  return (
    <section id="services" className="py-16 sm:py-24 scroll-mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-14">
          <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#F5F5F5] tracking-tight text-balance">
            My <span className="text-[#D4AF37]">Services</span>
          </h2>
        </div>

        {/* 2-column grid on mobile, 3-column grid on desktop */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-6">
          {SERVICES_LIST.map((service) => (
            <article
              key={service.id}
              className="group flex flex-col justify-between bg-[#1A1A1A] border border-[#D4AF37]/15/90 rounded-2xl p-4 sm:p-7 hover:border-[#D4AF37]/70 transition-all duration-200 hover:-translate-y-1"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4 sm:mb-6">
                  <div className="inline-flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-[#1A1A1A] border border-[#D4AF37]/15">
                    <ServiceIcon name={service.iconName} />
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectService(service.title)}
                    aria-label={`Inquire about ${service.title}`}
                    title={`Inquire about ${service.title}`}
                    className="inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#D4AF37] text-[#0A0A0A] group-hover:bg-[#D4AF37] group-hover:rotate-45 transition-all duration-200 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] cursor-pointer"
                  >
                    <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5" />
                  </button>
                </div>

                <h3 className="font-serif-display text-base sm:text-xl font-bold text-[#D4AF37] mb-2 sm:mb-3 leading-snug">
                  {service.title}
                </h3>
                <p className="text-[#B0B0B0] text-xs sm:text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
