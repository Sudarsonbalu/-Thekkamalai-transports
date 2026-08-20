import React from 'react';
import { Phone, MessageSquare, Mail, MapPin, ArrowUp, ShieldCheck, Building2 } from 'lucide-react';
import { Logo } from './Logo';
import { BRAND, CONTACT_DATA } from '../data/transportData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#051326] text-white border-t border-[#123E73] relative overflow-hidden">
      {/* Top Footer Main Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          
          {/* Col 1: Brand & Tagline */}
          <div className="lg:col-span-5 space-y-5">
            <Logo variant="light" size="md" />
            
            <p className="text-sm text-slate-300 leading-relaxed max-w-md">
              Safe, dependable, and efficient transportation solutions across all districts of Tamil Nadu and major interstate destinations.
            </p>

            <div className="flex items-center gap-2 text-xs font-semibold text-[#F5B400] pt-1">
              <ShieldCheck className="w-4 h-4" />
              <span>{BRAND.subTagline}</span>
            </div>

            <div className="pt-2 p-4 rounded-xl bg-[#0c223f]/70 border border-[#123E73] max-w-md">
              <span className="text-slate-400 block text-[10px] uppercase font-mono tracking-wider">Proprietors</span>
              <span className="text-white font-heading font-black text-sm sm:text-base mt-0.5 block">{BRAND.ownersDisplay}</span>
              <span className="text-[#F5B400] text-xs font-medium block mt-1">25+ Years of Industry Trust</span>
            </div>
          </div>

          {/* Col 2: Contact & Locations */}
          <div className="lg:col-span-7 space-y-4">
            <h4 className="text-sm font-heading font-bold text-white uppercase tracking-wider border-b border-[#123E73] pb-2">
              Contact & Locations
            </h4>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-1">
              {/* Left Column: Direct Communication */}
              <div className="space-y-3 text-xs sm:text-sm text-slate-300">
                <span className="text-[11px] font-mono text-[#F5B400] font-bold uppercase tracking-wider block">Direct Contact</span>
                
                <a
                  href={`tel:${CONTACT_DATA.phone}`}
                  className="flex items-center gap-2.5 hover:text-[#F5B400] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#F5B400] shrink-0" />
                  <span>{CONTACT_DATA.phoneDisplay} (Primary)</span>
                </a>

                {CONTACT_DATA.secondaryPhone && (
                  <a
                    href={`tel:${CONTACT_DATA.secondaryPhone}`}
                    className="flex items-center gap-2.5 hover:text-[#F5B400] transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#F5B400] shrink-0" />
                    <span>{CONTACT_DATA.secondaryPhoneDisplay} (Alternate)</span>
                  </a>
                )}

                <a
                  href={`https://wa.me/${CONTACT_DATA.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 hover:text-emerald-400 transition-colors"
                >
                  <MessageSquare className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>WhatsApp: {CONTACT_DATA.whatsappDisplay}</span>
                </a>

                <a
                  href={`mailto:${CONTACT_DATA.email}`}
                  className="flex items-center gap-2.5 hover:text-[#F5B400] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#F5B400] shrink-0" />
                  <span>{CONTACT_DATA.email}</span>
                </a>
              </div>

              {/* Right Column: Key Locations */}
              <div className="space-y-3 text-xs sm:text-sm text-slate-300">
                <span className="text-[11px] font-mono text-[#F5B400] font-bold uppercase tracking-wider block">Office & Vehicle Stand</span>

                {/* Head Office */}
                <a
                  href={CONTACT_DATA.officeMapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2.5 text-slate-300 hover:text-[#F5B400] transition-colors group p-2.5 rounded-lg bg-[#0c223f]/50 border border-[#123E73]"
                  title="View Head Office on Google Maps"
                >
                  <Building2 className="w-4 h-4 text-[#F5B400] shrink-0 mt-0.5" />
                  <span className="leading-snug">
                    <strong className="text-white font-heading font-bold block">Head Office:</strong>
                    {CONTACT_DATA.officeAddress}
                  </span>
                </a>

                {/* Vehicle Stand */}
                <a
                  href={CONTACT_DATA.standMapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2.5 text-slate-300 hover:text-[#F5B400] transition-colors group p-2.5 rounded-lg bg-[#0c223f]/50 border border-[#123E73]"
                  title="View Vehicle Stand on Google Maps"
                >
                  <MapPin className="w-4 h-4 text-[#F5B400] shrink-0 mt-0.5" />
                  <span className="leading-snug">
                    <strong className="text-white font-heading font-bold block">Vehicle Stand:</strong>
                    {CONTACT_DATA.standAddress}
                  </span>
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Copyright & Back to Top Bar */}
      <div className="border-t border-[#123E73]/60 bg-[#030d1a] py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-400 text-center sm:text-left">
            © 2026 Thekkamalai Transport. All Rights Reserved.
          </p>

          <p className="text-xs text-slate-500 text-center">
            {BRAND.tagline}
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="p-2 rounded-lg bg-[#123E73] text-[#F5B400] hover:bg-[#F5B400] hover:text-[#071A33] transition-colors shadow-md flex items-center gap-1.5 text-xs font-bold"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
