import React, { useState } from 'react';
import { Project } from '../data/projects';
import { X, Plus, Trash2, Edit3, Image, Sparkles, FolderPlus, Lock, Key, User, ShieldCheck } from 'lucide-react';

interface ProjectManagerModalProps {
  isOpen: boolean;
  onClose: () => void;
  projects: Project[];
  onAddProject: (project: Project) => void;
  onUpdateProject: (project: Project) => void;
  onDeleteProject: (id: string) => void;
}

export const ProjectManagerModal: React.FC<ProjectManagerModalProps> = ({
  isOpen,
  onClose,
  projects,
  onAddProject,
  onUpdateProject,
  onDeleteProject,
}) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return sessionStorage.getItem('squarespot_admin_auth') === 'true';
  });

  const [ftpUser, setFtpUser] = useState('');
  const [ftpPass, setFtpPass] = useState('');
  const [authError, setAuthError] = useState('');

  const [activeTab, setActiveTab] = useState<'list' | 'form'>('list');
  const [editingId, setEditingId] = useState<string | null>(null);

  const [formData, setFormData] = useState<
    Partial<Project> & { servicesStr?: string; metricsStr?: string; galleryImagesStr?: string }
  >({
    title: '',
    posterTitle: '',
    client: '',
    category: 'Автобрандиране',
    year: '2026',
    servicesStr: 'Обемни букви, Монтаж',
    summary: '',
    challenge: '',
    solution: '',
    metricsStr: 'Прецизно изпълнение, Гаранция',
    accentColor: '#D4FF3F',
    secondaryColor: '#2563EB',
    tagline: 'НОВ ПРОЕКТ',
    imageUrl: '',
    galleryImagesStr: '',
  });

  if (!isOpen) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      (ftpUser.trim() === 'admin' && ftpPass === 'varna2026') ||
      (ftpUser.trim() === 'office@squarespot.bg' && ftpPass === 'squarespot2026') ||
      (ftpUser.trim() === 'squarespot' && ftpPass === 'squarespot2026')
    ) {
      setIsAuthenticated(true);
      sessionStorage.setItem('squarespot_admin_auth', 'true');
      setAuthError('');
    } else {
      setAuthError('Невалидно FTP потребителско име или парола.');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('squarespot_admin_auth');
    setFtpUser('');
    setFtpPass('');
  };

  const handleOpenAdd = () => {
    setEditingId(null);
    setFormData({
      title: '',
      posterTitle: '',
      client: '',
      category: 'Автобрандиране',
      year: '2026',
      servicesStr: 'Брандиране, Монтаж',
      summary: '',
      challenge: '',
      solution: '',
      metricsStr: 'Висока устойчивост, Прецизен детайл',
      accentColor: '#D4FF3F',
      secondaryColor: '#2563EB',
      tagline: 'НОВ ПРОЕКТ',
      imageUrl: '',
      galleryImagesStr: '',
    });
    setActiveTab('form');
  };

  const handleOpenEdit = (proj: Project) => {
    setEditingId(proj.id);
    setFormData({
      ...proj,
      servicesStr: proj.services.join(', '),
      metricsStr: proj.metrics.join(', '),
      galleryImagesStr: proj.galleryImages ? proj.galleryImages.join(', ') : '',
    });
    setActiveTab('form');
  };

  const handleImageFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData((prev) => ({ ...prev, imageUrl: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const services = (formData.servicesStr || '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const metrics = (formData.metricsStr || '')
      .split(',')
      .map((m) => m.trim())
      .filter(Boolean);
    const galleryImages = (formData.galleryImagesStr || '')
      .split(',')
      .map((g) => g.trim())
      .filter(Boolean);

    const projectData: Project = {
      id: editingId || `project-${Date.now()}`,
      title: formData.title || 'Нов рекламен проект',
      posterTitle: formData.posterTitle || 'ПРОЕКТ',
      client: formData.client || 'Клиент — Варна',
      category: (formData.category as any) || 'Автобрандиране',
      year: formData.year || '2026',
      services: services.length ? services : ['Изработка', 'Монтаж'],
      summary: formData.summary || 'Кратко описание на рекламния проект.',
      challenge: formData.challenge || 'Изисквания и специфика на обекта.',
      solution: formData.solution || 'Решение и материали от екипа на Squarespot.',
      metrics: metrics.length ? metrics : ['Качествено изпълнение'],
      accentColor: formData.accentColor || '#D4FF3F',
      secondaryColor: formData.secondaryColor || '#2563EB',
      tagline: formData.tagline || 'SQUARESPOT',
      imageUrl: formData.imageUrl || '',
      galleryImages: galleryImages.length > 0 ? galleryImages : undefined,
    };

    if (editingId) {
      onUpdateProject(projectData);
    } else {
      onAddProject(projectData);
    }
    setActiveTab('list');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md animate-fadeIn">
      <div className="bg-[#0E0F12] border border-[#1E293B] w-full max-w-4xl max-h-[90vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#1E293B] bg-[#151C28]/60">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#D4FF3F]/10 border border-[#D4FF3F]/30 flex items-center justify-center text-[#D4FF3F]">
              <FolderPlus className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-black text-[#F4F4F0]">Система за управление на проекти</h2>
              <span className="text-xs font-mono text-[#94A3B8]">Squarespot Studio Varna • Защитена зона</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {isAuthenticated && (
              <button
                onClick={handleLogout}
                className="px-3 py-1.5 rounded bg-[#0E0F12] border border-[#1E293B] text-xs font-mono text-[#94A3B8] hover:text-red-400 transition-colors"
              >
                Изход (Lock)
              </button>
            )}
            <button
              onClick={onClose}
              className="w-9 h-9 rounded-lg bg-[#0E0F12] border border-[#1E293B] text-[#94A3B8] hover:text-[#F4F4F0] hover:border-[#D4FF3F] flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {!isAuthenticated ? (
          /* FTP / Admin Authentication Gate */
          <div className="p-8 sm:p-12 max-w-md mx-auto w-full flex flex-col items-center text-center my-auto">
            <div className="w-16 h-16 rounded-2xl bg-[#151C28] border border-[#1E293B] flex items-center justify-center text-[#D4FF3F] mb-6 shadow-xl">
              <Lock className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-black text-[#F4F4F0] mb-2">Админ / FTP Достъп</h3>
            <p className="text-xs text-[#94A3B8] font-mono mb-8 leading-relaxed">
              Моля, въведете вашите FTP потребителско име и парола или администраторски данни за достъп до системата за качване на проекти.
            </p>

            <form onSubmit={handleLogin} className="w-full space-y-4 text-left">
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-[#94A3B8] mb-2">
                  FTP / Admin потребител
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#94A3B8]">
                    <User className="w-4 h-4" />
                  </span>
                  <input
                    type="text"
                    required
                    value={ftpUser}
                    onChange={(e) => setFtpUser(e.target.value)}
                    placeholder="напр. squarespot_ftp"
                    className="w-full bg-[#0E0F12] border border-[#1E293B] focus:border-[#D4FF3F] text-[#F4F4F0] pl-11 pr-4 py-3.5 text-sm rounded-none outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-[#94A3B8] mb-2">
                  FTP Парола
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#94A3B8]">
                    <Key className="w-4 h-4" />
                  </span>
                  <input
                    type="password"
                    required
                    value={ftpPass}
                    onChange={(e) => setFtpPass(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full bg-[#0E0F12] border border-[#1E293B] focus:border-[#D4FF3F] text-[#F4F4F0] pl-11 pr-4 py-3.5 text-sm rounded-none outline-none transition-colors"
                  />
                </div>
              </div>

              {authError && (
                <div className="p-3 bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-mono rounded">
                  {authError}
                </div>
              )}

              <button
                type="submit"
                className="w-full mt-4 bg-[#D4FF3F] text-[#0E0F12] font-bold py-3.5 text-xs uppercase tracking-wider hover:scale-[1.02] active:scale-[0.98] transition-transform flex items-center justify-center gap-2 shadow-xl shadow-[#D4FF3F]/10"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Вход с FTP / Admin</span>
              </button>
            </form>
            <div className="mt-6 text-[11px] text-[#94A3B8] font-mono">
              (За тест можете да ползвате: <code className="text-[#D4FF3F]">admin</code> / <code className="text-[#D4FF3F]">varna2026</code>)
            </div>
          </div>
        ) : (
          /* Authenticated Dashboard */
          <>
            {/* Navigation Tabs */}
            <div className="flex items-center justify-between px-6 py-3 bg-[#0A0B0E] border-b border-[#1E293B]">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setActiveTab('list')}
                  className={`px-4 py-2 rounded-lg text-xs font-mono transition-all ${
                    activeTab === 'list'
                      ? 'bg-[#151C28] text-[#D4FF3F] border border-[#D4FF3F]/40 font-bold'
                      : 'text-[#94A3B8] hover:text-[#F4F4F0]'
                  }`}
                >
                  Всички проекти ({projects.length})
                </button>
                <button
                  onClick={handleOpenAdd}
                  className={`px-4 py-2 rounded-lg text-xs font-mono transition-all ${
                    activeTab === 'form'
                      ? 'bg-[#151C28] text-[#D4FF3F] border border-[#D4FF3F]/40 font-bold'
                      : 'text-[#94A3B8] hover:text-[#F4F4F0]'
                  }`}
                >
                  {editingId ? 'Редактирай проект' : '+ Добави нов проект'}
                </button>
              </div>

              {activeTab === 'list' && (
                <button
                  onClick={handleOpenAdd}
                  className="bg-[#D4FF3F] text-[#0E0F12] font-bold px-4 py-2 text-xs uppercase tracking-wider flex items-center gap-1.5 hover:scale-105 transition-transform"
                >
                  <Plus className="w-4 h-4" />
                  <span>Нов проект</span>
                </button>
              )}
            </div>

            {/* Content Body */}
            <div className="flex-1 overflow-y-auto p-6">
              {activeTab === 'list' ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {projects.map((proj) => (
                    <div
                      key={proj.id}
                      className="bg-[#151C28]/60 border border-[#1E293B] p-5 rounded-xl flex flex-col justify-between group hover:border-[#D4FF3F]/50 transition-all"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-[10px] font-mono uppercase px-2.5 py-1 rounded bg-[#0E0F12] border border-[#1E293B] text-[#D4FF3F]">
                            {proj.category}
                          </span>
                          <span className="text-xs font-mono text-[#94A3B8]">{proj.year}</span>
                        </div>
                        <h3 className="text-base font-bold text-[#F4F4F0] mb-1 group-hover:text-[#D4FF3F] transition-colors">
                          {proj.title}
                        </h3>
                        <p className="text-xs text-[#94A3B8] line-clamp-2 mb-4 font-light">
                          {proj.summary}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t border-[#1E293B]">
                        <span className="text-xs font-mono text-[#94A3B8] truncate max-w-[200px]">
                          {proj.client}
                        </span>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleOpenEdit(proj)}
                            className="px-3 py-1.5 bg-[#0E0F12] border border-[#1E293B] text-[#F4F4F0] hover:text-[#D4FF3F] hover:border-[#D4FF3F]/40 text-xs font-mono rounded flex items-center gap-1 transition-colors"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                            <span>Редакция</span>
                          </button>
                          <button
                            onClick={() => onDeleteProject(proj.id)}
                            className="p-1.5 bg-[#0E0F12] border border-[#1E293B] text-red-400 hover:bg-red-500/10 hover:border-red-500/40 rounded transition-colors"
                            title="Изтрий проекта"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl mx-auto">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-[#94A3B8] mb-2">
                        Заглавие на проекта *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.title || ''}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        placeholder="напр. Брандиране на верига магазини"
                        className="w-full bg-[#0E0F12] border border-[#1E293B] focus:border-[#D4FF3F] text-[#F4F4F0] px-4 py-3 text-sm rounded outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-[#94A3B8] mb-2">
                        Постер заглавие (кратко) *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.posterTitle || ''}
                        onChange={(e) => setFormData({ ...formData, posterTitle: e.target.value })}
                        placeholder="напр. СВЕТЕЩА ТАБЕЛА"
                        className="w-full bg-[#0E0F12] border border-[#1E293B] focus:border-[#D4FF3F] text-[#F4F4F0] px-4 py-3 text-sm rounded outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-[#94A3B8] mb-2">
                        Категория *
                      </label>
                      <select
                        value={formData.category || 'Автобрандиране'}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}
                        className="w-full bg-[#0E0F12] border border-[#1E293B] focus:border-[#D4FF3F] text-[#F4F4F0] px-4 py-3 text-sm rounded outline-none cursor-pointer"
                      >
                        <option value="Автобрандиране">Автобрандиране</option>
                        <option value="Светеща реклама">Светеща реклама</option>
                        <option value="Витрини & Интериор">Витрини & Интериор</option>
                        <option value="Брандинг & Печат">Брандинг & Печат</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-[#94A3B8] mb-2">
                        Клиент / Обект *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.client || ''}
                        onChange={(e) => setFormData({ ...formData, client: e.target.value })}
                        placeholder="напр. Ресторант — Център, Варна"
                        className="w-full bg-[#0E0F12] border border-[#1E293B] focus:border-[#D4FF3F] text-[#F4F4F0] px-4 py-3 text-sm rounded outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-[#94A3B8] mb-2">
                        Година *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.year || ''}
                        onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                        placeholder="2026"
                        className="w-full bg-[#0E0F12] border border-[#1E293B] focus:border-[#D4FF3F] text-[#F4F4F0] px-4 py-3 text-sm rounded outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-[#94A3B8] mb-2">
                        Услуги (разделени със запетая)
                      </label>
                      <input
                        type="text"
                        value={formData.servicesStr || ''}
                        onChange={(e) => setFormData({ ...formData, servicesStr: e.target.value })}
                        placeholder="Дизайн, Печат, Монтаж"
                        className="w-full bg-[#0E0F12] border border-[#1E293B] focus:border-[#D4FF3F] text-[#F4F4F0] px-4 py-3 text-sm rounded outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-[#94A3B8] mb-2">
                        Етикет / Tagline
                      </label>
                      <input
                        type="text"
                        value={formData.tagline || ''}
                        onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
                        placeholder="LED ОБЕМНИ БУКВИ"
                        className="w-full bg-[#0E0F12] border border-[#1E293B] focus:border-[#D4FF3F] text-[#F4F4F0] px-4 py-3 text-sm rounded outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-[#94A3B8] mb-2">
                      Кратко резюме
                    </label>
                    <textarea
                      rows={2}
                      value={formData.summary || ''}
                      onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
                      placeholder="Основна цел и резултат от проекта..."
                      className="w-full bg-[#0E0F12] border border-[#1E293B] focus:border-[#D4FF3F] text-[#F4F4F0] px-4 py-3 text-sm rounded outline-none resize-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-[#94A3B8] mb-2">
                        Предизвикателство
                      </label>
                      <textarea
                        rows={2}
                        value={formData.challenge || ''}
                        onChange={(e) => setFormData({ ...formData, challenge: e.target.value })}
                        placeholder="Специфика на терена или изисквания..."
                        className="w-full bg-[#0E0F12] border border-[#1E293B] focus:border-[#D4FF3F] text-[#F4F4F0] px-4 py-3 text-sm rounded outline-none resize-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-[#94A3B8] mb-2">
                        Решение от студиото
                      </label>
                      <textarea
                        rows={2}
                        value={formData.solution || ''}
                        onChange={(e) => setFormData({ ...formData, solution: e.target.value })}
                        placeholder="Използвани материали и подход..."
                        className="w-full bg-[#0E0F12] border border-[#1E293B] focus:border-[#D4FF3F] text-[#F4F4F0] px-4 py-3 text-sm rounded outline-none resize-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-[#94A3B8] mb-2">
                      Резултати / Метрики (разделени със запетая)
                    </label>
                    <input
                      type="text"
                      value={formData.metricsStr || ''}
                      onChange={(e) => setFormData({ ...formData, metricsStr: e.target.value })}
                      placeholder="Перфектна видимост, Устойчивост на UV"
                      className="w-full bg-[#0E0F12] border border-[#1E293B] focus:border-[#D4FF3F] text-[#F4F4F0] px-4 py-3 text-sm rounded outline-none"
                    />
                  </div>

                  {/* Main Cover Photo */}
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-[#94A3B8] mb-2">
                      Главна снимка / Корица (URL или качено изображение)
                    </label>
                    <div className="flex flex-col sm:flex-row gap-3">
                      <input
                        type="url"
                        value={formData.imageUrl || ''}
                        onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                        placeholder="https://images.unsplash.com/... или оставете празно за 3D постер"
                        className="flex-1 bg-[#0E0F12] border border-[#1E293B] focus:border-[#D4FF3F] text-[#F4F4F0] px-4 py-3 text-sm rounded outline-none"
                      />
                      <label className="cursor-pointer bg-[#151C28] border border-[#1E293B] hover:border-[#D4FF3F] text-[#F4F4F0] px-4 py-3 text-xs font-mono rounded flex items-center justify-center gap-2 transition-colors">
                        <Image className="w-4 h-4 text-[#D4FF3F]" />
                        <span>Качи корица</span>
                        <input type="file" accept="image/*" onChange={handleImageFileChange} className="hidden" />
                      </label>
                    </div>
                    {formData.imageUrl && (
                      <div className="mt-3 relative w-full h-36 rounded-lg border border-[#1E293B] overflow-hidden bg-[#0E0F12]">
                        <img src={formData.imageUrl} alt="Cover Preview" className="w-full h-full object-cover" />
                        <button
                          type="button"
                          onClick={() => setFormData({ ...formData, imageUrl: '' })}
                          className="absolute top-2 right-2 bg-black/70 text-white p-1 rounded hover:bg-red-600 transition-colors"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Additional Gallery Images */}
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-[#94A3B8] mb-2">
                      Допълнителни снимки за галерията (URL адреси, разделени със запетая)
                    </label>
                    <textarea
                      rows={2}
                      value={formData.galleryImagesStr || ''}
                      onChange={(e) => setFormData({ ...formData, galleryImagesStr: e.target.value })}
                      placeholder="https://image1.jpg, https://image2.jpg"
                      className="w-full bg-[#0E0F12] border border-[#1E293B] focus:border-[#D4FF3F] text-[#F4F4F0] px-4 py-3 text-sm rounded outline-none resize-none"
                    />
                    <span className="text-[11px] font-mono text-[#94A3B8] mt-1 block">
                      Тези снимки ще се показват в красива галерия в детайлния панел на проекта при клик.
                    </span>
                  </div>

                  <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#1E293B]">
                    <button
                      type="button"
                      onClick={() => setActiveTab('list')}
                      className="px-6 py-3 bg-[#151C28] border border-[#1E293B] text-[#94A3B8] hover:text-[#F4F4F0] text-xs font-mono rounded transition-colors"
                    >
                      Отказ
                    </button>
                    <button
                      type="submit"
                      className="px-8 py-3 bg-[#D4FF3F] text-[#0E0F12] font-bold text-xs uppercase tracking-wider rounded hover:scale-105 transition-transform flex items-center gap-2"
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>{editingId ? 'Запази промените' : 'Качи в портфолиото'}</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};
