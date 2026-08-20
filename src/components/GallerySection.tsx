import React, { useState } from 'react';
import { Camera, Eye, MapPin, Sparkles } from 'lucide-react';
import { GALLERY_IMAGES } from '../data/transportData';
import { LightboxModal } from './LightboxModal';
import { GalleryImage } from '../types';

export const GallerySection: React.FC = () => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const handleOpenLightbox = (image: GalleryImage) => {
    const idx = GALLERY_IMAGES.findIndex((item) => item.id === image.id);
    setLightboxIndex(idx !== -1 ? idx : 0);
  };

  const handleNext = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % GALLERY_IMAGES.length);
    }
  };

  const handlePrev = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length);
    }
  };

  return (
    <section id="gallery" className="py-20 lg:py-28 bg-white relative overflow-hidden">
      {/* Background Soft Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#123E73_1px,transparent_1px)] [background-size:32px_32px] opacity-5 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#123E73]/10 border border-[#123E73]/20 text-[#123E73] text-xs font-bold uppercase tracking-wider mb-3">
            <Camera className="w-3.5 h-3.5 text-[#F5B400]" />
            <span>Our Fleet</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-black text-[#071A33] tracking-tight">
            Vehicles
          </h2>
          
          <p className="mt-4 text-base sm:text-lg text-slate-600 font-normal">
            Explore our dependable fleet of commercial vehicles ready for safe and punctual goods transportation across Tamil Nadu.
          </p>
        </div>

        {/* Masonry / Responsive Grid (3 cols desktop, 2 cols tablet, 1 col mobile) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {GALLERY_IMAGES.map((image) => (
            <div
              key={image.id}
              id={`gallery-item-${image.id}`}
              onClick={() => handleOpenLightbox(image)}
              className="group relative rounded-2xl overflow-hidden shadow-md hover:shadow-2xl bg-[#071A33] cursor-pointer transition-all duration-500 hover:-translate-y-1 border border-slate-200 hover:border-[#F5B400]"
            >
              {/* Image Container */}
              <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-slate-900">
                <img
                  src={image.imageUrl}
                  alt={image.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center transform transition-transform duration-700 group-hover:scale-110"
                />

                {/* Dark Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#071A33] via-[#071A33]/30 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />

                {/* Top Storytelling Badge */}
                <div className="absolute top-3 left-3 bg-[#071A33]/80 backdrop-blur-md px-3 py-1 rounded-md border border-[#F5B400]/40 text-[11px] font-heading font-bold text-[#F5B400] flex items-center gap-1.5 shadow">
                  <Sparkles className="w-3 h-3" />
                  <span>{image.storyTag}</span>
                </div>

                {/* Center Hover View Icon */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-12 h-12 rounded-full bg-[#F5B400] text-[#071A33] flex items-center justify-center shadow-xl transform scale-75 group-hover:scale-100 transition-transform duration-300">
                    <Eye className="w-6 h-6" />
                  </div>
                </div>

                {/* Bottom Story Capsule */}
                <div className="absolute bottom-3 left-3 right-3 p-3 rounded-xl bg-[#071A33]/90 backdrop-blur-sm border border-[#123E73] text-white">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-[10px] font-mono font-bold text-[#F5B400] bg-[#123E73] px-2 py-0.5 rounded border border-[#F5B400]/30 truncate">
                      {image.vehicleType}
                    </span>
                  </div>
                  <h3 className="text-sm font-heading font-bold text-white group-hover:text-[#F5B400] transition-colors truncate">
                    {image.title}
                  </h3>
                  <div className="flex items-center justify-between text-[11px] text-slate-300 mt-1">
                    <span className="flex items-center gap-1 truncate">
                      <MapPin className="w-3 h-3 text-[#F5B400] shrink-0" />
                      <span className="truncate">{image.location}</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Fullscreen Lightbox Modal */}
      {lightboxIndex !== null && (
        <LightboxModal
          images={GALLERY_IMAGES}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNext={handleNext}
          onPrev={handlePrev}
        />
      )}
    </section>
  );
};
