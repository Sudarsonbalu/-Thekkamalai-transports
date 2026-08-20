import React from 'react';
import { ArrowRight, ShieldCheck, CheckCircle } from 'lucide-react';
import { BRAND } from '../data/transportData';
import { BrandInsignia } from './BrandInsignia';
import { FloatingParticles } from './DecorativeElements';

export const Hero: React.FC = () => {
  return (
    <section
      id="home"
      className="relative min-h-[90vh] lg:min-h-screen flex items-center bg-[#071A33] overflow-hidden pt-24 pb-16 lg:py-0"
    >
      {/* Background Animated Gradient & Subtle Ambient Glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#123E73]/50 rounded-full blur-3xl animate-pulse-glow" />
        <div className="absolute bottom-10 right-10 w-80 h-80 bg-[#F5B400]/15 rounded-full blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(#123E73_1px,transparent_1px)] [background-size:32px_32px] opacity-25" />
        {/* Floating Gold Particles */}
        <FloatingParticles count={22} size={3} color="#F5B400" opacity={0.18} speed={7} />
      </div>

      {/* Decorative Moving Golden Highway / Route Lines in Background */}
      <div className="absolute inset-0 pointer-events-none opacity-40 overflow-hidden">
        <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 1440 800" fill="none">
          {/* Main Highway Curve */}
          <path
            d="M-100 700 C 300 650, 700 450, 1550 520"
            stroke="#123E73"
            strokeWidth="32"
            strokeLinecap="round"
          />
          {/* Animated Center Road Dashes */}
          <path
            d="M-100 700 C 300 650, 700 450, 1550 520"
            stroke="#F5B400"
            strokeWidth="3"
            strokeDasharray="16 16"
            className="animate-road-move"
          />
          {/* Secondary Inter-State Link Path */}
          <path
            d="M200 800 C 600 500, 1000 600, 1500 300"
            stroke="#F5B400"
            strokeWidth="1.5"
            strokeDasharray="8 8"
            opacity="0.3"
            className="animate-road-move"
          />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Hero Copy & Value Proposition */}
          <div className="lg:col-span-7 flex flex-col items-start space-y-6 text-left">
            
            {/* Small Label with Badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#123E73]/80 border border-[#F5B400]/40 text-[#F5B400] text-xs sm:text-sm font-semibold tracking-wider uppercase shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[#F5B400] animate-ping" />
              <span>TRUSTED TRANSPORTATION SERVICES</span>
            </div>

            {/* Main Heading */}
            <div className="space-y-2">
              <h1 className="text-3xl sm:text-5xl xl:text-6xl font-heading font-black tracking-tight text-white uppercase leading-[1.1]">
                THEKKAMALAI <span className="text-[#F5B400]">TRANSPORT</span>
              </h1>
              
              {/* Large Tagline */}
              <p className="text-xl sm:text-3xl lg:text-4xl font-heading font-bold text-slate-100 tracking-tight">
                {BRAND.tagline}
              </p>
            </div>

            {/* Description */}
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed font-normal">
              {BRAND.heroDesc}
            </p>

            {/* Buttons Group */}
            <div className="flex flex-wrap items-center gap-4 pt-2 w-full sm:w-auto">
              <a
                href="#contact"
                id="hero-contact-btn"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-[#F5B400] hover:bg-[#D99E00] text-[#071A33] font-heading font-bold text-base shadow-xl shadow-[#F5B400]/25 hover:shadow-[#F5B400]/40 transition-all duration-300 hover:-translate-y-1 active:translate-y-0 group"
              >
                <span>Contact Us</span>
                <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
              </a>

              <a
                href="#services"
                id="hero-explore-services-btn"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-[#123E73]/60 hover:bg-[#123E73] text-white border border-slate-700 hover:border-[#F5B400]/60 font-heading font-semibold text-base transition-all duration-300 hover:-translate-y-0.5"
              >
                <span>Explore Services</span>
              </a>
            </div>

            {/* Trust Statement & Key Badges */}
            <div className="pt-4 border-t border-slate-800/80 w-full">
              <div className="flex items-center gap-2 text-sm sm:text-base font-medium text-[#F5B400]">
                <ShieldCheck className="w-5 h-5 shrink-0 text-[#F5B400]" />
                <span className="font-semibold">{BRAND.heroTrust}</span>
              </div>

              <div className="flex flex-wrap gap-x-4 gap-y-2 mt-4 text-xs sm:text-sm text-slate-300">
                <div className="flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4 text-[#F5B400] shrink-0" />
                  <span>Safe Handling</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4 text-[#F5B400] shrink-0" />
                  <span>Reliable Transit</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4 text-[#F5B400] shrink-0" />
                  <span>On-Time Arrival</span>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Official Brand Insignia & Visual Card */}
          <div className="lg:col-span-5 relative flex flex-col justify-center">
            <BrandInsignia />
          </div>

        </div>
      </div>
    </section>
  );
};
