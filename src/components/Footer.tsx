import React from 'react';
import { ArrowUp } from 'lucide-react';
import { COMPANY_INFO } from '../data';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.querySelector(id);
    if (element) {
      const offset = 75;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <footer className="bg-white border-t border-slate-100 py-6" id="main-footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Brand and Copyright */}
          <div className="flex flex-col text-center sm:text-left">
            <span className="text-sm font-bold text-sky-900">
              {COMPANY_INFO.name}
            </span>
            <span className="text-[10px] sm:text-[11px] text-slate-400 uppercase tracking-widest font-semibold">
              © {COMPANY_INFO.year} {COMPANY_INFO.tagline}. All Rights Reserved.
            </span>
          </div>

          {/* Quick Nav Links */}
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-[11px] font-bold text-slate-500 uppercase tracking-widest">
            <a
              href="#home"
              onClick={(e) => scrollToSection(e, '#home')}
              className="hover:text-sky-600 transition-colors"
            >
              Home
            </a>
            <a
              href="#about"
              onClick={(e) => scrollToSection(e, '#about')}
              className="hover:text-sky-600 transition-colors"
            >
              About
            </a>
            <a
              href="#services"
              onClick={(e) => scrollToSection(e, '#services')}
              className="hover:text-sky-600 transition-colors"
            >
              Services
            </a>
            <a
              href="#gallery"
              onClick={(e) => scrollToSection(e, '#gallery')}
              className="hover:text-sky-600 transition-colors"
            >
              Gallery
            </a>
            <a
              href="#service-area"
              onClick={(e) => scrollToSection(e, '#service-area')}
              className="hover:text-sky-600 transition-colors"
            >
              Service Area
            </a>
            <a
              href="#contact"
              onClick={(e) => scrollToSection(e, '#contact')}
              className="hover:text-sky-600 transition-colors"
            >
              Contact
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1 text-slate-400 hover:text-sky-600 transition-colors ml-2"
              aria-label="Scroll back to top"
            >
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
