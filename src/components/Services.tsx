import React, { useRef, useState } from 'react';
import { SERVICES } from '../data/projects';
import { Sparkles, Car, Sun, Printer, ChevronDown, ChevronUp, Check } from 'lucide-react';

interface ServicesProps {
  onSelectService: (serviceName: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onSelectService }) => {
  const [expandedId, setExpandedId] = useState<string | null>('car-wrap');
  const gridRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const grid = gridRef.current;
    if (!grid) return;
    grid.setAttribute('data-active', 'true');

    for (let i = 0; i < cardRefs.current.length; i++) {
      const card = cardRefs.current[i];
      if (!card) continue;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
      card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
    }
  };

  const handleMouseLeave = () => {
    gridRef.current?.setAttribute('data-active', 'false');
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Car':
        return <Car className="w-6 h-6 text-[#D4FF3F]" />;
      case 'Sun':
        return <Sun className="w-6 h-6 text-[#60A5FA]" />;
      case 'Printer':
        return <Printer className="w-6 h-6 text-[#34D399]" />;
      case 'Sparkles':
      default:
        return <Sparkles className="w-6 h-6 text-[#FBBF24]" />;
    }
  };

  return (
    <section id="services" className="py-24 bg-[#0E0F12] border-t border-[#1E293B]/60 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#151C28] border border-[#1E293B] rounded-full text-xs font-mono text-[#D4FF3F] uppercase mb-4">
              Експертиза & Услуги
            </div>
            <h2 className="text-4xl sm:text-6xl font-black text-[#F4F4F0] tracking-tight">
              КАКВО ПРАВИМ <span className="text-[#D4FF3F]">НАЙ-ЧЕСТО.</span>
            </h2>
          </div>
          <p className="text-[#94A3B8] max-w-md text-sm md:text-base font-light leading-relaxed">
            Практични рекламни решения — от първия дизайн до готовия монтаж.
          </p>
        </div>

        {/* Services Grid with cursor-tracking spotlight glow */}
        <div
          ref={gridRef}
          data-active="false"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="services-spotlight-grid grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {SERVICES.map((service, index) => {
            const isExpanded = expandedId === service.id;
            return (
              <div
                key={service.id}
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                data-expanded={isExpanded ? 'true' : 'false'}
                onClick={() => setExpandedId(isExpanded ? null : service.id)}
                className="service-spotlight-card group cursor-pointer shadow-xl"
              >
                <div className="service-spotlight-inner p-8 flex flex-col justify-between">
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-14 h-14 bg-[#0E0F12] border border-[#1E293B] flex items-center justify-center rounded-xl group-hover:scale-110 transition-transform">
                        {getIcon(service.icon)}
                      </div>
                      <button
                        type="button"
                        className={`w-10 h-10 rounded-full bg-[#0E0F12] border flex items-center justify-center text-[#F4F4F0] transition-colors ${
                          isExpanded
                            ? 'border-[#D4FF3F]/60'
                            : 'border-[#1E293B] group-hover:border-[#D4FF3F]'
                        }`}
                        aria-label={isExpanded ? 'Свий детайлите' : 'Разгъни детайлите'}
                      >
                        {isExpanded ? (
                          <ChevronUp className="w-4 h-4 text-[#D4FF3F]" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </button>
                    </div>

                    <span className="text-xs font-mono text-[#94A3B8] uppercase tracking-wider block mb-2">
                      {service.tagline}
                    </span>
                    <h3
                      className={`text-2xl font-black mb-3 transition-colors ${
                        isExpanded ? 'text-[#D4FF3F]' : 'text-[#F4F4F0] group-hover:text-[#D4FF3F]'
                      }`}
                    >
                      {service.title}
                    </h3>
                    <p className="text-sm text-[#94A3B8] font-light leading-relaxed mb-6">
                      {service.description}
                    </p>
                  </div>

                  {/* Expandable Deliverables */}
                  {isExpanded && (
                    <div className="relative z-10 pt-6 border-t border-[#1E293B] animate-fadeIn">
                      <h4 className="text-xs font-mono uppercase tracking-widest text-[#D4FF3F] mb-3">
                        Включени резултати и етапи:
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-6">
                        {service.deliverables.map((deliv, idx) => (
                          <div key={idx} className="flex items-center gap-2 text-xs text-[#F4F4F0]">
                            <Check className="w-3.5 h-3.5 text-[#D4FF3F] shrink-0" />
                            <span>{deliv}</span>
                          </div>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectService(service.title);
                        }}
                        className="w-full bg-[#D4FF3F] text-[#0E0F12] font-bold py-3 text-xs uppercase tracking-wider hover:scale-[1.02] transition-transform shadow-lg"
                      >
                        Заяви {service.title}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
