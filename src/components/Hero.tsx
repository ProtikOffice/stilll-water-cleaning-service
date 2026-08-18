import React from 'react';
import { ArrowRight, Sparkles, MapPin, CheckCircle2, Shield } from 'lucide-react';
import { COMPANY_INFO } from '../data';

export const Hero: React.FC = () => {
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
    <section
      id="home"
      aria-label="Hero Section"
      className="relative min-h-[520px] lg:min-h-[580px] bg-slate-900 overflow-hidden flex items-center"
    >
      {/* Background Graphic & Photographic Underlay */}
      {/* Note: Google Maps banner photo source reference: https://maps.app.goo.gl/ThbbxTb5azr1o3vS6 */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30 mix-blend-luminosity scale-105 transition-transform duration-1000"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=2000&q=85')`,
        }}
        data-maps-source={COMPANY_INFO.heroMapsUrl}
        role="img"
        aria-label="Clean residential living space"
      />

      {/* Sleek Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-sky-950 via-slate-900/90 to-sky-900/40 z-10" />

      {/* Stylized Sleek Watermark Backdrop */}
      <div className="absolute inset-0 flex items-center justify-end pr-10 text-sky-400 opacity-5 select-none pointer-events-none text-7xl sm:text-9xl font-black italic tracking-tighter z-10">
        STILL WATERS
      </div>

      {/* Hero Content Container */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 w-full">
        <div className="max-w-2xl">
          {/* Subtle Sleek Eyebrow */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/20 border border-sky-400/30 text-sky-300 text-xs font-bold uppercase tracking-widest mb-4 backdrop-blur-sm">
            <Sparkles className="w-3.5 h-3.5 text-sky-400" />
            <span>Still Waters Cleaning Services, LLC</span>
          </div>

          {/* Strong Headline */}
          <h2
            id="hero-main-title"
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white leading-tight tracking-tight mb-4"
          >
            A Cleaner Space.<br />
            <span className="text-sky-400">A Calmer Life.</span>
          </h2>

          {/* Subheading */}
          <p className="text-sky-100 text-base sm:text-lg mb-8 opacity-90 leading-relaxed font-normal">
            {COMPANY_INFO.subheadline}
          </p>

          {/* Sleek CTA Buttons */}
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              onClick={(e) => scrollToSection(e, '#contact')}
              id="hero-cta-quote-btn"
              className="inline-flex items-center justify-center gap-2 bg-sky-500 hover:bg-sky-400 active:bg-sky-600 text-white px-8 py-3 rounded-lg font-bold text-sm sm:text-base shadow-lg shadow-sky-900/40 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>Get a Quote</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="#contact"
              onClick={(e) => scrollToSection(e, '#contact')}
              id="hero-cta-contact-btn"
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 active:bg-white/25 text-white border border-white/30 px-8 py-3 rounded-lg font-bold text-sm sm:text-base backdrop-blur-sm transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>Contact Us</span>
            </a>
          </div>

          {/* Bottom Quick Feature Row */}
          <div className="mt-10 pt-6 border-t border-white/10 flex flex-wrap items-center gap-6 text-xs sm:text-sm text-slate-300 font-medium">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-sky-400" />
              <span>Residential & Commercial</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-emerald-400" />
              <span>Dependable & Detailed</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-teal-400" />
              <span>Florida Region</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
