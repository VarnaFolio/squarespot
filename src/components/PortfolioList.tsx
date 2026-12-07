import React, { useState } from 'react';
import { Project } from '../data/projects';
import { ArrowUpRight } from 'lucide-react';

interface PortfolioListProps {
  projects: Project[];
  selectedCategory: string;
  onSelectProject: (project: Project) => void;
}

const ProjectListCard: React.FC<{
  project: Project;
  onSelectProject: (project: Project) => void;
}> = ({ project, onSelectProject }) => {
  const [imgFailed, setImgFailed] = useState(false);
  const hasPhoto = Boolean(project.imageUrl?.trim()) && !imgFailed;

  return (
    <div
      onClick={() => onSelectProject(project)}
      className="group relative bg-[#151C28]/60 border border-[#1E293B] hover:border-[#D4FF3F]/50 rounded-xl transition-all duration-300 hover:-translate-y-1.5 cursor-pointer flex flex-col justify-between shadow-xl overflow-hidden"
    >
      {/* Optional Real Photo Header */}
      {hasPhoto && (
        <div className="relative h-44 w-full overflow-hidden border-b border-[#1E293B]">
          <img
            src={project.imageUrl}
            alt={project.title}
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#151C28] via-transparent to-transparent opacity-80" />
        </div>
      )}

      <div className="p-8 flex flex-col justify-between flex-1">
        {/* Top metadata */}
        <div className="flex items-center justify-between mb-6">
          <span
            className="text-xs font-mono uppercase px-3 py-1 rounded-full border"
            style={{
              borderColor: `${project.accentColor}40`,
              color: project.accentColor,
              backgroundColor: `${project.accentColor}10`,
            }}
          >
            {project.category}
          </span>
          <span className="text-xs font-mono text-[#94A3B8]">{project.year}</span>
        </div>

        {/* Title & Client */}
        <div className="mb-8">
          <div className="text-xs font-mono text-[#94A3B8] uppercase tracking-wider mb-2">
            {project.client}
          </div>
          <h3 className="text-2xl font-black text-[#F4F4F0] group-hover:text-[#D4FF3F] transition-colors leading-snug">
            {project.title}
          </h3>
          <p className="text-sm text-[#94A3B8] mt-3 line-clamp-3 leading-relaxed">
            {project.summary}
          </p>
        </div>

        {/* Bottom Action & Services tags */}
        <div className="pt-6 border-t border-[#1E293B] flex items-center justify-between">
          <div className="flex flex-wrap gap-1.5">
            {project.services.slice(0, 2).map((srv, idx) => (
              <span key={idx} className="text-[10px] font-mono text-[#94A3B8] bg-[#0E0F12] px-2 py-0.5 rounded">
                {srv}
              </span>
            ))}
          </div>
          <div className="w-10 h-10 rounded-full bg-[#0E0F12] border border-[#1E293B] group-hover:border-[#D4FF3F] group-hover:bg-[#D4FF3F] text-[#F4F4F0] group-hover:text-[#0E0F12] flex items-center justify-center transition-all">
            <ArrowUpRight className="w-4 h-4" />
          </div>
        </div>
      </div>
    </div>
  );
};

export const PortfolioList: React.FC<PortfolioListProps> = ({
  projects,
  selectedCategory,
  onSelectProject,
}) => {
  const filteredProjects =
    selectedCategory === 'Всички'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <div className="w-full max-w-7xl mx-auto py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {filteredProjects.map((project) => (
        <ProjectListCard
          key={project.id}
          project={project}
          onSelectProject={onSelectProject}
        />
      ))}
    </div>
  );
};
