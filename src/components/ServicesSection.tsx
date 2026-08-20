import React, { useState } from 'react';
import { 
  PackageCheck, 
  Navigation, 
  Building2, 
  MapPinCheck, 
  ArrowRight, 
  Check, 
  X, 
  Truck, 
  ShieldCheck, 
  Phone,
  MessageSquare
} from 'lucide-react';
import { SERVICES_DATA, CONTACT_DATA } from '../data/transportData';
import { ServiceItem } from '../types';
import { FloatingParticles } from './DecorativeElements';

export const ServicesSection: React.FC = () => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'PackageCheck':
        return PackageCheck;
      case 'Navigation':
        return Navigation;
      case 'Building2':
        return Building2;
      case 'MapPinCheck':
      default:
        return MapPinCheck;
    }
  };

  return (
    <section id="services" className="py-20 lg:py-28 bg-white relative overflow-hidden">
    {/* Background Accent Grid & Floating Particles */}
    <div className="absolute inset-0 pointer-events-none">
      <div className="absolute inset-0 bg-[radial-gradient(#071A33_1px,transparent_1px)] [background-size:24px_24px] opacity-5" />
      <FloatingParticles count={16} size={3} color="#123E73" opacity={0.08} speed={8} />
    </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#123E73]/10 border border-[#123E73]/20 text-[#123E73] text-xs font-bold uppercase tracking-wider mb-3">
            <Truck className="w-3.5 h-3.5 text-[#F5B400]" />
            <span>What We Offer</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-black text-[#071A33] tracking-tight">
            Our Transportation Services
          </h2>
          
          <p className="mt-4 text-base sm:text-lg text-slate-600 font-normal">
            Reliable solutions for every transportation requirement.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {SERVICES_DATA.map((service, idx) => {
            const IconComponent = getServiceIcon(service.icon);
            return (
              <div
                key={service.id}
                id={`service-card-${service.id}`}
                className="relative bg-[#F5F7FA] rounded-2xl p-6 sm:p-7 border-2 border-transparent hover:border-[#F5B400] transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-[#071A33]/10 flex flex-col justify-between group overflow-hidden"
              >
                {/* Animated Gold Top Line on Hover */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-[#F5B400] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

                <div>
                  {/* Badge & Number */}
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-xs font-bold font-mono text-[#071A33] bg-[#F5B400]/20 border border-[#F5B400]/40 px-2.5 py-1 rounded-md">
                      {service.badge}
                    </span>
                    <span className="text-2xl font-black text-slate-300 group-hover:text-[#123E73]/40 transition-colors font-heading">
                      0{idx + 1}
                    </span>
                  </div>

                  {/* Icon */}
                  <div className="w-14 h-14 rounded-xl bg-[#071A33] text-[#F5B400] flex items-center justify-center mb-5 group-hover:scale-110 group-hover:bg-[#123E73] transition-all duration-300 shadow-md">
                    <IconComponent className="w-7 h-7" />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-heading font-bold text-[#071A33] mb-2 group-hover:text-[#123E73] transition-colors">
                    {service.title}
                  </h3>

                  {/* Short Description */}
                  <p className="text-sm font-medium text-slate-700 mb-4 leading-relaxed">
                    {service.shortDesc}
                  </p>

                  {/* Key Highlights Bullet points */}
                  <ul className="space-y-2 mb-6">
                    {service.highlights.slice(0, 2).map((h, hIdx) => (
                      <li key={hIdx} className="flex items-start gap-2 text-xs text-slate-600">
                        <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card Action */}
                <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setSelectedService(service)}
                    className="text-xs font-bold text-[#071A33] group-hover:text-[#123E73] flex items-center gap-1.5 transition-colors focus:outline-none"
                  >
                    <span>View Details</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </button>

                  <a
                    href={`https://wa.me/${CONTACT_DATA.whatsapp}?text=Hello%20Thekkamalai%20Transport,%20I%20am%20inquiring%20about%20${encodeURIComponent(service.title)}.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Inquire about ${service.title} on WhatsApp`}
                    className="p-1.5 rounded-md bg-white text-emerald-600 hover:bg-emerald-50 border border-slate-200 transition-colors"
                  >
                    <MessageSquare className="w-4 h-4" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Service Details Lightbox / Modal */}
      {selectedService && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#071A33]/80 backdrop-blur-sm animate-fadeIn"
          onClick={() => setSelectedService(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-5 sm:p-8 shadow-2xl border border-slate-200 relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#071A33] text-[#F5B400] flex items-center justify-center">
                  <Truck className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#123E73]">
                    {selectedService.badge}
                  </span>
                  <h3 className="text-xl font-heading font-black text-[#071A33]">
                    {selectedService.title}
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                aria-label="Close modal"
                className="p-2 rounded-lg bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-slate-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="py-5 space-y-4">
              <p className="text-sm text-slate-600 leading-relaxed">
                {selectedService.description}
              </p>

              <div>
                <h4 className="text-xs font-heading font-bold uppercase text-slate-900 tracking-wider mb-2">
                  Key Service Capabilities
                </h4>
                <div className="grid grid-cols-1 gap-2">
                  {selectedService.highlights.map((h, i) => (
                    <div key={i} className="flex items-center gap-2 p-2 rounded-lg bg-slate-50 text-xs text-slate-700">
                      <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-heading font-bold uppercase text-slate-900 tracking-wider mb-2">
                  Typical Commercial Vehicles
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedService.vehicleTypes.map((v, i) => (
                    <span key={i} className="text-xs px-2.5 py-1 rounded-full bg-[#123E73]/10 text-[#071A33] font-semibold">
                      {v}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row gap-3">
              <a
                href={`https://wa.me/${CONTACT_DATA.whatsapp}?text=Hello%20Thekkamalai%20Transport,%20I%20would%20like%20to%20inquire%20about%20${encodeURIComponent(selectedService.title)}.`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-heading font-bold text-sm shadow-md transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Inquire on WhatsApp</span>
              </a>

              <a
                href={`tel:${CONTACT_DATA.phone}`}
                className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#071A33] hover:bg-[#123E73] text-[#F5B400] font-heading font-bold text-sm transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>Call Us</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
