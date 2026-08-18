import React, { useState, useEffect } from 'react';
import { Menu, X, Sparkles, Droplets } from 'lucide-react';
import { COMPANY_INFO } from '../data';

interface NavbarProps {
  onSelectServiceForQuote?: (serviceId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);

      const sections = ['home', 'about', 'services', 'why-choose-us', 'gallery', 'service-area', 'contact'];
      const scrollPosition = window.scrollY + 120;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#home', id: 'home' },
    { label: 'About', href: '#about', id: 'about' },
    { label: 'Services', href: '#services', id: 'services' },
    { label: 'Why Us', href: '#why-choose-us', id: 'why-choose-us' },
    { label: 'Gallery', href: '#gallery', id: 'gallery' },
    { label: 'Service Area', href: '#service-area', id: 'service-area' },
    { label: 'Contact', href: '#contact', id: 'contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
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
    <header
      id="main-header"
      className={`sticky top-0 z-50 transition-all duration-200 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-100 py-2.5'
          : 'bg-white border-b border-slate-100 py-3'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo - Sleek Interface style with circular badge and sky-900 / sky-600 pairing */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="flex items-center gap-2.5 group focus:outline-none"
            id="brand-logo-link"
          >
            <div className="w-8 h-8 bg-sky-600 rounded-full flex items-center justify-center text-white shadow-sm group-hover:bg-sky-500 transition-colors">
              <span className="font-bold text-xs tracking-tight">SW</span>
            </div>
            <div>
              <h1 className="font-bold text-base sm:text-lg tracking-tight text-sky-900 leading-tight">
                Still Waters <span className="font-normal text-sky-600">Cleaning Services</span>
              </h1>
            </div>
          </a>

          {/* Desktop Navigation Links with Sleek active underline indicators */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600" aria-label="Main Navigation">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`py-1 transition-all ${
                    isActive
                      ? 'text-sky-600 border-b-2 border-sky-600 font-semibold'
                      : 'hover:text-sky-600 border-b-2 border-transparent'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Action CTA Button - Sleek rounded-full pill button */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              id="nav-quote-btn"
              className="inline-flex items-center gap-1.5 bg-sky-600 hover:bg-sky-500 active:bg-sky-700 text-white px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider shadow-md transition-all hover:shadow-lg"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Get a Quote</span>
            </a>
          </div>

          {/* Mobile Hamburger Toggle */}
          <div className="flex lg:hidden items-center">
            <button
              type="button"
              id="mobile-menu-toggle-btn"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-lg text-slate-700 hover:bg-slate-50 hover:text-sky-600 transition-colors focus:outline-none focus:ring-2 focus:ring-sky-500"
              aria-label={isMobileMenuOpen ? 'Close main menu' : 'Open main menu'}
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <div
        id="mobile-menu-drawer"
        className={`lg:hidden transition-all duration-300 ease-in-out overflow-hidden ${
          isMobileMenuOpen ? 'max-h-[480px] border-b border-slate-100 bg-white shadow-lg' : 'max-h-0'
        }`}
      >
        <div className="px-5 pt-3 pb-6 space-y-2">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className={`block px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeSection === link.id
                  ? 'bg-sky-50 text-sky-700 font-semibold'
                  : 'text-slate-700 hover:bg-slate-50 hover:text-sky-600'
              }`}
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2">
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="flex items-center justify-center gap-2 w-full bg-sky-600 hover:bg-sky-500 text-white px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider shadow-md transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Get a Quote</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};
