import React from 'react';
import { ShieldCheck, Award, MapPin } from 'lucide-react';
import { BRAND } from '../data/transportData';
import brandLogoImg from '../../assets/logo.jpg';

interface BrandInsigniaProps {
  className?: string;
}

export const BrandInsignia: React.FC<BrandInsigniaProps> = ({ className = '' }) => {
  return (
    <div className={`relative bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border-2 border-[#123E73] text-center select-none overflow-hidden ${className}`}>
      {/* Background Accent Halo */}
      <div className="absolute -top-12 -right-12 w-48 h-48 bg-[#F5B400]/15 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-[#123E73]/10 rounded-full blur-2xl pointer-events-none" />

      {/* Official Insignia Brand Artwork */}
      <div className="relative mx-auto w-full max-w-sm sm:max-w-md py-2 flex items-center justify-center">
        <img
          src={brandLogoImg}
          alt="Thekkamalai Transport Official Brand Logo"
          className="w-full h-auto max-h-[340px] object-contain drop-shadow-2xl rounded-2xl transform transition-transform duration-500 hover:scale-[1.03]"
        />
      </div>

      {/* Official Credential Highlights */}
      <div className="mt-4 pt-4 border-t border-slate-200 grid grid-cols-3 gap-2 text-center text-xs text-slate-700 font-semibold">
        <div className="flex flex-col items-center">
          <span className="text-[10px] text-slate-400 font-mono">REGISTRATION</span>
          <span className="font-mono text-[#071A33] font-bold text-xs sm:text-sm">{BRAND.vehicleReg}</span>
        </div>
        <div className="flex flex-col items-center border-x border-slate-200 px-1">
          <span className="text-[10px] text-slate-400 font-mono">PROPRIETORS</span>
          <span className="font-heading text-[#071A33] font-bold text-[11px] sm:text-xs leading-tight mt-0.5">
            {BRAND.proprietor}
          </span>
        </div>
        <div className="flex flex-col items-center">
          <span className="text-[10px] text-slate-400 font-mono">ASSURANCE</span>
          <span className="font-heading text-emerald-700 font-bold text-xs sm:text-sm">Safe & On-Time</span>
        </div>
      </div>
    </div>
  );
};
