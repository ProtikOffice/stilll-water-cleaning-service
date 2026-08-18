import React from 'react';
import { MapPin, ExternalLink, Compass, CheckCircle2 } from 'lucide-react';
import { COMPANY_INFO } from '../data';

export const ServiceArea: React.FC = () => {
  return (
    <section
      id="service-area"
      className="py-16 sm:py-20 bg-white"
      aria-labelledby="service-area-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-sky-900 rounded-2xl p-6 sm:p-10 lg:p-12 text-white shadow-xl relative overflow-hidden">
          {/* Subtle background glow */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-4">
              <h3 className="text-xs font-bold text-sky-300 uppercase tracking-widest">
                Service Area
              </h3>

              <h2
                id="service-area-heading"
                className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white"
              >
                Serving Florida Communities
              </h2>

              <p className="text-base sm:text-lg text-sky-100 font-medium leading-relaxed opacity-90">
                {COMPANY_INFO.serviceAreaText}
              </p>

              <p className="text-xs sm:text-sm text-sky-200/80 leading-relaxed max-w-xl">
                Providing reliable residential home and commercial business cleaning across Florida. Our team is equipped for scheduled visits, deep cleaning resets, and custom property requirements.
              </p>

              <div className="pt-2 flex flex-wrap gap-4 text-xs text-sky-100 font-medium">
                <div className="flex items-center gap-1.5 bg-sky-950/40 px-3 py-1.5 rounded-lg border border-sky-800/60">
                  <CheckCircle2 className="w-3.5 h-3.5 text-sky-400" />
                  <span>Residential & Commercial</span>
                </div>
                <div className="flex items-center gap-1.5 bg-sky-950/40 px-3 py-1.5 rounded-lg border border-sky-800/60">
                  <CheckCircle2 className="w-3.5 h-3.5 text-sky-400" />
                  <span>Flexible Scheduling</span>
                </div>
              </div>

              {/* View Location on Google Maps Button styled per Sleek Interface */}
              <div className="pt-4">
                <a
                  href={COMPANY_INFO.serviceAreaMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="view-google-maps-btn"
                  className="inline-flex items-center justify-center gap-2.5 bg-sky-500 hover:bg-sky-400 active:bg-sky-600 text-white font-bold text-sm py-3 px-8 rounded-xl shadow-lg shadow-sky-950/40 transition-all hover:scale-[1.02] active:scale-[0.98]"
                >
                  <MapPin className="w-4 h-4 text-white" />
                  <span>View Location on Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5 text-white" />
                </a>
              </div>
            </div>

            {/* Right Information Card */}
            <div className="lg:col-span-5">
              <div className="bg-sky-950/60 backdrop-blur-md rounded-2xl p-6 border border-sky-800/60 space-y-4">
                <div className="flex items-center gap-3 border-b border-sky-800/60 pb-3">
                  <div className="w-9 h-9 rounded-xl bg-sky-500/20 flex items-center justify-center text-sky-300">
                    <Compass className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">Florida Service Coverage</h4>
                    <p className="text-[11px] text-sky-300">Residential & Commercial</p>
                  </div>
                </div>

                <div className="space-y-2.5 text-xs text-sky-100">
                  <div className="flex justify-between items-center py-1 border-b border-sky-800/40">
                    <span className="text-sky-300">Coverage:</span>
                    <span className="font-semibold text-white">Surrounding Florida Area</span>
                  </div>
                  <div className="flex justify-between items-center py-1 border-b border-sky-800/40">
                    <span className="text-sky-300">Availability:</span>
                    <span className="font-semibold text-sky-200">Mon – Sat (Appointments)</span>
                  </div>
                  <div className="flex justify-between items-center py-1">
                    <span className="text-sky-300">Inquiries:</span>
                    <span className="font-semibold text-sky-200">Online Quotes</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
