import React from 'react';
import { ArrowRight, Phone, ShieldCheck, Sparkles, Navigation } from 'lucide-react';
import { BRAND, CONTACT_DATA } from '../data/transportData';

export const FinalCTA: React.FC = () => {
  return (
    <section className="py-20 lg:py-24 bg-[#071A33] relative overflow-hidden text-white border-t border-[#123E73]">
      {/* Background Animated Gradient Glow & Road Lines */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#123E73]/50 rounded-full blur-3xl animate-pulse-glow" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-[#F5B400]/10 rounded-full blur-3xl" />
      </div>

      {/* Decorative Golden Road Track */}
      <div className="absolute inset-0 pointer-events-none opacity-25">
        <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 1200 400" fill="none">
          <path d="M-100,200 Q 600,100 1300,200" stroke="#F5B400" strokeWidth="2" strokeDasharray="16 16" className="animate-road-move" />
          <path d="M-100,220 Q 600,120 1300,220" stroke="#123E73" strokeWidth="12" />
        </svg>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* Top Mini Pill */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#123E73] border border-[#F5B400]/40 text-[#F5B400] text-xs font-semibold uppercase tracking-wider mb-6">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Safe • Reliable • On Time</span>
        </div>

        {/* Main Heading */}
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-black text-white tracking-tight leading-tight">
          Reliable Transport Starts Here.
        </h2>

        {/* Description */}
        <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl mx-auto font-normal leading-relaxed">
          Moving your goods safely, reliably and responsibly across Tamil Nadu and beyond.
        </p>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#contact"
            id="final-cta-contact-btn"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-[#F5B400] hover:bg-[#D99E00] text-[#071A33] font-heading font-bold text-base shadow-xl shadow-[#F5B400]/25 transition-all duration-300 hover:-translate-y-1 group"
          >
            <span>Contact Thekkamalai Transport</span>
            <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
          </a>

          <a
            href={`tel:${CONTACT_DATA.phone}`}
            id="final-cta-call-btn"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-[#123E73]/60 hover:bg-[#123E73] text-white border border-slate-700 hover:border-[#F5B400]/50 font-heading font-semibold text-base transition-all duration-300"
          >
            <Phone className="w-4 h-4 text-[#F5B400]" />
            <span>Call {CONTACT_DATA.phoneDisplay}</span>
          </a>
        </div>

        {/* Bottom Trust Indicators */}
        <div className="mt-10 pt-6 border-t border-slate-800/80 flex flex-wrap items-center justify-center gap-6 text-xs sm:text-sm text-slate-400">
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-[#F5B400]" />
            All 34+ Tamil Nadu Districts
          </span>
          <span className="hidden sm:inline text-slate-700">•</span>
          <span className="flex items-center gap-1.5">
            <Navigation className="w-4 h-4 text-[#F5B400]" />
            Key Interstate Corridors
          </span>
          <span className="hidden sm:inline text-slate-700">•</span>
          <span className="text-slate-300 font-semibold">
            {BRAND.tagline}
          </span>
        </div>

      </div>
    </section>
  );
};
