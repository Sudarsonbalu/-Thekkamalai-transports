import React from 'react';
import { 
  ShieldCheck, 
  CheckCircle2, 
  Clock, 
  UserCheck, 
  Truck, 
  HeartHandshake, 
  Sparkles, 
  Route 
} from 'lucide-react';
import { WHY_CHOOSE_US_DATA } from '../data/transportData';

export const WhyChooseUsSection: React.FC = () => {
  const getFeatureIcon = (iconName: string) => {
    switch (iconName) {
      case 'ShieldCheck':
        return ShieldCheck;
      case 'CheckCircle2':
        return CheckCircle2;
      case 'Clock':
        return Clock;
      case 'UserCheck':
        return UserCheck;
      case 'Truck':
        return Truck;
      case 'HeartHandshake':
      default:
        return HeartHandshake;
    }
  };

  return (
    <section id="why-us" className="py-20 lg:py-28 bg-[#071A33] relative overflow-hidden text-white">
      {/* Background Animated Route Network Lines */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 1200 800" fill="none">
          <path d="M0 200 Q 400 100 800 400 T 1200 300" stroke="#F5B400" strokeWidth="2" strokeDasharray="10 10" className="animate-road-move" />
          <path d="M0 600 Q 500 700 900 450 T 1200 700" stroke="#123E73" strokeWidth="4" />
          <path d="M100 0 Q 300 500 700 800" stroke="#F5B400" strokeWidth="1" strokeDasharray="6 6" />
        </svg>
      </div>

      {/* Subtle Glow Spheres */}
      <div className="absolute top-1/2 -left-20 w-80 h-80 bg-[#123E73]/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#F5B400]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#123E73]/80 border border-[#F5B400]/40 text-[#F5B400] text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Our Commitment</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-black text-white tracking-tight">
            Why Choose Thekkamalai Transport?
          </h2>
          
          <p className="mt-4 text-base sm:text-lg text-slate-300 font-normal">
            Built on trust, safety, and punctual execution for every commercial and personal consignment.
          </p>
        </div>

        {/* 6 Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {WHY_CHOOSE_US_DATA.map((feature, idx) => {
            const IconComponent = getFeatureIcon(feature.icon);
            return (
              <div
                key={feature.id}
                id={`why-card-${feature.id}`}
                className="relative bg-gradient-to-br from-[#0c223f] to-[#071A33] p-5 sm:p-7 rounded-2xl border border-[#123E73] hover:border-[#F5B400]/70 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-[#F5B400]/10 group flex flex-col justify-between"
              >
                <div>
                  {/* Top Bar with Icon & Tag */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-14 h-14 rounded-xl bg-[#123E73] text-[#F5B400] flex items-center justify-center group-hover:scale-110 group-hover:bg-[#F5B400] group-hover:text-[#071A33] transition-all duration-300 shadow-md">
                      <IconComponent className="w-7 h-7" />
                    </div>

                    <span className="text-[11px] font-bold font-mono tracking-wider text-[#F5B400] bg-[#123E73]/60 px-3 py-1 rounded-full border border-[#F5B400]/20">
                      {feature.tag}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-heading font-bold text-white mb-2.5 group-hover:text-[#F5B400] transition-colors">
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-slate-300 leading-relaxed font-normal">
                    {feature.description}
                  </p>
                </div>

                {/* Bottom Card Route Hint */}
                <div className="pt-4 mt-6 border-t border-[#123E73]/60 flex items-center justify-between text-xs text-slate-400">
                  <span className="flex items-center gap-1">
                    <Route className="w-3.5 h-3.5 text-[#F5B400]" /> Verified Standard
                  </span>
                  <span className="text-slate-500 font-mono">0{idx + 1}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Trust Banner */}
        <div className="mt-14 p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-[#123E73] via-[#0e2d53] to-[#123E73] border border-[#F5B400]/30 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 text-left">
            <div className="w-12 h-12 rounded-xl bg-[#F5B400] text-[#071A33] flex items-center justify-center shrink-0 font-black">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <div>
              <h4 className="text-lg font-heading font-bold text-white">
                Every Consignment Handled with Absolute Care
              </h4>
              <p className="text-xs sm:text-sm text-slate-200">
                Operating with safety protocols, experienced drivers, and prompt communication across all destinations.
              </p>
            </div>
          </div>

          <a
            href="#contact"
            className="shrink-0 w-full sm:w-auto text-center px-6 py-3 rounded-xl bg-[#F5B400] hover:bg-[#D99E00] text-[#071A33] font-heading font-bold text-sm shadow-md transition-all hover:scale-105"
          >
            Connect with Our Team
          </a>
        </div>

      </div>
    </section>
  );
};
