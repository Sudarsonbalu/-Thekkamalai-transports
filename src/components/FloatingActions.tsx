import React, { useState, useEffect } from 'react';
import { Phone, MessageSquare, ChevronUp } from 'lucide-react';
import { CONTACT_DATA } from '../data/transportData';

export const FloatingActions: React.FC = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-2 sm:gap-3 pointer-events-auto">
      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll to top"
          className="w-11 h-11 rounded-full bg-[#071A33] hover:bg-[#123E73] text-[#F5B400] border border-[#123E73] shadow-xl flex items-center justify-center transition-all duration-300 hover:-translate-y-1"
        >
          <ChevronUp className="w-5 h-5" />
        </button>
      )}

      {/* Floating WhatsApp Action */}
      <a
        href={`https://wa.me/${CONTACT_DATA.whatsapp}?text=Hello%20Thekkamalai%20Transport,%20I%20am%20looking%20for%20transportation%20services.`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="w-13 h-13 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110 border-2 border-white/20 group"
      >
        <MessageSquare className="w-6 h-6" />
        <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-300 text-xs font-bold pl-0 group-hover:pl-2 group-hover:pr-3">
          Chat on WhatsApp
        </span>
      </a>

      {/* Floating Call Action */}
      <a
        href={`tel:${CONTACT_DATA.phone}`}
        aria-label="Call Thekkamalai Transport"
        className="w-13 h-13 rounded-full bg-[#F5B400] hover:bg-[#D99E00] text-[#071A33] shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110 border-2 border-[#071A33]/20 group"
      >
        <Phone className="w-6 h-6" />
        <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-300 text-xs font-bold font-heading pl-0 group-hover:pl-2 group-hover:pr-3">
          Call Directly
        </span>
      </a>
    </div>
  );
};
