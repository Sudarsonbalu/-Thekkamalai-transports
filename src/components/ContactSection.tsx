import React, { useState } from 'react';
import { 
  Phone, 
  MessageSquare, 
  Mail, 
  MapPin, 
  Clock, 
  Send, 
  Check, 
  Copy, 
  PhoneCall, 
  ArrowRight,
  ShieldCheck,
  ExternalLink,
  Navigation,
  Building2
} from 'lucide-react';
import { CONTACT_DATA } from '../data/transportData';

export const ContactSection: React.FC = () => {
  const [activeMapTab, setActiveMapTab] = useState<'office' | 'stand'>('office');
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    origin: '',
    destination: '',
    consignmentType: '',
    message: '',
  });

  const [formSent, setFormSent] = useState(false);

  const handleCopy = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleQuickWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const textMessage = `Hello Thekkamalai Transport,
I would like to inquire about transportation services:
- Name: ${formData.name || 'Customer'}
- Phone: ${formData.phone || 'Not specified'}
- Pickup Location: ${formData.origin || 'Tamil Nadu'}
- Drop Location: ${formData.destination || 'Destination'}
- Goods/Consignment Type: ${formData.consignmentType || 'General Goods'}
- Additional Notes: ${formData.message || 'Please share availability and details.'}`;

    const waUrl = `https://wa.me/${CONTACT_DATA.whatsapp}?text=${encodeURIComponent(textMessage)}`;
    window.open(waUrl, '_blank');
    setFormSent(true);
  };

  const contactCards = [
    {
      id: 'phone',
      title: 'Direct Phone Support',
      value: CONTACT_DATA.phoneDisplay,
      subValue: CONTACT_DATA.secondaryPhoneDisplay,
      href: `tel:${CONTACT_DATA.phone}`,
      secondaryHref: `tel:${CONTACT_DATA.secondaryPhone}`,
      actionLabel: 'Call Primary',
      secondaryActionLabel: 'Call Alternate',
      icon: Phone,
      color: 'bg-[#123E73]',
    },
    {
      id: 'whatsapp',
      title: 'WhatsApp Desk',
      value: CONTACT_DATA.whatsappDisplay,
      subValue: CONTACT_DATA.email,
      href: `https://wa.me/${CONTACT_DATA.whatsapp}?text=Hello%20Thekkamalai%20Transport,%20I%20am%20looking%20for%20transportation%20services.`,
      secondaryHref: `mailto:${CONTACT_DATA.email}`,
      actionLabel: 'WhatsApp Us',
      secondaryActionLabel: 'Email Desk',
      icon: MessageSquare,
      color: 'bg-emerald-700',
    },
    {
      id: 'office',
      title: 'Head Office',
      value: 'Thekkamalai Illam',
      subValue: 'Tiruchirappalli, Tamil Nadu',
      landmark: 'Main Administration Office',
      href: CONTACT_DATA.officeMapUrl || '#contact',
      actionLabel: 'View Office on Maps',
      icon: Building2,
      color: 'bg-[#071A33]',
    },
    {
      id: 'stand',
      title: 'Vehicle Stand & Dispatch',
      value: 'Near GR Sign Gallery',
      subValue: 'Thillai Nagar, Trichy',
      landmark: '24/7 Fleet Dispatch Hub',
      href: CONTACT_DATA.standMapUrl || '#contact',
      actionLabel: 'View Stand on Maps',
      icon: MapPin,
      color: 'bg-[#123E73]',
    },
  ];

  return (
    <section id="contact" className="py-20 lg:py-28 bg-[#F5F7FA] relative overflow-hidden">
      {/* Subtle Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#123E73]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#F5B400]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#123E73]/10 border border-[#123E73]/20 text-[#123E73] text-xs font-bold uppercase tracking-wider mb-3">
            <PhoneCall className="w-3.5 h-3.5 text-[#F5B400]" />
            <span>Direct Reach</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-black text-[#071A33] tracking-tight">
            Let's Move Together
          </h2>
          
          <p className="mt-4 text-base sm:text-lg text-slate-600 font-normal">
            Looking for a reliable transportation partner? Get in touch with Thekkamalai Transport.
          </p>
        </div>

        {/* 4 Contact Channels Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
          {contactCards.map((card) => {
            const IconComponent = card.icon;
            const isCopied = copiedField === card.id;

            return (
              <div
                key={card.id}
                id={`contact-card-${card.id}`}
                className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-xl hover:border-[#F5B400] transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 rounded-xl ${card.color} text-[#F5B400] flex items-center justify-center shadow-md group-hover:scale-105 transition-transform`}>
                      <IconComponent className="w-6 h-6" />
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCopy(card.value, card.id)}
                      title="Copy to clipboard"
                      className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
                    >
                      {isCopied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>

                  <span className="text-xs font-mono font-bold uppercase text-slate-400 tracking-wider">
                    {card.title}
                  </span>
                  
                  <div className="mt-1 space-y-1">
                    <h3 className="text-base sm:text-lg font-heading font-bold text-[#071A33] break-words">
                      {card.value}
                    </h3>
                    {card.subValue && (
                      <h4 className="text-sm font-heading font-bold text-[#123E73] break-words">
                        {card.subValue}
                      </h4>
                    )}
                    {card.landmark && (
                      <span className="inline-block text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                        {card.landmark}
                      </span>
                    )}
                  </div>
                </div>

                <div className="pt-4 mt-5 border-t border-slate-100 flex flex-col gap-2">
                  <a
                    href={card.href}
                    target={card.href.startsWith('http') ? '_blank' : '_self'}
                    rel="noopener noreferrer"
                    className="w-full py-2.5 px-4 rounded-xl bg-[#071A33] group-hover:bg-[#123E73] text-[#F5B400] font-heading font-bold text-xs flex items-center justify-center gap-2 transition-colors shadow-sm"
                  >
                    <span>{card.actionLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>

                  {card.secondaryHref && card.secondaryActionLabel && (
                    <a
                      href={card.secondaryHref}
                      className="w-full py-2 px-3 rounded-lg bg-slate-100 hover:bg-[#F5B400] text-[#071A33] font-heading font-bold text-xs flex items-center justify-center gap-1.5 transition-colors border border-slate-200"
                    >
                      <Phone className="w-3 h-3 text-[#123E73]" />
                      <span>{card.secondaryActionLabel} ({card.subValue})</span>
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Two Columns: Quick Inquiry Form & Business Direct Assistance */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Quick Contact / Inquiry Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xl">
            <div className="mb-6">
              <h3 className="text-xl sm:text-2xl font-heading font-black text-[#071A33]">
                Quick Requirement Inquiry
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Fill in your goods movement details to instantly connect via WhatsApp or direct phone.
              </p>
            </div>

            <form onSubmit={handleQuickWhatsApp} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-heading font-bold text-slate-700 uppercase mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F5B400] transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-heading font-bold text-slate-700 uppercase mb-1">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98..."
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F5B400] transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-heading font-bold text-slate-700 uppercase mb-1">
                    Pickup Location
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Coimbatore, Salem, Chennai..."
                    value={formData.origin}
                    onChange={(e) => setFormData({ ...formData, origin: e.target.value })}
                    className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F5B400] transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-heading font-bold text-slate-700 uppercase mb-1">
                    Destination Location
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Madurai, Bengaluru, Kochi..."
                    value={formData.destination}
                    onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                    className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F5B400] transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-heading font-bold text-slate-700 uppercase mb-1">
                  Consignment / Cargo Description
                </label>
                <input
                  type="text"
                  placeholder="e.g. Industrial machinery parts, boxed retail goods, building materials..."
                  value={formData.consignmentType}
                  onChange={(e) => setFormData({ ...formData, consignmentType: e.target.value })}
                  className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F5B400] transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-heading font-bold text-slate-700 uppercase mb-1">
                  Specific Requirements or Message
                </label>
                <textarea
                  rows={3}
                  placeholder="Share required vehicle size, date, or handling requests..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F5B400] transition-all resize-none"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <button
                  type="submit"
                  id="submit-inquiry-whatsapp"
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-heading font-bold text-sm shadow-md transition-colors"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Send Requirement on WhatsApp</span>
                </button>

                <a
                  href={`tel:${CONTACT_DATA.phone}`}
                  id="direct-call-now-btn"
                  className="inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-[#071A33] hover:bg-[#123E73] text-[#F5B400] font-heading font-bold text-sm transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call Directly</span>
                </a>
              </div>

              {formSent && (
                <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>WhatsApp message prepared! Our dispatch desk will assist you promptly.</span>
                </div>
              )}
            </form>
          </div>

          {/* Right Column: Operational Commitment & Prompt Support */}
          <div className="lg:col-span-5 bg-[#071A33] rounded-3xl p-6 sm:p-8 text-white border-2 border-[#123E73] shadow-2xl flex flex-col justify-between">
            <div className="space-y-6">
              <div>
                <span className="text-xs font-mono text-[#F5B400] font-bold uppercase tracking-wider">
                  DEPENDABLE SUPPORT
                </span>
                <h3 className="text-2xl font-heading font-black text-white mt-1">
                  Ready to Support Your Transportation Needs
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
                  Whether you require an immediate one-time cargo movement across Tamil Nadu or continuous interstate supply chain transit, our team is available to assist you.
                </p>
              </div>

              <div className="space-y-3">
                <div className="p-4 rounded-xl bg-[#0c223f] border border-[#123E73] flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#123E73] text-[#F5B400] flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-heading font-bold text-white uppercase">
                      Operational Hours
                    </h4>
                    <p className="text-xs text-slate-300">
                      {CONTACT_DATA.workingHours}
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#0c223f] border border-[#123E73] flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#123E73] text-[#F5B400] flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-heading font-bold text-white uppercase">
                      Safe Transportation Assurance
                    </h4>
                    <p className="text-xs text-slate-300">
                      Responsible drivers and vehicle maintenance protocols
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct Quick Action */}
            <div className="pt-6 border-t border-[#123E73] mt-6">
              <a
                href={`tel:${CONTACT_DATA.phone}`}
                className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-[#F5B400] hover:bg-[#D99E00] text-[#071A33] font-heading font-bold text-sm shadow-lg transition-transform hover:scale-[1.02]"
              >
                <Phone className="w-4 h-4 text-[#071A33]" />
                <span>Call Us Now: {CONTACT_DATA.phoneDisplay}</span>
              </a>
            </div>
          </div>

        </div>

        {/* Live Locations Map Card (Head Office & Vehicle Stand) */}
        <div className="mt-12 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xl overflow-hidden">
          {/* Location Tab Switcher Header */}
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-6">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-xs font-heading font-bold text-[#123E73] bg-[#123E73]/10 px-3 py-1 rounded-full uppercase tracking-wider">
                <MapPin className="w-3.5 h-3.5 text-[#F5B400]" />
                <span>Locate Us on Google Maps</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-heading font-black text-[#071A33]">
                {activeMapTab === 'office'
                  ? 'Head Office: Thekkamalai Illam'
                  : 'Vehicle Stand: Near GR Sign Gallery'}
              </h3>
              <p className="text-xs sm:text-sm text-slate-500">
                {activeMapTab === 'office'
                  ? 'Thekkamalai Illam, Tiruchirappalli, Tamil Nadu • Main Administration & Management'
                  : 'Thillai Nagar, Tiruchirappalli, Tamil Nadu • 24/7 Fleet Dispatch Hub & Vehicle Stand'}
              </p>
            </div>

            {/* Location Tabs */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveMapTab('office')}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-heading font-bold transition-all ${
                  activeMapTab === 'office'
                    ? 'bg-[#071A33] text-[#F5B400] shadow-md scale-105'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <Building2 className="w-4 h-4" />
                <span>1. Head Office</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveMapTab('stand')}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-heading font-bold transition-all ${
                  activeMapTab === 'stand'
                    ? 'bg-[#071A33] text-[#F5B400] shadow-md scale-105'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <MapPin className="w-4 h-4" />
                <span>2. Vehicle Stand</span>
              </button>

              <a
                href={activeMapTab === 'office' ? CONTACT_DATA.officeMapUrl : CONTACT_DATA.standMapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#F5B400] hover:bg-[#D99E00] text-[#071A33] font-heading font-bold text-xs sm:text-sm transition-all shadow-md shrink-0"
              >
                <Navigation className="w-4 h-4 text-[#071A33]" />
                <span>Get Directions</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#071A33]" />
              </a>
            </div>
          </div>

          {/* Responsive Map Embed based on selected tab */}
          <div className="relative w-full h-72 sm:h-96 rounded-2xl overflow-hidden border border-slate-200 shadow-inner bg-slate-100">
            {activeMapTab === 'office' ? (
              <iframe
                key="office-map"
                title="Thekkamalai Transport Head Office - Thekkamalai Illam"
                src="https://maps.google.com/maps?q=10.8518832,78.6599636&hl=en&z=17&output=embed"
                className="w-full h-full border-0"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            ) : (
              <iframe
                key="stand-map"
                title="Thekkamalai Transport Vehicle Stand - GR Sign Gallery"
                src="https://maps.google.com/maps?q=10.8236604,78.6853256&hl=en&z=17&output=embed"
                className="w-full h-full border-0"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            )}
          </div>
        </div>

      </div>
    </section>
  );
};
