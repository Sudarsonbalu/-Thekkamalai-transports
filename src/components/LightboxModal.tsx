import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, MapPin, Truck, Sparkles } from 'lucide-react';
import { GalleryImage } from '../types';

interface LightboxModalProps {
  images: GalleryImage[];
  currentIndex: number;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  images,
  currentIndex,
  onClose,
  onNext,
  onPrev,
}) => {
  const currentImage = images[currentIndex];

  // Keyboard navigation support
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNext();
      if (e.key === 'ArrowLeft') onPrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, onNext, onPrev]);

  if (!currentImage) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#071A33]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 select-none animate-fadeIn"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Gallery Lightbox"
    >
      {/* Top Header Actions */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-20">
        <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#123E73]/80 border border-[#F5B400]/40 text-[#F5B400] text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>{currentImage.storyTag}</span>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close Lightbox"
          className="p-2.5 rounded-full bg-[#123E73] text-white hover:text-[#F5B400] hover:bg-[#0c223f] border border-slate-700 transition-colors shadow-lg"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      {/* Main Container */}
      <div
        className="relative max-w-5xl w-full flex flex-col items-center my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Image Frame */}
        <div className="relative max-h-[68vh] w-full rounded-2xl overflow-hidden shadow-2xl border border-[#123E73] bg-black flex items-center justify-center">
          <img
            src={currentImage.imageUrl}
            alt={currentImage.title}
            referrerPolicy="no-referrer"
            className="max-h-[68vh] w-full object-contain mx-auto"
          />

          {/* Navigation Arrows */}
          <button
            type="button"
            onClick={onPrev}
            aria-label="Previous Image"
            className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 p-2 sm:p-3 rounded-full bg-[#071A33]/80 text-white hover:text-[#F5B400] hover:bg-[#071A33] border border-[#123E73] transition-colors shadow-lg"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            type="button"
            onClick={onNext}
            aria-label="Next Image"
            className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 p-2 sm:p-3 rounded-full bg-[#071A33]/80 text-white hover:text-[#F5B400] hover:bg-[#071A33] border border-[#123E73] transition-colors shadow-lg"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        {/* Bottom Story Description Bar */}
        <div className="w-full mt-4 bg-[#0c223f] rounded-xl p-4 sm:p-5 border border-[#123E73] text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xl">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-[#F5B400] font-bold uppercase">
                {currentImage.storyTag}
              </span>
              <span className="text-slate-500">•</span>
              <span className="text-xs text-slate-400 font-mono">
                {currentIndex + 1} / {images.length}
              </span>
            </div>
            <h3 className="text-lg font-heading font-bold text-white">
              {currentImage.title}
            </h3>
            <p className="text-xs sm:text-sm text-slate-300">
              {currentImage.description}
            </p>
          </div>

          <div className="flex flex-wrap sm:flex-col items-start sm:items-end gap-2 shrink-0 text-xs text-slate-400">
            <span className="flex items-center gap-1.5 text-slate-300">
              <MapPin className="w-3.5 h-3.5 text-[#F5B400]" />
              {currentImage.location}
            </span>
            <span className="flex items-center gap-1.5 text-slate-300">
              <Truck className="w-3.5 h-3.5 text-[#F5B400]" />
              {currentImage.vehicleType}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
