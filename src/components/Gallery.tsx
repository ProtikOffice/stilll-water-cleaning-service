import React, { useState } from 'react';
import { ExternalLink, Sparkles, MapPin, ZoomIn, X } from 'lucide-react';
import { GALLERY_ITEMS, GalleryItem } from '../data';

export const Gallery: React.FC = () => {
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);

  return (
    <section
      id="gallery"
      className="py-16 sm:py-20 bg-slate-50 border-t border-slate-200/60"
      aria-labelledby="gallery-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Sleek Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
          <h3 className="text-xs font-bold text-sky-600 uppercase tracking-widest mb-1.5">
            Gallery
          </h3>
          <h2
            id="gallery-heading"
            className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight"
          >
            Our Work
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            A glimpse of the care and attention we bring to every cleaning project.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {GALLERY_ITEMS.map((item, index) => (
            <div
              key={item.id}
              className={`group relative overflow-hidden rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between ${
                index === 0 ? 'sm:col-span-2 lg:col-span-2' : ''
              }`}
            >
              {/* Image Container with Hover Zoom */}
              <div className="relative h-60 sm:h-72 w-full overflow-hidden bg-slate-100">
                <img
                  src={item.directImageUrl}
                  alt={item.altText}
                  data-maps-source={item.mapsUrl}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent opacity-60 group-hover:opacity-75 transition-opacity duration-200" />

                {/* Category Badge */}
                <div className="absolute top-3.5 left-3.5">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 backdrop-blur-md text-[11px] font-bold text-slate-800 shadow-xs">
                    <Sparkles className="w-3 h-3 text-sky-600" />
                    {item.category}
                  </span>
                </div>

                {/* Quick View Trigger */}
                <button
                  type="button"
                  onClick={() => setActiveItem(item)}
                  className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-black/40 hover:bg-black/70 text-white backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                  aria-label={`Preview ${item.title}`}
                >
                  <ZoomIn className="w-4 h-4" />
                </button>

                {/* Title overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                  <h3 className="text-base sm:text-lg font-bold leading-snug drop-shadow-sm mb-0.5">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-200 line-clamp-1 drop-shadow-sm font-normal">
                    {item.description}
                  </p>
                </div>
              </div>

              {/* Bottom Card Link */}
              <div className="px-4 py-3 bg-white flex items-center justify-between border-t border-slate-100">
                <span className="text-[11px] font-medium text-slate-500 flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-sky-500" />
                  Florida Location
                </span>

                <a
                  href={item.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-sky-600 hover:text-sky-800 hover:underline transition-colors"
                  aria-label={`View ${item.title} photo on Google Maps (opens in new tab)`}
                >
                  <span>View on Google Maps</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Modal for full photo preview */}
        {activeItem && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in"
            onClick={() => setActiveItem(null)}
            role="dialog"
            aria-modal="true"
            aria-label="Enlarged gallery photo view"
          >
            <div
              className="relative max-w-2xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative h-72 sm:h-88 w-full">
                <img
                  src={activeItem.directImageUrl}
                  alt={activeItem.altText}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setActiveItem(null)}
                  className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="p-5 sm:p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-sky-600">
                    {activeItem.category}
                  </span>
                  <a
                    href={activeItem.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-sky-600 hover:underline"
                  >
                    <span>View original link on Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-1">{activeItem.title}</h3>
                <p className="text-slate-600 text-xs sm:text-sm mb-4">{activeItem.description}</p>
                <button
                  type="button"
                  onClick={() => setActiveItem(null)}
                  className="w-full py-2.5 px-4 bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-xs rounded-xl uppercase tracking-wider transition-colors"
                >
                  Close Preview
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
