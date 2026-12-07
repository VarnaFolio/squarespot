import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Sparkles } from 'lucide-react';

interface NavbarProps {
  onOpenBrief: (service?: string) => void;
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenBrief, activeSection }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0E0F12]/90 backdrop-blur-md border-b border-[#1E293B]/60 py-4 shadow-2xl'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center gap-3 group"
        >
          <div className="w-9 h-9 border-2 border-[#D4FF3F] bg-[#D4FF3F]/10 flex items-center justify-center transition-transform duration-300 group-hover:rotate-90 group-hover:bg-[#D4FF3F]">
            <div className="w-3 h-3 bg-[#D4FF3F] group-hover:bg-[#0E0F12] transition-colors" />
          </div>
          <div className="flex flex-col">
            <span className="font-black text-xl tracking-wider text-[#F4F4F0] flex items-center gap-1">
              SQUARESPOT<span className="text-[#D4FF3F]">.</span>
            </span>
            <span className="text-[10px] tracking-widest text-[#94A3B8] uppercase font-mono">
              Creative Agency
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-8 bg-[#151C28]/60 border border-[#1E293B] px-6 py-2 rounded-full">
          <button
            onClick={() => scrollToSection('portfolio')}
            className={`text-sm tracking-wide transition-colors hover:text-[#D4FF3F] ${
              activeSection === 'portfolio' ? 'text-[#D4FF3F] font-semibold' : 'text-[#94A3B8]'
            }`}
          >
            Портфолио
          </button>
          <button
            onClick={() => scrollToSection('services')}
            className={`text-sm tracking-wide transition-colors hover:text-[#D4FF3F] ${
              activeSection === 'services' ? 'text-[#D4FF3F] font-semibold' : 'text-[#94A3B8]'
            }`}
          >
            Услуги
          </button>
          <button
            onClick={() => scrollToSection('process')}
            className={`text-sm tracking-wide transition-colors hover:text-[#D4FF3F] ${
              activeSection === 'process' ? 'text-[#D4FF3F] font-semibold' : 'text-[#94A3B8]'
            }`}
          >
            Процес
          </button>
          <button
            onClick={() => scrollToSection('about')}
            className={`text-sm tracking-wide transition-colors hover:text-[#D4FF3F] ${
              activeSection === 'about' ? 'text-[#D4FF3F] font-semibold' : 'text-[#94A3B8]'
            }`}
          >
            За нас
          </button>
          <button
            onClick={() => scrollToSection('contact')}
            className={`text-sm tracking-wide transition-colors hover:text-[#D4FF3F] ${
              activeSection === 'contact' ? 'text-[#D4FF3F] font-semibold' : 'text-[#94A3B8]'
            }`}
          >
            Контакти
          </button>
        </nav>

        {/* Right CTA */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href="https://squarespot.bg"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-mono text-[#94A3B8] hover:text-[#F4F4F0] transition-colors flex items-center gap-1"
          >
            squarespot.bg <ArrowUpRight className="w-3.5 h-3.5 text-[#D4FF3F]" />
          </a>
          <button
            onClick={() => onOpenBrief()}
            className="relative group overflow-hidden bg-[#D4FF3F] text-[#0E0F12] font-bold px-6 py-2.5 rounded-none text-sm transition-transform duration-300 hover:scale-[1.02] active:scale-[0.98] flex items-center gap-2 shadow-lg shadow-[#D4FF3F]/10"
          >
            <Sparkles className="w-4 h-4 text-[#0E0F12]" />
            <span>Започни проект</span>
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          </button>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden text-[#F4F4F0] p-2 hover:bg-[#1E293B] rounded transition-colors"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6 text-[#D4FF3F]" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-[#0E0F12] border-b border-[#1E293B] px-6 py-8 flex flex-col gap-6 shadow-2xl animate-fadeIn">
          <button
            onClick={() => scrollToSection('portfolio')}
            className="text-left text-lg font-medium text-[#F4F4F0] hover:text-[#D4FF3F] transition-colors py-2 border-b border-[#1E293B]/40"
          >
            Портфолио
          </button>
          <button
            onClick={() => scrollToSection('services')}
            className="text-left text-lg font-medium text-[#F4F4F0] hover:text-[#D4FF3F] transition-colors py-2 border-b border-[#1E293B]/40"
          >
            Услуги
          </button>
          <button
            onClick={() => scrollToSection('process')}
            className="text-left text-lg font-medium text-[#F4F4F0] hover:text-[#D4FF3F] transition-colors py-2 border-b border-[#1E293B]/40"
          >
            Процес
          </button>
          <button
            onClick={() => scrollToSection('about')}
            className="text-left text-lg font-medium text-[#F4F4F0] hover:text-[#D4FF3F] transition-colors py-2 border-b border-[#1E293B]/40"
          >
            За нас
          </button>
          <button
            onClick={() => scrollToSection('contact')}
            className="text-left text-lg font-medium text-[#F4F4F0] hover:text-[#D4FF3F] transition-colors py-2 border-b border-[#1E293B]/40"
          >
            Контакти
          </button>
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenBrief();
            }}
            className="w-full bg-[#D4FF3F] text-[#0E0F12] font-bold py-3.5 text-center mt-2 flex items-center justify-center gap-2 shadow-lg"
          >
            <Sparkles className="w-4 h-4" />
            <span>Започни проект</span>
          </button>
        </div>
      )}
    </header>
  );
};
