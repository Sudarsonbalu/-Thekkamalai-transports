import React, { useState, useEffect } from 'react';
import { Phone, Menu, X, ArrowRight, ShieldCheck } from 'lucide-react';
import { Logo } from './Logo';
import { CONTACT_DATA } from '../data/transportData';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Determine active section for nav highlight
      const sections = ['home', 'about', 'services', 'why-us', 'gallery', 'contact'];
      const scrollPosition = window.scrollY + 120;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home', id: 'home' },
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Services', href: '#services', id: 'services' },
    { name: 'Why Choose Us', href: '#why-us', id: 'why-us' },
    { name: 'Vehicles', href: '#gallery', id: 'gallery' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  return (
    <>
      <header
        id="main-navbar"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#071A33]/95 backdrop-blur-md shadow-lg shadow-black/20 py-3 border-b border-[#123E73]/60'
            : 'bg-gradient-to-b from-[#071A33]/90 via-[#071A33]/60 to-transparent backdrop-blur-[2px] py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Left: Brand Logo */}
            <Logo variant="light" size={scrolled ? 'sm' : 'md'} />

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-1 xl:gap-2" aria-label="Main Navigation">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    id={`nav-link-${link.id}`}
                    className={`relative px-3.5 py-2 text-sm font-medium transition-colors duration-200 group ${
                      isActive ? 'text-[#F5B400] font-semibold' : 'text-slate-200 hover:text-white'
                    }`}
                  >
                    {link.name}
                    {/* Animated Gold Underline */}
                    <span
                      className={`absolute bottom-0 left-3.5 right-3.5 h-[2px] bg-[#F5B400] transition-all duration-300 origin-left ${
                        isActive ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-100'
                      }`}
                    />
                  </a>
                );
              })}
            </nav>

            {/* Right: Call Us Action Button */}
            <div className="hidden lg:flex items-center gap-3">
              <a
                href={`tel:${CONTACT_DATA.phone}`}
                id="navbar-call-btn"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#F5B400] hover:bg-[#D99E00] text-[#071A33] font-heading font-bold text-sm shadow-md shadow-[#F5B400]/20 hover:shadow-[#F5B400]/40 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0"
              >
                <Phone className="w-4 h-4 text-[#071A33]" />
                <span>Call Us</span>
              </a>
            </div>

            {/* Mobile Menu Toggle Button */}
            <div className="flex lg:hidden items-center gap-2">
              <a
                href={`tel:${CONTACT_DATA.phone}`}
                id="navbar-mobile-call-icon"
                aria-label="Call Thekkamalai Transport"
                className="p-2 rounded-lg bg-[#F5B400] text-[#071A33] font-bold"
              >
                <Phone className="w-4 h-4" />
              </a>

              <button
                type="button"
                id="mobile-menu-toggle-btn"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-expanded={mobileMenuOpen}
                aria-label="Toggle Navigation Menu"
                className="p-2 rounded-lg bg-[#123E73]/80 border border-[#F5B400]/30 text-white hover:text-[#F5B400] transition-colors"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer / Slide-Down */}
      <div
        id="mobile-navigation-drawer"
        className={`fixed inset-x-0 top-[60px] sm:top-[68px] z-40 bg-[#071A33] border-b border-[#123E73] shadow-2xl transition-all duration-300 lg:hidden ${
          mobileMenuOpen ? 'max-h-[calc(100vh-4rem)] opacity-100 py-6 overflow-y-auto' : 'max-h-0 opacity-0 py-0 overflow-hidden pointer-events-none'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 space-y-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#F5B400] tracking-wider uppercase mb-2">
            <ShieldCheck className="w-4 h-4" />
            <span>Safe • Reliable • On Time</span>
          </div>

          <nav className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                id={`mobile-nav-${link.id}`}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center justify-between px-4 py-3 rounded-lg text-base font-medium transition-all ${
                  activeSection === link.id
                    ? 'bg-[#123E73] text-[#F5B400] font-semibold pl-6'
                    : 'text-slate-200 hover:bg-[#123E73]/50 hover:text-white'
                }`}
              >
                <span>{link.name}</span>
                <ArrowRight className={`w-4 h-4 ${activeSection === link.id ? 'text-[#F5B400]' : 'text-slate-500'}`} />
              </a>
            ))}
          </nav>

          <div className="pt-4 border-t border-[#123E73]/80 flex flex-col gap-2">
            <a
              href={`tel:${CONTACT_DATA.phone}`}
              id="mobile-drawer-call-btn"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-[#F5B400] text-[#071A33] font-heading font-bold text-center shadow-lg"
            >
              <Phone className="w-4 h-4" />
              <span>Call Us: {CONTACT_DATA.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </>
  );
};
