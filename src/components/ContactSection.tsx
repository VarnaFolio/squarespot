import React, { useEffect, useState } from 'react';
import { Sparkles, CheckCircle2, Mail, MapPin, Phone, Clock, ChevronDown } from 'lucide-react';

interface ContactSectionProps {
  initialService?: string;
  initialProjectTitle?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  initialService,
  initialProjectTitle,
}) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: initialService || 'Брандиране на автомобили',
    budget: 'Очаквам оферта по проект',
    message: initialProjectTitle ? `Интересувам се от проект, подобен на "${initialProjectTitle}".` : '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (initialService) {
      setFormData((prev) => ({ ...prev, projectType: initialService }));
      setSubmitted(false);
    }
  }, [initialService]);

  useEffect(() => {
    if (initialProjectTitle) {
      setFormData((prev) => ({
        ...prev,
        message: `Интересувам се от проект, подобен на "${initialProjectTitle}".`,
      }));
      setSubmitted(false);
    }
  }, [initialProjectTitle]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1000);
  };

  return (
    <section id="contact" className="py-24 bg-[#0E0F12] border-t border-[#1E293B]/60 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        {/* Left Column: Info */}
        <div>
          <div className="flex items-center gap-5 mb-8">
            <div
              className="w-20 h-20 sm:w-24 sm:h-24 rounded-[16px] bg-[#151821] border border-[#D4FF3F]/35 p-3.5 flex items-center justify-center relative shrink-0 shadow-xl"
              aria-hidden="true"
            >
              <div className="absolute inset-0 bg-[#D4FF3F]/5 rounded-[16px] pointer-events-none" />
              <div className="relative w-full h-full border border-[#1E293B] bg-[#0E0F12] rounded-xl flex flex-col items-center justify-center">
                <div className="w-3.5 h-3.5 bg-[#D4FF3F] mb-1.5" />
                <span className="font-mono text-[10px] font-bold tracking-[0.2em] text-[#F4F4F0]">
                  SQ.BG
                </span>
              </div>
            </div>
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#151C28] border border-[#1E293B] rounded-full text-xs font-mono text-[#D4FF3F] uppercase mb-2">
                Свържи се с нас във Варна
              </div>
              <span className="text-xs font-mono tracking-widest text-[#94A3B8] uppercase block">
                Студио SQUARESPOT
              </span>
            </div>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#F4F4F0] tracking-tight mb-6 leading-tight">
            ДА ВИЗУАЛИЗИРАМЕ И <br />
            <span className="text-[#D4FF3F]">ВАШАТА ИДЕЯ.</span>
          </h2>
          <p className="text-[#94A3B8] text-base font-light leading-relaxed mb-10">
            Пишете ни или се обадете във Варна — ще обсъдим размери, материали и срокове.
          </p>

          <div className="space-y-6 pt-6 border-t border-[#1E293B]">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-[#151C28] border border-[#1E293B] flex items-center justify-center text-[#D4FF3F] rounded-xl">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-mono text-[#94A3B8] uppercase block">Имейл за запитвания</span>
                <a href="mailto:office@squarespot.bg" className="text-lg font-bold text-[#F4F4F0] hover:text-[#D4FF3F] transition-colors">
                  office@squarespot.bg
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-[#151C28] border border-[#1E293B] flex items-center justify-center text-[#60A5FA] rounded-xl">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-mono text-[#94A3B8] uppercase block">Адрес на студиото</span>
                <span className="text-base font-bold text-[#F4F4F0]">бул. „8-ми приморски полк“ 313, Варна 9000</span>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-[#151C28] border border-[#1E293B] flex items-center justify-center text-[#34D399] rounded-xl">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-mono text-[#94A3B8] uppercase block">Телефон</span>
                <a href="tel:+359898872797" className="text-base font-bold text-[#F4F4F0] hover:text-[#D4FF3F] transition-colors">
                  0898 872 797
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-[#151C28] border border-[#1E293B] flex items-center justify-center text-[#FBBF24] rounded-xl">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-mono text-[#94A3B8] uppercase block">Работно време</span>
                <span className="text-base font-bold text-[#F4F4F0]">Понеделник – Петък: 10:00 – 18:00</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Brief Form */}
        <div className="bg-[#151C28]/60 border border-[#1E293B] p-8 md:p-10 rounded-2xl shadow-2xl relative">
          {submitted ? (
            <div className="py-16 text-center flex flex-col items-center justify-center animate-fadeIn">
              <div className="w-16 h-16 bg-[#D4FF3F]/10 border border-[#D4FF3F] text-[#D4FF3F] flex items-center justify-center rounded-full mb-6">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-3xl font-black text-[#F4F4F0] mb-3">Брифът е получен!</h3>
              <p className="text-[#94A3B8] max-w-md text-sm leading-relaxed mb-8">
                Благодарим Ви, {formData.name || 'приятел'}. Нашият екип във Варна ще се свърже с вас в рамките на 2 работни часа.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="bg-[#D4FF3F] text-[#0E0F12] font-bold px-8 py-3 text-sm hover:scale-105 transition-transform"
              >
                Изпрати ново запитване
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <h3 className="text-2xl font-black text-[#F4F4F0] mb-2">Започни проект</h3>
              <p className="text-xs text-[#94A3B8] font-mono mb-6">
                Попълнете формата и ще получите оферта от нашия екип във Варна.
              </p>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-[#94A3B8] mb-2">
                  Вашето име / Фирма *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="напр. Георги Иванов / Варна Логистик"
                  className="w-full bg-[#0E0F12] border border-[#1E293B] focus:border-[#D4FF3F] text-[#F4F4F0] px-4 py-3.5 text-sm rounded-none outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-[#94A3B8] mb-2">
                  Имейл адрес *
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="office@company.bg"
                  className="w-full bg-[#0E0F12] border border-[#1E293B] focus:border-[#D4FF3F] text-[#F4F4F0] px-4 py-3.5 text-sm rounded-none outline-none transition-colors"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-[1.45fr_1fr] gap-4">
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-[#94A3B8] mb-2">
                    Тип услуга
                  </label>
                  <div className="relative">
                    <select
                      value={formData.projectType}
                      onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                      className="w-full appearance-none bg-[#0E0F12] border border-[#1E293B] focus:border-[#D4FF3F] text-[#F4F4F0] pl-4 pr-10 py-3.5 text-sm rounded-none outline-none transition-colors cursor-pointer"
                    >
                      <option value="Брандиране на автомобили">Брандиране на автомобили</option>
                      <option value="Външна и светеща реклама">Външна и светеща реклама</option>
                      <option value="Широкоформатен печат">Широкоформатен печат</option>
                      <option value="Графичен дизайн и брандинг">Графичен дизайн и брандинг</option>
                    </select>
                    <ChevronDown className="w-4 h-4 text-[#94A3B8] pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-[#94A3B8] mb-2">
                    Ориентировъчен бюджет
                  </label>
                  <div className="relative">
                    <select
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                      className="w-full appearance-none bg-[#0E0F12] border border-[#1E293B] focus:border-[#D4FF3F] text-[#F4F4F0] pl-4 pr-10 py-3.5 text-sm rounded-none outline-none transition-colors cursor-pointer"
                    >
                      <option value="Очаквам оферта по проект">Очаквам оферта по проект</option>
                      <option value="До 500 €">До 500 €</option>
                      <option value="500 € – 1 500 €">500 € – 1 500 €</option>
                      <option value="1 500 € – 4 000 €">1 500 € – 4 000 €</option>
                      <option value="Над 4 000 €">Над 4 000 €</option>
                    </select>
                    <ChevronDown className="w-4 h-4 text-[#94A3B8] pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-[#94A3B8] mb-2">
                  Описание на проекта / Размери
                </label>
                <textarea
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Опишете вашия проект, брой автомобили, размери на табели или специфични изисквания..."
                  className="w-full bg-[#0E0F12] border border-[#1E293B] focus:border-[#D4FF3F] text-[#F4F4F0] px-4 py-3.5 text-sm rounded-none outline-none transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#D4FF3F] text-[#0E0F12] font-bold py-4 text-sm uppercase tracking-wider hover:scale-[1.01] active:scale-[0.99] transition-transform flex items-center justify-center gap-2 shadow-xl shadow-[#D4FF3F]/10 disabled:opacity-50"
              >
                {loading ? (
                  <span>Изпращане...</span>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Изпрати запитване</span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
