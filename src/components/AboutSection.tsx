import React from 'react';
import { ShieldCheck, Clock, HeartHandshake, CheckCircle2, Award, Users, MapPin, UserCheck } from 'lucide-react';
import { BRAND } from '../data/transportData';
import ownersImg from '../../assets/owners.jpg';

export const AboutSection: React.FC = () => {
  const highlights = [
    {
      title: 'Reliable Service',
      description: 'Dependable transportation solutions tailored to your schedule and consignment specifications.',
      icon: Clock,
      color: 'from-[#071A33] to-[#123E73]',
    },
    {
      title: 'Safe Transportation',
      description: 'Careful handling and responsible movement of goods with zero compromise on safety.',
      icon: ShieldCheck,
      color: 'from-[#123E73] to-[#071A33]',
    },
    {
      title: 'Direct Leadership Commitment',
      description: 'Personal involvement by proprietors T. Balakrishnan and T. Vasudevan ensuring transparent and trustworthy operations.',
      icon: HeartHandshake,
      color: 'from-[#071A33] to-[#123E73]',
    },
  ];

  return (
    <section id="about" className="py-20 lg:py-28 bg-[#F5F7FA] relative overflow-hidden">
      {/* Decorative Subtle Background Shapes */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-slate-200/50 to-transparent pointer-events-none" />
      <div className="absolute -left-20 bottom-10 w-72 h-72 bg-[#123E73]/5 rounded-full blur-2xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Real Owners Photograph & Trust Badges */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              
              {/* Main Photograph Frame */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-white border-2 border-[#123E73] group">
                <img
                  src={ownersImg}
                  alt="T. Balakrishnan & T. Vasudevan - Owners of Thekkamalai Transport"
                  className="w-full h-[340px] sm:h-[500px] object-cover object-top transform transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* Top Visual Label Ribbon */}
                <div className="absolute top-4 left-4 bg-[#071A33]/90 backdrop-blur-sm text-white px-4 py-2 rounded-xl border border-[#F5B400]/50 text-xs font-heading font-bold flex items-center gap-2 shadow-lg">
                  <UserCheck className="w-4 h-4 text-[#F5B400]" />
                  <span>Company Proprietors & Founders</span>
                </div>

                {/* Bottom Story Capsule / Nameplate */}
                <div className="absolute bottom-4 left-4 right-4 bg-[#071A33]/95 backdrop-blur-md p-4 sm:p-5 rounded-2xl shadow-xl border border-[#F5B400]/40 text-white">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-xl bg-[#123E73] text-[#F5B400] flex items-center justify-center font-bold shrink-0 border border-[#F5B400]/30 shadow-inner">
                        <Users className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-[10px] sm:text-[11px] font-mono text-[#F5B400] font-bold uppercase tracking-wider block">
                          PROPRIETORS / OWNERS
                        </span>
                        <h4 className="text-base sm:text-lg font-heading font-black text-white leading-tight">
                          T. BALAKRISHNAN & T. VASUDEVAN
                        </h4>
                      </div>
                    </div>
                    <div className="text-right shrink-0 hidden sm:block">
                      <span className="inline-block px-3 py-1 rounded-lg bg-[#F5B400] text-[#071A33] text-xs font-black font-heading">
                        K. Thekkamalai
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Decorative Accent Graphic */}
              <div className="hidden sm:block absolute -bottom-6 -left-6 w-32 h-32 bg-[#F5B400]/25 rounded-3xl -z-10 transform -rotate-6" />
              <div className="hidden sm:block absolute -top-6 -right-6 w-32 h-32 bg-[#123E73]/15 rounded-3xl -z-10 transform rotate-6" />
            </div>
          </div>

          {/* Right Column: Narrative & 3 Core Highlights */}
          <div className="lg:col-span-6 flex flex-col space-y-6">
            
            {/* Section Tag */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#123E73]/10 border border-[#123E73]/20 text-[#123E73] text-xs font-bold uppercase tracking-wider self-start">
              <MapPin className="w-3.5 h-3.5 text-[#F5B400]" />
              <span>About Us</span>
            </div>

            {/* Section Heading */}
            <h2 className="text-3xl sm:text-4xl lg:text-4xl font-heading font-black text-[#071A33] tracking-tight">
              About Thekkamalai Transport
            </h2>

            {/* Narrative Paragraph */}
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
              With over <span className="font-bold text-[#071A33]">25 years of experience</span> in the transportation industry, Thekkamalai Transport is committed to providing dependable and safe transportation services for businesses, industries and customers. With a focus on reliability, responsible transportation and customer satisfaction, we help move goods efficiently across Tamil Nadu and to destinations beyond the state.
            </p>

            {/* 3 Highlight Items */}
            <div className="space-y-4 pt-2">
              {highlights.map((item, idx) => {
                const IconComponent = item.icon;
                return (
                  <div
                    key={idx}
                    className="p-4 sm:p-5 rounded-xl bg-white border border-slate-200/90 shadow-sm hover:shadow-md hover:border-[#F5B400] transition-all duration-300 flex items-start gap-4 group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-[#071A33] group-hover:bg-[#123E73] text-[#F5B400] flex items-center justify-center shrink-0 transition-colors shadow-sm">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="text-base sm:text-lg font-heading font-bold text-[#071A33] group-hover:text-[#123E73] transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-snug">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Leadership & Owners Badge */}
            <div className="p-4 rounded-xl bg-[#071A33] text-white border border-[#F5B400]/40 flex items-center justify-between gap-4 shadow-md">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#123E73] text-[#F5B400] flex items-center justify-center font-bold shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] text-slate-300 uppercase tracking-wider font-semibold block">
                    Proprietors & Management
                  </span>
                  <span className="text-sm sm:text-base font-heading font-black text-[#F5B400]">
                    {BRAND.ownersDisplay}
                  </span>
                </div>
              </div>
              <span className="hidden sm:inline-block px-3 py-1 rounded bg-[#123E73] text-slate-200 text-xs font-semibold">
                K. Thekkamalai Transport
              </span>
            </div>

            {/* Bottom Quick Value Confirmation */}
            <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm font-medium text-slate-700">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Commercial Goods Movement</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Intra-State & Highway Transit</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Dedicated Consignment Care</span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
