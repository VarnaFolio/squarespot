import React from 'react';
import { ArrowUpRight, Sparkles } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0A0B0E] border-t border-[#1E293B] py-16 text-[#94A3B8]">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        {/* Col 1 */}
        <div className="md:col-span-2">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 flex items-center justify-center">
              <img
                src="/assets/aistudio/769313183_2482948432201670_1975526269516192972_n_1c45c51c.webp"
                alt="Squarespot Logo"
                className="w-full h-full object-contain"
                style={{ mixBlendMode: 'screen' }}
              />
            </div>
            <span className="font-black text-xl tracking-wider text-[#F4F4F0]">
              SQUARESPOT<span className="text-[#D4FF3F]">.</span>
            </span>
          </div>
          <p className="text-sm font-light max-w-sm leading-relaxed mb-6">
            Изкуството да създаваш реклама. Всяка идея е възможност — студио за реклама, брандиране, печат и монтаж във Варна.
          </p>
          <div className="flex items-center gap-4 text-xs font-mono">
            <a
              href="https://squarespot.bg"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#D4FF3F] hover:underline flex items-center gap-1"
            >
              squarespot.bg <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <span>•</span>
            <span>Варна, България</span>
          </div>
        </div>

        {/* Col 2 */}
        <div>
          <h4 className="text-xs font-mono uppercase tracking-widest text-[#F4F4F0] mb-6">Навигация</h4>
          <ul className="space-y-3 text-sm">
            <li>
              <a href="#portfolio" className="hover:text-[#D4FF3F] transition-colors">Портфолио</a>
            </li>
            <li>
              <a href="#services" className="hover:text-[#D4FF3F] transition-colors">Услуги</a>
            </li>
            <li>
              <a href="#process" className="hover:text-[#D4FF3F] transition-colors">Процес</a>
            </li>
            <li>
              <a href="#contact" className="hover:text-[#D4FF3F] transition-colors">Контакти</a>
            </li>
          </ul>
        </div>

        {/* Col 3 */}
        <div>
          <h4 className="text-xs font-mono uppercase tracking-widest text-[#F4F4F0] mb-6">Социални мрежи</h4>
          <ul className="space-y-3 text-sm">
            <li>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-[#D4FF3F] transition-colors flex items-center gap-1">
                Instagram <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </li>
            <li>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-[#D4FF3F] transition-colors flex items-center gap-1">
                LinkedIn <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </li>
            <li>
              <a href="https://behance.net" target="_blank" rel="noreferrer" className="hover:text-[#D4FF3F] transition-colors flex items-center gap-1">
                Behance <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </li>
            <li>
              <a href="https://dribbble.com" target="_blank" rel="noreferrer" className="hover:text-[#D4FF3F] transition-colors flex items-center gap-1">
                Dribbble <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-8 border-t border-[#1E293B]/60 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-[#94A3B8]">
        <div>© 2026 SQUARESPOT Studio. Всички права запазени.</div>
        <div className="flex items-center gap-6 mt-4 sm:mt-0">
          <span className="hover:text-[#F4F4F0] cursor-pointer">Политика за поверителност</span>
          <span className="hover:text-[#F4F4F0] cursor-pointer">Общи условия</span>
        </div>
      </div>
    </footer>
  );
};
