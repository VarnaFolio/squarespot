import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Portfolio3D } from './components/Portfolio3D';
import { PortfolioList } from './components/PortfolioList';
import { CaseStudyModal } from './components/CaseStudyModal';
import { ProjectManagerModal } from './components/ProjectManagerModal';
import { Services } from './components/Services';
import { Process } from './components/Process';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { PROJECTS, Project } from './data/projects';
import { Box, List, Sparkles, FolderPlus } from 'lucide-react';

export default function App() {
  const [projects, setProjects] = useState<Project[]>(() => {
    try {
      const saved = localStorage.getItem('squarespot_projects_v1');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore
    }
    return PROJECTS;
  });

  const [selectedCategory, setSelectedCategory] = useState<string>('Всички');
  const [viewMode, setViewMode] = useState<'3d' | 'list'>('3d');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isManagerOpen, setIsManagerOpen] = useState(false);
  const [briefService, setBriefService] = useState<string | undefined>(undefined);
  const [briefProjectTitle, setBriefProjectTitle] = useState<string | undefined>(undefined);
  const [activeSection, setActiveSection] = useState<string>('portfolio');

  useEffect(() => {
    try {
      localStorage.setItem('squarespot_projects_v1', JSON.stringify(projects));
    } catch {
      // ignore
    }
  }, [projects]);

  const categories = ['Всички', 'Автобрандиране', 'Светеща реклама', 'Витрини & Интериор', 'Брандинг & Печат'];

  const handleAddProject = (newProj: Project) => {
    setProjects((prev) => [newProj, ...prev]);
  };

  const handleUpdateProject = (updatedProj: Project) => {
    setProjects((prev) => prev.map((p) => (p.id === updatedProj.id ? updatedProj : p)));
  };

  const handleDeleteProject = (id: string) => {
    setProjects((prev) => prev.filter((p) => p.id !== id));
  };

  const handleOpenBrief = (service?: string) => {
    setBriefService(service);
    setBriefProjectTitle(undefined);
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleRequestSimilarProject = (projectTitle: string) => {
    setSelectedProject(null);
    setBriefProjectTitle(projectTitle);
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0E0F12] text-[#F4F4F0] font-sans selection:bg-[#D4FF3F] selection:text-[#0E0F12]">
      {/* Navbar */}
      <Navbar onOpenBrief={handleOpenBrief} activeSection={activeSection} />

      {/* Hero Section */}
      <Hero
        onExplorePortfolio={() => {
          const el = document.getElementById('portfolio');
          el?.scrollIntoView({ behavior: 'smooth' });
        }}
        onOpenBrief={() => handleOpenBrief()}
      />

      {/* Portfolio Showcase Section */}
      <section id="portfolio" className="py-24 bg-[#0E0F12] relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          {/* Section Header & View Toggles */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#151C28] border border-[#1E293B] rounded-full text-xs font-mono text-[#D4FF3F] uppercase mb-4">
                Избрани проекти
              </div>
              <h2 className="text-3xl sm:text-5xl font-black text-[#F4F4F0] tracking-tight leading-[1.1] mb-4">
                НИЕ СМЕ ГОТОВИ ДА ВИЗУАЛИЗИРАМЕ ИДЕИТЕ ВИ.{' '}
                <span className="text-[#D4FF3F]">А ВИЕ ПРЕДСТАВИХТЕ ЛИ СИ ГИ ВЕЧЕ?</span>
              </h2>
              <p className="text-sm sm:text-base text-[#94A3B8] font-light leading-relaxed">
                Разгледайте част от проектите ни — от автомобили и витрини до светещи табели и печат.
              </p>
            </div>

            {/* View Mode Toggle & Internal Project Manager Button */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => setIsManagerOpen(true)}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#151C28] border border-[#D4FF3F]/30 hover:border-[#D4FF3F] text-[#D4FF3F] text-xs font-mono font-bold transition-all shadow-lg group"
                title="Вътрешна система за качване и управление на проекти"
              >
                <FolderPlus className="w-4 h-4 group-hover:scale-110 transition-transform" />
                <span>+ Качи проект</span>
              </button>

              <div className="flex items-center gap-2 bg-[#151C28] border border-[#1E293B] p-1.5 rounded-xl">
                <button
                  onClick={() => setViewMode('3d')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-mono transition-all ${
                    viewMode === '3d'
                      ? 'bg-[#D4FF3F] text-[#0E0F12] font-bold shadow-lg'
                      : 'text-[#94A3B8] hover:text-[#F4F4F0]'
                  }`}
                >
                  <Box className="w-4 h-4" />
                  <span>3D Сцена</span>
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-mono transition-all ${
                    viewMode === 'list'
                      ? 'bg-[#D4FF3F] text-[#0E0F12] font-bold shadow-lg'
                      : 'text-[#94A3B8] hover:text-[#F4F4F0]'
                  }`}
                >
                  <List className="w-4 h-4" />
                  <span>Списък / Казуси</span>
                </button>
              </div>
            </div>
          </div>

          {/* Category Filter Bar */}
          <div className="flex items-center gap-3 overflow-x-auto pb-4 mb-8 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2.5 rounded-full text-xs font-mono tracking-wide whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? 'bg-[#D4FF3F] text-[#0E0F12] font-bold shadow-md shadow-[#D4FF3F]/10'
                    : 'bg-[#151C28] border border-[#1E293B] text-[#94A3B8] hover:text-[#F4F4F0] hover:border-[#1E293B]/80'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Portfolio Content: 3D Stage or List */}
          {viewMode === '3d' ? (
            <Portfolio3D
              projects={projects}
              selectedCategory={selectedCategory}
              onSelectProject={(proj) => setSelectedProject(proj)}
            />
          ) : (
            <PortfolioList
              projects={projects}
              selectedCategory={selectedCategory}
              onSelectProject={(proj) => setSelectedProject(proj)}
            />
          )}
        </div>
      </section>

      {/* Services Section */}
      <Services onSelectService={handleOpenBrief} />

      {/* Process Section */}
      <Process />

      {/* About Section */}
      <section id="about" className="py-24 bg-[#0E0F12] border-t border-[#1E293B]/60 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#151C28] border border-[#1E293B] rounded-full text-xs font-mono text-[#D4FF3F] uppercase mb-4">
              За нас — Squarespot Варна
            </div>
            <h2 className="text-4xl sm:text-6xl font-black text-[#F4F4F0] tracking-tight mb-6 leading-tight">
              ВСЯКА ИДЕЯ Е <br />
              <span className="text-[#D4FF3F]">ВЪЗМОЖНОСТ.</span>
            </h2>
            <p className="text-[#94A3B8] text-base font-light leading-relaxed mb-6">
              В нашето студио във Варна събираме под един покрив графичния дизайн, широкоформатния печат и реалния монтаж на място — за да се превръщат идеите във видими и трайни рекламни решения.
            </p>
            <p className="text-[#94A3B8] text-base font-light leading-relaxed mb-8">
              Работим с проверени материали за външна реклама, фолиа с UV защита и екологични HP Latex мастила, така че всяка табела, витрина или автомобил да изглежда чисто и да издържа на времето.
            </p>
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-[#1E293B]">
              <div>
                <span className="block text-2xl sm:text-3xl font-black font-mono text-[#D4FF3F] mb-1">ДИЗАЙН</span>
                <span className="text-xs text-[#94A3B8] uppercase font-mono">Идея и макет</span>
              </div>
              <div>
                <span className="block text-2xl sm:text-3xl font-black font-mono text-[#60A5FA] mb-1">ПЕЧАТ</span>
                <span className="text-xs text-[#94A3B8] uppercase font-mono">HP Latex & фолио</span>
              </div>
              <div>
                <span className="block text-2xl sm:text-3xl font-black font-mono text-[#34D399] mb-1">МОНТАЖ</span>
                <span className="text-xs text-[#94A3B8] uppercase font-mono">На място във Варна</span>
              </div>
            </div>
          </div>

          <div className="relative bg-[#151C28] border border-[#1E293B] p-8 md:p-12 rounded-2xl shadow-2xl overflow-hidden group">
            <div className="absolute top-0 right-0 w-48 h-48 bg-[#D4FF3F]/10 rounded-full blur-3xl pointer-events-none" />
            <span className="text-xs font-mono uppercase tracking-widest text-[#D4FF3F] block mb-4">
              НАШИЯТ ПОДХОД
            </span>
            <blockquote className="text-2xl sm:text-3xl font-bold text-[#F4F4F0] leading-snug mb-8">
              „Добрата реклама започва с ясна идея, минава през точни размери и завършва с чист монтаж, който работи за бизнеса ви всеки ден.“
            </blockquote>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[#0E0F12] border border-[#D4FF3F] flex items-center justify-center font-mono font-bold text-[#D4FF3F]">
                SQ
              </div>
              <div>
                <span className="block font-bold text-[#F4F4F0]">Екипът на Squarespot</span>
                <span className="text-xs text-[#94A3B8] font-mono">бул. „8-ми приморски полк“ 313, Варна</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section & Brief Form */}
      <ContactSection
        initialService={briefService}
        initialProjectTitle={briefProjectTitle}
      />

      {/* Footer */}
      <Footer />

      {/* Case Study Modal Drawer */}
      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onRequestSimilarProject={handleRequestSimilarProject}
      />

      {/* Internal Project Manager Modal */}
      <ProjectManagerModal
        isOpen={isManagerOpen}
        onClose={() => setIsManagerOpen(false)}
        projects={projects}
        onAddProject={handleAddProject}
        onUpdateProject={handleUpdateProject}
        onDeleteProject={handleDeleteProject}
      />
    </div>
  );
}
