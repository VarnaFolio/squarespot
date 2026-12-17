import React, { useEffect, useRef, useState } from 'react';
import { PROCESS_STEPS } from '../data/projects';
import { Compass, Lightbulb, Code2, Rocket } from 'lucide-react';

export const Process: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const desktopTrackFillRef = useRef<HTMLDivElement>(null);
  const mobileTrackFillRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [revealed, setRevealed] = useState(false);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setRevealed(true);
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const updateScrollState = () => {
      const steps = stepRefs.current;
      if (!steps[0]) return;

      const anchorY = window.innerHeight * 0.5;
      let closestIdx = 0;
      let minDist = Infinity;

      for (let i = 0; i < steps.length; i++) {
        const el = steps[i];
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        const centerY = rect.top + rect.height * 0.5;
        const dist = Math.abs(centerY - anchorY);
        if (dist < minDist) {
          minDist = dist;
          closestIdx = i;
        }
      }

      setActiveStep(closestIdx);

      // Compute continuous vertical progress between first and last step centers
      const firstEl = steps[0];
      const lastEl = steps[steps.length - 1];
      if (firstEl && lastEl) {
        const firstRect = firstEl.getBoundingClientRect();
        const lastRect = lastEl.getBoundingClientRect();
        const startY = firstRect.top + firstRect.height * 0.5;
        const endY = lastRect.top + lastRect.height * 0.5;
        const span = Math.max(1, endY - startY);
        const progress = Math.max(0, Math.min(1, (anchorY - startY) / span));
        const pct = `${Math.round(progress * 100)}%`;

        desktopTrackFillRef.current?.style.setProperty('--process-progress', pct);
        mobileTrackFillRef.current?.style.setProperty('--process-progress', pct);
      }
    };

    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState);
    return () => {
      window.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
    };
  }, []);

  const scrollToStep = (index: number) => {
    const el = stepRefs.current[index];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const getStepIcon = (index: number) => {
    switch (index) {
      case 0:
        return <Compass className="w-5 h-5 text-[#D4FF3F]" />;
      case 1:
        return <Lightbulb className="w-5 h-5 text-[#60A5FA]" />;
      case 2:
        return <Code2 className="w-5 h-5 text-[#34D399]" />;
      case 3:
        return <Rocket className="w-5 h-5 text-[#FBBF24]" />;
      default:
        return <Compass className="w-5 h-5 text-[#D4FF3F]" />;
    }
  };

  return (
    <section
      id="process"
      ref={sectionRef}
      className="py-28 lg:py-32 bg-[#111622] border-t border-[#1E293B]/60 relative"
    >
      <div className="max-w-[1180px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Column: Header + Sticky Vertical Progress Line */}
          <div className="lg:col-span-5 lg:sticky lg:top-[140px]">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#151C28] border border-[#1E293B] rounded-full text-xs font-mono text-[#D4FF3F] uppercase mb-4">
              Нашият работен процес
            </div>
            <h2 className="text-4xl sm:text-5xl font-black text-[#F4F4F0] tracking-tight mb-5 leading-[1.08]">
              ОТ ИДЕЯТА ДО <span className="text-[#D4FF3F]">ГОТОВИЯ МОНТАЖ.</span>
            </h2>
            <p className="text-[#94A3B8] text-base font-light leading-relaxed mb-10 max-w-md">
              Ясна последователност, точни размери и проверени материали на всяка стъпка.
            </p>

            {/* Desktop Sticky Vertical Progress Stepper */}
            <div className="hidden lg:block relative pl-8 py-2">
              {/* Background vertical rail */}
              <div className="absolute left-[11px] top-4 bottom-4 w-0.5 bg-[#1E293B] rounded-full overflow-hidden">
                <div
                  ref={desktopTrackFillRef}
                  className="process-vertical-fill w-full bg-[#D4FF3F] rounded-full shadow-[0_0_12px_rgba(212,255,63,0.5)]"
                />
              </div>

              <div className="space-y-6">
                {PROCESS_STEPS.map((step, idx) => {
                  const isActive = idx === activeStep;
                  const isPassed = idx <= activeStep;
                  return (
                    <button
                      key={step.step}
                      type="button"
                      onClick={() => scrollToStep(idx)}
                      className="relative flex items-center gap-4 text-left w-full group"
                    >
                      {/* Square Node on Track */}
                      <span
                        className={`absolute -left-8 w-6 h-6 border-2 flex items-center justify-center transition-all duration-300 ${
                          isActive
                            ? 'bg-[#D4FF3F] border-[#D4FF3F] scale-110 shadow-[0_0_12px_rgba(212,255,63,0.45)]'
                            : isPassed
                            ? 'bg-[#0E0F12] border-[#D4FF3F]'
                            : 'bg-[#0E0F12] border-[#1E293B] group-hover:border-[#94A3B8]'
                        }`}
                      >
                        <span
                          className={`w-2 h-2 transition-colors ${
                            isActive
                              ? 'bg-[#0E0F12]'
                              : isPassed
                              ? 'bg-[#D4FF3F]'
                              : 'bg-[#1E293B]'
                          }`}
                        />
                      </span>

                      <span
                        className={`text-xs font-mono transition-colors ${
                          isActive
                            ? 'text-[#D4FF3F] font-bold'
                            : isPassed
                            ? 'text-[#F4F4F0]'
                            : 'text-[#94A3B8] group-hover:text-[#F4F4F0]'
                        }`}
                      >
                        {step.step}
                      </span>
                      <span
                        className={`text-sm font-semibold transition-colors ${
                          isActive
                            ? 'text-[#F4F4F0]'
                            : 'text-[#94A3B8] group-hover:text-[#F4F4F0]'
                        }`}
                      >
                        {step.title}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Vertical Stacked Steps */}
          <div className="lg:col-span-7 relative pl-6 lg:pl-0">
            {/* Mobile Vertical Progress Track */}
            <div className="lg:hidden absolute left-[7px] top-6 bottom-6 w-0.5 bg-[#1E293B] rounded-full overflow-hidden">
              <div
                ref={mobileTrackFillRef}
                className="process-vertical-fill w-full bg-[#D4FF3F] rounded-full"
              />
            </div>

            <div
              data-revealed={revealed ? 'true' : 'false'}
              className="process-grid flex flex-col gap-8 lg:gap-10"
            >
              {PROCESS_STEPS.map((step, idx) => {
                const isActive = idx === activeStep;
                return (
                  <div
                    key={step.step}
                    ref={(el) => {
                      stepRefs.current[idx] = el;
                    }}
                    data-active={isActive ? 'true' : 'false'}
                    className={`process-card process-card-delay-${idx} relative bg-[#0E0F12] border border-[#1E293B] p-7 sm:p-9 min-h-[220px] flex flex-col justify-center rounded-2xl group shadow-xl`}
                  >
                    {/* Mobile Track Node */}
                    <span
                      className={`lg:hidden absolute -left-[25px] top-9 w-3.5 h-3.5 border-2 transition-all duration-300 ${
                        isActive
                          ? 'bg-[#D4FF3F] border-[#D4FF3F]'
                          : 'bg-[#0E0F12] border-[#1E293B]'
                      }`}
                    />

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                      {/* Left: Step Number, Icon, Title & Description */}
                      <div className="flex items-start gap-5 flex-1">
                        <div className="flex flex-col items-center gap-3 shrink-0">
                          <span
                            className={`text-3xl sm:text-4xl font-black font-mono transition-colors duration-300 ${
                              isActive
                                ? 'text-[#D4FF3F]'
                                : 'text-[#D4FF3F]/65 group-hover:text-[#D4FF3F]'
                            }`}
                          >
                            {step.step}
                          </span>
                          <div
                            className={`w-11 h-11 rounded-xl bg-[#151C28] border flex items-center justify-center transition-all duration-300 group-hover:scale-110 ${
                              isActive
                                ? 'border-[#D4FF3F]/70 shadow-[0_0_16px_rgba(212,255,63,0.2)]'
                                : 'border-[#1E293B] group-hover:border-[#D4FF3F]/60'
                            }`}
                          >
                            {getStepIcon(idx)}
                          </div>
                        </div>

                        <div className="pt-1">
                          <h3
                            className={`text-xl sm:text-2xl font-bold mb-2.5 transition-colors duration-300 ${
                              isActive
                                ? 'text-[#D4FF3F]'
                                : 'text-[#F4F4F0] group-hover:text-[#D4FF3F]'
                            }`}
                          >
                            {step.title}
                          </h3>
                          <p className="text-sm sm:text-base text-[#94A3B8] font-light leading-relaxed">
                            {step.description}
                          </p>
                        </div>
                      </div>

                      {/* Right: Subtle Stage Tag & Material/Production Note */}
                      <div className="sm:w-44 shrink-0 flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-2 pt-4 sm:pt-0 border-t sm:border-t-0 sm:border-l border-[#1E293B]/70 sm:pl-6">
                        <span
                          className={`text-xs font-mono uppercase tracking-wider px-2.5 py-1 rounded border transition-colors duration-300 ${
                            isActive
                              ? 'text-[#D4FF3F] border-[#D4FF3F]/40 bg-[#D4FF3F]/10'
                              : 'text-[#94A3B8] border-[#1E293B] bg-[#151C28]/60 group-hover:text-[#D4FF3F]'
                          }`}
                        >
                          Етап {idx + 1} / 4
                        </span>
                        <span className="text-xs font-mono text-[#94A3B8] sm:text-right">
                          {step.note}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
