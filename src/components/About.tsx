import React from 'react';
import { Check, ShieldCheck, HeartHandshake, Sparkles } from 'lucide-react';
import { COMPANY_INFO, ABOUT_FEATURES } from '../data';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-16 sm:py-20 bg-slate-50" aria-labelledby="about-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white p-6 sm:p-10 rounded-2xl shadow-sm border border-slate-100">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-5">
              <div>
                <h3 className="text-xs font-bold text-sky-600 uppercase tracking-widest mb-2">
                  About Us
                </h3>
                <h2
                  id="about-heading"
                  className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight leading-snug"
                >
                  {COMPANY_INFO.aboutHeadline}
                </h2>
              </div>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                At <strong className="font-semibold text-slate-900">{COMPANY_INFO.name}</strong>, we focus on dependable, detailed, and professional cleaning services for homes and businesses across Florida, ensuring every corner shines.
              </p>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Whether you need regular maintenance, a comprehensive deep clean, or move-in preparation, our experienced cleaners approach every project with meticulous care, modern equipment, and trustworthy professionalism.
              </p>

              {/* 3 Sleek Check Badges styled like the Sleek Interface theme */}
              <div className="pt-2 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                {/* Reliable Service */}
                <div className="flex items-center gap-3 p-3 bg-sky-50 rounded-xl border border-sky-100">
                  <div className="w-8 h-8 rounded-full bg-white shadow-xs flex items-center justify-center text-sky-600 shrink-0 font-bold text-sm">
                    <Check className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-sky-900 leading-tight">
                      Reliable Service
                    </span>
                    <span className="block text-[11px] text-sky-700">Punctual & Dependable</span>
                  </div>
                </div>

                {/* Attention to Detail */}
                <div className="flex items-center gap-3 p-3 bg-emerald-50 rounded-xl border border-emerald-100">
                  <div className="w-8 h-8 rounded-full bg-white shadow-xs flex items-center justify-center text-emerald-600 shrink-0 font-bold text-sm">
                    <Check className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-emerald-900 leading-tight">
                      Attention to Detail
                    </span>
                    <span className="block text-[11px] text-emerald-700">Meticulous Care</span>
                  </div>
                </div>

                {/* Customer Satisfaction */}
                <div className="flex items-center gap-3 p-3 bg-teal-50 rounded-xl border border-teal-100">
                  <div className="w-8 h-8 rounded-full bg-white shadow-xs flex items-center justify-center text-teal-600 shrink-0 font-bold text-sm">
                    <Check className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-teal-900 leading-tight">
                      Satisfaction
                    </span>
                    <span className="block text-[11px] text-teal-700">Peace of Mind</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Showcase Card */}
            <div className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden shadow-md border border-slate-100 bg-slate-100">
                <img
                  src="https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=1000&q=80"
                  alt="Spotless clean interior prepared by Still Waters Cleaning Services"
                  className="w-full h-72 sm:h-80 object-cover hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sky-300 mb-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    Florida Dedicated
                  </span>
                  <p className="text-sm font-semibold leading-snug text-slate-100">
                    Trusted cleaning solutions tailored to your unique home and business schedule.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
