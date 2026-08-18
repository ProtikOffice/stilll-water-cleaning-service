import React from 'react';
import {
  ShieldCheck,
  Sparkles,
  Clock,
  Smile,
  Building2,
  HeartHandshake,
} from 'lucide-react';
import { WHY_CHOOSE_ITEMS, WhyChooseItem } from '../data';

export const WhyChooseUs: React.FC = () => {
  const getIcon = (iconName: WhyChooseItem['iconName']) => {
    switch (iconName) {
      case 'shield':
        return <ShieldCheck className="w-5 h-5 text-sky-600" />;
      case 'sparkles':
        return <Sparkles className="w-5 h-5 text-emerald-600" />;
      case 'clock':
        return <Clock className="w-5 h-5 text-sky-600" />;
      case 'smile':
        return <Smile className="w-5 h-5 text-teal-600" />;
      case 'building2':
        return <Building2 className="w-5 h-5 text-sky-600" />;
      case 'heartHandshake':
        return <HeartHandshake className="w-5 h-5 text-emerald-600" />;
      default:
        return <ShieldCheck className="w-5 h-5 text-sky-600" />;
    }
  };

  return (
    <section
      id="why-choose-us"
      className="py-16 sm:py-20 bg-white"
      aria-labelledby="why-choose-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
          <h3 className="text-xs font-bold text-sky-600 uppercase tracking-widest mb-1.5">
            Why Choose Still Waters
          </h3>
          <h2
            id="why-choose-heading"
            className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight"
          >
            Why Choose Still Waters?
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            Delivering peace of mind with dependable standards, personalized care, and meticulous attention.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {WHY_CHOOSE_ITEMS.map((item) => (
            <div
              key={item.id}
              className="p-5 sm:p-6 rounded-2xl bg-slate-50/70 border border-slate-100 hover:bg-white hover:border-sky-300 hover:shadow-md transition-all duration-200 group"
            >
              <div className="w-10 h-10 rounded-xl bg-white border border-slate-100 shadow-xs flex items-center justify-center mb-4 group-hover:scale-105 group-hover:border-sky-200 transition-all">
                {getIcon(item.iconName)}
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-2 group-hover:text-sky-700 transition-colors">
                {item.title}
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
