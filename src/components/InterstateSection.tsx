import React, { useState } from 'react';
import { Route, MapPin, ArrowRight, CheckCircle2, ShieldCheck, Truck, Sparkles, Navigation } from 'lucide-react';
import { INTERSTATE_ROUTES, CONTACT_DATA } from '../data/transportData';

export const InterstateSection: React.FC = () => {
  const [activeRouteId, setActiveRouteId] = useState<string>('kerala');
  const selectedRoute = INTERSTATE_ROUTES.find((r) => r.id === activeRouteId) || INTERSTATE_ROUTES[0];

  const corridorSteps = [
    { label: 'Tamil Nadu', sub: 'Origin Hub' },
    { label: 'Kerala', sub: 'Western Line' },
    { label: 'Karnataka', sub: 'Industrial Hub' },
    { label: 'Andhra Pradesh', sub: 'Eastern Line' },
    { label: 'Telangana', sub: 'Central Corridor' },
    { label: 'Other States', sub: 'Custom Routes' },
  ];

  return (
    <section id="interstate" className="py-20 lg:py-28 bg-[#071A33] relative overflow-hidden text-white">
      {/* Background Animated Highways */}
      <div className="absolute inset-0 opacity-15 pointer-events-none">
        <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 1440 600" fill="none">
          <path d="M0,100 C300,300 900,100 1440,400" stroke="#F5B400" strokeWidth="2" strokeDasharray="8 8" className="animate-road-move" />
          <path d="M0,500 C400,200 1000,500 1440,200" stroke="#123E73" strokeWidth="4" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#123E73] border border-[#F5B400]/40 text-[#F5B400] text-xs font-bold uppercase tracking-wider mb-3 shadow-md">
            <Route className="w-3.5 h-3.5" />
            <span>Serving Across Tamil Nadu • Interstate Transportation</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-black text-white tracking-tight">
            Interstate Transportation <span className="text-[#F5B400] block sm:inline">• Tamil Nadu & Beyond</span>
          </h2>
          
          <p className="mt-4 text-base sm:text-lg text-slate-300 font-normal leading-relaxed">
            From Tamil Nadu to destinations across other states in India, Thekkamalai Transport provides dependable, safe, and on-time transportation solutions tailored to your consignment needs.
          </p>
        </div>

        {/* Visual Corridor Linear Flow (Tamil Nadu → Kerala → Karnataka → Andhra Pradesh → Telangana → Other States) */}
        <div className="mb-14 bg-gradient-to-r from-[#0c223f] via-[#123E73] to-[#0c223f] rounded-2xl p-6 sm:p-8 border border-[#123E73] shadow-2xl">
          <div className="text-xs font-mono text-[#F5B400] font-bold uppercase tracking-widest text-center mb-6">
            CONNECTED HIGHWAY CORRIDORS
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {corridorSteps.map((step, idx) => {
              const isTN = idx === 0;
              return (
                <div key={idx} className="relative group">
                  <div className={`p-4 rounded-xl text-center border transition-all duration-300 ${
                    isTN 
                      ? 'bg-[#F5B400] text-[#071A33] border-[#F5B400] font-bold shadow-lg' 
                      : 'bg-[#071A33]/80 hover:bg-[#071A33] text-white border-[#123E73] hover:border-[#F5B400]/60'
                  }`}>
                    <span className="block text-xs font-mono opacity-70 mb-1">Step 0{idx + 1}</span>
                    <h4 className="text-sm font-heading font-bold">{step.label}</h4>
                    <p className={`text-[11px] mt-0.5 ${isTN ? 'text-[#071A33]/80 font-medium' : 'text-slate-400'}`}>
                      {step.sub}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Detailed Interstate State Selector & Route Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* State Route Selection Tabs */}
          <div className="lg:col-span-4 flex flex-col gap-3">
            <h3 className="text-lg font-heading font-bold text-white mb-2 flex items-center gap-2">
              <Navigation className="w-5 h-5 text-[#F5B400]" />
              <span>Select Destination Region</span>
            </h3>

            {INTERSTATE_ROUTES.map((route) => {
              const isActive = activeRouteId === route.id;
              return (
                <button
                  key={route.id}
                  type="button"
                  onClick={() => setActiveRouteId(route.id)}
                  className={`p-4 rounded-xl text-left border transition-all duration-200 flex items-center justify-between ${
                    isActive
                      ? 'bg-[#123E73] border-[#F5B400] text-white shadow-lg pl-6'
                      : 'bg-[#0c223f] border-[#123E73]/80 text-slate-300 hover:bg-[#123E73]/50 hover:text-white'
                  }`}
                >
                  <div>
                    <h4 className={`text-base font-heading font-bold ${isActive ? 'text-[#F5B400]' : 'text-white'}`}>
                      {route.state}
                    </h4>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {route.tagline}
                    </p>
                  </div>
                  <ArrowRight className={`w-4 h-4 shrink-0 transition-transform ${isActive ? 'text-[#F5B400] translate-x-1' : 'text-slate-500'}`} />
                </button>
              );
            })}
          </div>

          {/* Route Deep-Dive Panel */}
          <div className="lg:col-span-8 bg-[#0c223f] rounded-2xl p-6 sm:p-8 border border-[#123E73] shadow-2xl flex flex-col justify-between">
            
            <div className="space-y-6">
              {/* Active Route Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#123E73] pb-4">
                <div>
                  <span className="text-xs font-mono text-[#F5B400] font-semibold tracking-wider">
                    DESTINATION PROFILE
                  </span>
                  <h3 className="text-2xl font-heading font-black text-white">
                    Tamil Nadu ➔ {selectedRoute.state}
                  </h3>
                </div>
                <span className="self-start sm:self-auto px-3 py-1 rounded-full bg-[#F5B400]/20 text-[#F5B400] text-xs font-mono font-bold border border-[#F5B400]/30">
                  Custom & Scheduled Trips
                </span>
              </div>

              {/* Highway Corridor Details */}
              <div>
                <h4 className="text-xs font-heading font-bold uppercase text-slate-400 tracking-wider mb-2">
                  Primary Highway Corridors
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {selectedRoute.highwayCorridors.map((highway, idx) => (
                    <div key={idx} className="p-3 rounded-lg bg-[#071A33] border border-[#123E73] flex items-start gap-2.5 text-xs text-slate-200">
                      <Truck className="w-4 h-4 text-[#F5B400] shrink-0 mt-0.5" />
                      <span>{highway}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Major Connectivity Hubs */}
              <div>
                <h4 className="text-xs font-heading font-bold uppercase text-slate-400 tracking-wider mb-2">
                  Key Destination Hubs & Cities
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedRoute.keyCities.map((city, idx) => (
                    <span key={idx} className="px-3 py-1.5 rounded-lg bg-[#123E73] text-xs font-semibold text-white border border-slate-600/50 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#F5B400]" />
                      {city}
                    </span>
                  ))}
                </div>
              </div>

              {/* Route Summary */}
              <div className="p-4 rounded-xl bg-[#071A33]/80 border border-[#F5B400]/30">
                <div className="flex items-start gap-3">
                  <Sparkles className="w-5 h-5 text-[#F5B400] shrink-0 mt-0.5" />
                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                    {selectedRoute.highlight}
                  </p>
                </div>
              </div>
            </div>

            {/* Action CTA */}
            <div className="pt-6 mt-6 border-t border-[#123E73] flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Interstate transit compliance, permits & dedicated driver support</span>
              </div>

              <a
                href={`https://wa.me/${CONTACT_DATA.whatsapp}?text=Hello%20Thekkamalai%20Transport,%20I%20am%20inquiring%20about%20interstate%20goods%20transportation%20to%20${encodeURIComponent(selectedRoute.state)}.`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-[#F5B400] hover:bg-[#D99E00] text-[#071A33] font-heading font-bold text-xs sm:text-sm text-center shadow-md transition-colors"
              >
                Inquire for {selectedRoute.state} Route
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
