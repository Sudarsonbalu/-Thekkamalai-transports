import React, { useState } from 'react';
import { MapPin, Search, Navigation, CheckCircle2, Shield, Radio, ArrowUpRight } from 'lucide-react';
import { TAMIL_NADU_DISTRICTS, CONTACT_DATA } from '../data/transportData';
import { DistrictInfo } from '../types';

export const ServiceAreasSection: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeZone, setActiveZone] = useState<string>('All');
  const [selectedDistrict, setSelectedDistrict] = useState<DistrictInfo | null>(TAMIL_NADU_DISTRICTS[0]);

  const zones = ['All', 'North', 'South', 'West', 'Central', 'East'];

  const filteredDistricts = TAMIL_NADU_DISTRICTS.filter((district) => {
    const matchesSearch = district.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesZone = activeZone === 'All' || district.zone === activeZone;
    return matchesSearch && matchesZone;
  });

  // Major Logistics Hubs for the visual map
  const majorHubs = TAMIL_NADU_DISTRICTS.filter((d) => d.isMajorHub && d.coordinates);

  return (
    <section id="service-areas" className="py-20 lg:py-28 bg-[#F5F7FA] relative overflow-hidden">
      {/* Background Soft Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#123E73_1px,transparent_1px)] [background-size:28px_28px] opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#123E73]/10 border border-[#123E73]/20 text-[#123E73] text-xs font-bold uppercase tracking-wider mb-3">
            <Navigation className="w-3.5 h-3.5 text-[#F5B400]" />
            <span>State-Wide Network</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-black text-[#071A33] tracking-tight">
            Serving Across Tamil Nadu
          </h2>
          
          <p className="mt-3 text-lg sm:text-xl font-heading font-bold text-[#123E73]">
            Transportation Services Across All Districts of Tamil Nadu
          </p>
          
          <p className="mt-2 text-sm sm:text-base text-slate-600 font-normal">
            From urban commercial hubs to remote industrial corridors, our dependable transport network covers every district.
          </p>
        </div>

        {/* Map & District Explorer Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Stylized Interactive Tamil Nadu Map */}
          <div className="lg:col-span-5 bg-[#071A33] rounded-3xl p-6 sm:p-8 text-white border-2 border-[#123E73] shadow-2xl relative overflow-hidden flex flex-col justify-between min-h-[500px]">
            {/* Background Map Grid & Radial Glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#123E73]/40 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#F5B400]/15 rounded-full blur-3xl pointer-events-none" />

            {/* Header of Map Card */}
            <div className="relative z-10 flex items-center justify-between border-b border-[#123E73] pb-4 mb-4">
              <div>
                <span className="text-xs font-mono text-[#F5B400] font-bold">STATE CONNECTIVITY MAP</span>
                <h3 className="text-lg font-heading font-bold text-white">Tamil Nadu Road Grid</h3>
              </div>
              <div className="flex items-center gap-1.5 bg-[#123E73]/60 px-3 py-1 rounded-full border border-[#F5B400]/30 text-xs text-[#F5B400]">
                <Radio className="w-3.5 h-3.5 animate-pulse" />
                <span>All 34+ Districts</span>
              </div>
            </div>

            {/* Stylized Vector SVG Map Area */}
            <div className="relative w-full h-[360px] sm:h-[400px] flex items-center justify-center my-auto">
              <svg viewBox="0 0 100 100" className="w-full h-full max-h-[380px]" preserveAspectRatio="xMidYMid meet">
                {/* Stylized Tamil Nadu Boundary Shape */}
                <path
                  d="M78,12 L84,18 L80,26 L74,38 L72,50 L75,60 L65,78 L50,88 L34,96 L28,88 L30,78 L20,50 L16,42 L38,18 L48,16 L65,18 Z"
                  fill="#0c2547"
                  stroke="#123E73"
                  strokeWidth="1.5"
                />

                {/* Major Inter-District Highway Lines */}
                {/* Chennai -> Salem -> Coimbatore */}
                <path d="M80,15 Q60,25 42,38 T22,52" stroke="#F5B400" strokeWidth="0.8" strokeDasharray="2 2" className="animate-road-move" opacity="0.8" />
                {/* Chennai -> Trichy -> Madurai -> Kanyakumari */}
                <path d="M80,15 Q65,35 52,54 T44,72 T32,96" stroke="#F5B400" strokeWidth="0.8" strokeDasharray="2 2" className="animate-road-move" opacity="0.8" />
                {/* Coimbatore -> Madurai -> Tuticorin */}
                <path d="M22,52 Q35,62 44,72 T47,86" stroke="#38bdf8" strokeWidth="0.6" strokeDasharray="1.5 1.5" opacity="0.7" />
                {/* Salem -> Trichy -> Thanjavur */}
                <path d="M42,38 L52,54 L62,57" stroke="#38bdf8" strokeWidth="0.6" strokeDasharray="1.5 1.5" opacity="0.7" />
                {/* Hosur -> Salem */}
                <path d="M42,19 L42,38" stroke="#F5B400" strokeWidth="0.8" strokeDasharray="2 2" opacity="0.8" />

                {/* Major Interactive District Location Pins */}
                {majorHubs.map((hub) => {
                  const isSelected = selectedDistrict?.name === hub.name;
                  const x = hub.coordinates?.x || 50;
                  const y = hub.coordinates?.y || 50;
                  return (
                    <g
                      key={hub.name}
                      onClick={() => setSelectedDistrict(hub)}
                      className="cursor-pointer transition-all duration-300 group"
                    >
                      {/* Pulse Ring for selected or major pins */}
                      <circle
                        cx={x}
                        cy={y}
                        r={isSelected ? 4.5 : 2.8}
                        fill={isSelected ? '#F5B400' : '#123E73'}
                        opacity={isSelected ? 0.9 : 0.6}
                        className={isSelected ? 'animate-ping' : ''}
                      />
                      {/* Inner Pin Dot */}
                      <circle
                        cx={x}
                        cy={y}
                        r={isSelected ? 3.5 : 2}
                        fill={isSelected ? '#F5B400' : '#FFFFFF'}
                        stroke="#071A33"
                        strokeWidth="0.8"
                      />
                      {/* Text Label on Map */}
                      <text
                        x={x + (x > 60 ? -3 : 3)}
                        y={y - 2.5}
                        textAnchor={x > 60 ? 'end' : 'start'}
                        fill={isSelected ? '#F5B400' : '#cbd5e1'}
                        fontSize="3.2"
                        fontWeight={isSelected ? 'bold' : 'normal'}
                        fontFamily="Rajdhani, sans-serif"
                      >
                        {hub.name}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Selected District Info Bar */}
            {selectedDistrict && (
              <div className="relative z-10 bg-[#123E73]/80 rounded-xl p-4 border border-[#F5B400]/40 flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-1.5 text-xs text-[#F5B400] font-semibold">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{selectedDistrict.zone} Zone • Full Coverage</span>
                  </div>
                  <h4 className="text-base font-heading font-bold text-white">
                    {selectedDistrict.name} District
                  </h4>
                </div>
                <a
                  href={`tel:${CONTACT_DATA.phone}`}
                  className="px-3 py-1.5 rounded-lg bg-[#F5B400] hover:bg-[#D99E00] text-[#071A33] text-xs font-heading font-bold flex items-center gap-1 transition-colors"
                >
                  <span>Book Transit</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            )}
          </div>

          {/* Right Column: Search, Filter & District Location Chips */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xl flex flex-col justify-between">
            
            <div>
              {/* Search & Filter Bar */}
              <div className="space-y-4 mb-6">
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                  <h3 className="text-xl font-heading font-bold text-[#071A33]">
                    All Covered Districts ({TAMIL_NADU_DISTRICTS.length})
                  </h3>
                  
                  {/* Search Input */}
                  <div className="relative">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="Search district (e.g. Salem, Madurai)..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full sm:w-64 pl-9 pr-4 py-2 text-xs sm:text-sm rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F5B400] focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                {/* Zone Filter Tabs */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {zones.map((zone) => (
                    <button
                      key={zone}
                      type="button"
                      onClick={() => setActiveZone(zone)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-heading font-semibold transition-all duration-200 ${
                        activeZone === zone
                          ? 'bg-[#071A33] text-[#F5B400] shadow-sm'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                      }`}
                    >
                      {zone} {zone !== 'All' ? 'Zone' : ''}
                    </button>
                  ))}
                </div>
              </div>

              {/* Location Chips Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5 max-h-[380px] overflow-y-auto pr-1">
                {filteredDistricts.map((district) => {
                  const isSelected = selectedDistrict?.name === district.name;
                  return (
                    <button
                      key={district.name}
                      type="button"
                      onClick={() => setSelectedDistrict(district)}
                      className={`p-2.5 rounded-xl text-left border transition-all duration-200 flex flex-col justify-between gap-1 group ${
                        isSelected
                          ? 'bg-[#071A33] text-white border-[#F5B400] shadow-md scale-[1.02]'
                          : 'bg-slate-50 hover:bg-slate-100 text-slate-800 border-slate-200/80 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between w-full">
                        <span className={`text-xs font-heading font-bold truncate ${isSelected ? 'text-[#F5B400]' : 'text-[#071A33]'}`}>
                          {district.name}
                        </span>
                        {district.isMajorHub && (
                          <span className={`text-[9px] px-1.5 py-0.5 rounded font-mono font-bold ${isSelected ? 'bg-[#F5B400] text-[#071A33]' : 'bg-[#123E73]/10 text-[#123E73]'}`}>
                            Hub
                          </span>
                        )}
                      </div>
                      <span className={`text-[10px] ${isSelected ? 'text-slate-300' : 'text-slate-500'}`}>
                        {district.zone} Region
                      </span>
                    </button>
                  );
                })}
              </div>

              {filteredDistricts.length === 0 && (
                <div className="py-12 text-center text-slate-500">
                  <p className="text-sm">No districts matching "{searchQuery}".</p>
                  <button
                    type="button"
                    onClick={() => { setSearchQuery(''); setActiveZone('All'); }}
                    className="mt-2 text-xs text-[#123E73] font-bold underline"
                  >
                    Reset filter
                  </button>
                </div>
              )}
            </div>

            {/* Bottom Guarantee Strip */}
            <div className="pt-6 mt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-600">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Daily & scheduled routes linking all urban and rural industrial sectors</span>
              </div>
              <a
                href="#contact"
                className="font-heading font-bold text-[#071A33] hover:text-[#123E73] flex items-center gap-1 shrink-0"
              >
                <span>Check Your Route</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#F5B400]" />
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
