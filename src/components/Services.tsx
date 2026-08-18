import React from 'react';
import {
  Home,
  Sparkles,
  Truck,
  Building,
  Calendar,
  Sliders,
  ArrowRight,
  Check,
} from 'lucide-react';
import { SERVICES_LIST, ServiceItem } from '../data';

interface ServicesProps {
  onSelectService?: (serviceId: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onSelectService }) => {
  const getIcon = (iconName: ServiceItem['iconName']) => {
    switch (iconName) {
      case 'home':
        return <Home className="w-5 h-5 text-sky-600" />;
      case 'sparkles':
        return <Sparkles className="w-5 h-5 text-emerald-600" />;
      case 'truck':
        return <Truck className="w-5 h-5 text-sky-600" />;
      case 'building':
        return <Building className="w-5 h-5 text-teal-600" />;
      case 'calendar':
        return <Calendar className="w-5 h-5 text-sky-600" />;
      case 'sliders':
        return <Sliders className="w-5 h-5 text-emerald-600" />;
      default:
        return <Sparkles className="w-5 h-5 text-sky-600" />;
    }
  };

  const handleRequestQuote = (serviceId: string) => {
    if (onSelectService) {
      onSelectService(serviceId);
    }
    const contactSection = document.querySelector('#contact');
    if (contactSection) {
      const offset = 75;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = contactSection.getBoundingClientRect().top;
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
      id="services"
      className="py-16 sm:py-20 bg-slate-50 border-t border-slate-200/60"
      aria-labelledby="services-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Sleek Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
          <h3 className="text-xs font-bold text-sky-600 uppercase tracking-widest mb-1.5">
            Our Services
          </h3>
          <h2
            id="services-heading"
            className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight"
          >
            Comprehensive Cleaning Solutions
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            Professional cleaning services tailored for residential homes and commercial businesses.
          </p>
        </div>

        {/* 6 Services Grid with Sleek Styling */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {SERVICES_LIST.map((service) => (
            <div
              key={service.id}
              className="bg-white p-5 sm:p-6 rounded-2xl shadow-sm border border-slate-100 hover:border-sky-300 hover:shadow-md transition-all duration-200 flex flex-col justify-between group"
            >
              <div>
                {/* Header Icon + Title */}
                <div className="flex items-center gap-3 mb-3.5">
                  <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center group-hover:bg-sky-50 group-hover:border-sky-200 transition-colors">
                    {getIcon(service.iconName)}
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-sky-600 transition-colors">
                      {service.title}
                    </h3>
                  </div>
                </div>

                {/* Description */}
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-4">
                  {service.description}
                </p>

                {/* Feature Bullets */}
                <ul className="space-y-1.5 mb-6 pt-3 border-t border-slate-100 text-xs text-slate-700">
                  {service.features.map((feat, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Button - Sleek styling */}
              <button
                type="button"
                onClick={() => handleRequestQuote(service.id)}
                className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl text-xs font-bold uppercase tracking-wider text-sky-700 bg-sky-50 hover:bg-sky-600 hover:text-white active:bg-sky-700 border border-sky-100 hover:border-transparent transition-all"
                aria-label={`Request a quote for ${service.title}`}
              >
                <span>Request a Quote</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
