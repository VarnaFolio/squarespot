import React, { useEffect, useState } from 'react';
import { Project } from '../data/projects';
import { X, Sparkles, CheckCircle2, Layers, Calendar, User } from 'lucide-react';

interface CaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
  onRequestSimilarProject: (projectTitle: string) => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({
  project,
  onClose,
  onRequestSimilarProject,
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [project?.id]);

  if (!project) return null;

  const hasPhoto = Boolean(project.imageUrl?.trim()) && !imgFailed;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/80 backdrop-blur-sm animate-fadeIn">
      {/* Backdrop click */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Slide-over Drawer */}
      <div className="relative z-10 w-full max-w-2xl bg-[#0E0F12] border-l border-[#1E293B] h-full overflow-y-auto p-8 md:p-12 flex flex-col justify-between shadow-2xl">
        <div>
          {/* Header */}
          <div className="flex items-center justify-between pb-6 border-b border-[#1E293B]">
            <div className="flex items-center gap-3">
              <span
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: project.accentColor }}
              />
              <span className="text-xs font-mono tracking-widest text-[#D4FF3F] uppercase">
                {project.category}
              </span>
            </div>
            <button
              onClick={onClose}
              className="w-10 h-10 bg-[#151C28] border border-[#1E293B] hover:border-[#D4FF3F] text-[#F4F4F0] flex items-center justify-center rounded transition-colors"
              aria-label="Затвори"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Title & Metadata */}
          <div className="py-8">
            <h2 className="text-3xl md:text-4xl font-black text-[#F4F4F0] mb-4 leading-tight">
              {project.title}
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-[#1E293B]/60 text-xs font-mono text-[#94A3B8]">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4 text-[#D4FF3F]" />
                <div>
                  <span className="block text-[10px] text-[#94A3B8]/60 uppercase">Обект / Клиент</span>
                  <span className="text-[#F4F4F0]">{project.client}</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#60A5FA]" />
                <div>
                  <span className="block text-[10px] text-[#94A3B8]/60 uppercase">Година</span>
                  <span className="text-[#F4F4F0]">{project.year}</span>
                </div>
              </div>
              <div className="col-span-2 sm:col-span-1 flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#34D399]" />
                <div>
                  <span className="block text-[10px] text-[#94A3B8]/60 uppercase">Услуга</span>
                  <span className="text-[#F4F4F0]">{project.services[0]}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Optional Real Project Photo */}
          {hasPhoto && (
            <div className="mb-8 rounded-xl overflow-hidden border border-[#1E293B] bg-[#151C28] relative">
              <img
                src={project.imageUrl}
                alt={project.title}
                onError={() => setImgFailed(true)}
                className="w-full h-64 sm:h-72 object-cover block"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E0F12]/70 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[11px] font-mono text-[#F4F4F0]">
                <span className="px-2.5 py-1 bg-[#0E0F12]/85 border border-[#1E293B] rounded">
                  {project.posterTitle}
                </span>
                <span className="px-2.5 py-1 bg-[#0E0F12]/85 border border-[#1E293B] rounded text-[#D4FF3F]">
                  {project.year}
                </span>
              </div>
            </div>
          )}

          {/* Optional Gallery Images Grid */}
          {project.galleryImages && project.galleryImages.length > 0 && (
            <div className="mb-8">
              <h4 className="text-xs font-mono uppercase tracking-widest text-[#D4FF3F] mb-4">
                Галерия към проекта
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {project.galleryImages.map((gImg, idx) => (
                  <div key={idx} className="rounded-lg overflow-hidden border border-[#1E293B] bg-[#151C28] h-28 group relative">
                    <img src={gImg} alt={`Gallery ${idx + 1}`} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Summary */}
          <div className="bg-[#151C28]/60 border border-[#1E293B] p-6 rounded-xl mb-8">
            <h4 className="text-xs font-mono uppercase tracking-widest text-[#D4FF3F] mb-2">Резюме</h4>
            <p className="text-base text-[#F4F4F0] font-light leading-relaxed">
              {project.summary}
            </p>
          </div>

          {/* Challenge & Solution */}
          <div className="space-y-6 mb-8">
            <div>
              <h4 className="text-sm font-bold text-[#F4F4F0] mb-2 flex items-center gap-2">
                <span className="w-2 h-2 bg-[#F87171] rounded-full" />
                Задача и условия
              </h4>
              <p className="text-sm text-[#94A3B8] leading-relaxed pl-4 border-l border-[#1E293B]">
                {project.challenge}
              </p>
            </div>
            <div>
              <h4 className="text-sm font-bold text-[#F4F4F0] mb-2 flex items-center gap-2">
                <span className="w-2 h-2 bg-[#D4FF3F] rounded-full" />
                Изпълнение
              </h4>
              <p className="text-sm text-[#94A3B8] leading-relaxed pl-4 border-l border-[#1E293B]">
                {project.solution}
              </p>
            </div>
          </div>

          {/* Key Details & Results */}
          <div className="mb-10">
            <h4 className="text-xs font-mono uppercase tracking-widest text-[#60A5FA] mb-4">
              Спецификации и резултат
            </h4>
            <div className="grid grid-cols-1 gap-3">
              {project.metrics.map((metric, idx) => (
                <div
                  key={idx}
                  className="bg-[#151C28]/40 border border-[#1E293B] p-4 rounded-lg flex items-center gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#D4FF3F] shrink-0" />
                  <span className="text-sm text-[#F4F4F0] font-medium">{metric}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer CTA */}
        <div className="pt-6 border-t border-[#1E293B] flex flex-col sm:flex-row gap-4 items-center justify-between">
          <div className="text-xs font-mono text-[#94A3B8]">
            Планирате подобен проект?
          </div>
          <button
            onClick={() => onRequestSimilarProject(project.title)}
            className="w-full sm:w-auto bg-[#D4FF3F] text-[#0E0F12] font-bold px-6 py-3.5 text-sm flex items-center justify-center gap-2 hover:scale-105 transition-transform shadow-xl"
          >
            <Sparkles className="w-4 h-4" />
            <span>Поискай подобен проект</span>
          </button>
        </div>
      </div>
    </div>
  );
};
