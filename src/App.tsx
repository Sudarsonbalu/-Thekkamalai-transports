/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';


import { GallerySection } from './components/GallerySection';
import { ContactSection } from './components/ContactSection';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { FloatingActions } from './components/FloatingActions';
import { AnimatedStatsSection } from './components/AnimatedStatsSection';
import { SectionDivider } from './components/SectionDivider';

export default function App() {
  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#111827] flex flex-col selection:bg-[#F5B400] selection:text-[#071A33] overflow-x-hidden">
      {/* Sticky Top Header Navigation */}
      <Navbar />

      {/* Main Page Sections Flow */}
      <main className="flex-grow">
        {/* 1. Hero Section */}
        <Hero />

        {/* 2. About Section */}
        <AboutSection />

        {/* Decorative Section Divider */}
        <SectionDivider />

        {/* 3. Stats / Impact Numbers (New Decorative Section) */}
        <AnimatedStatsSection />

        {/* Decorative Section Divider */}
        <SectionDivider reverse={true} />

        {/* 4. Services Section */}
        <ServicesSection />

        {/* 5. Why Choose Us Section */}
        <WhyChooseUsSection />



        {/* 8. Real Photo Gallery (Our Journey in Pictures + Lightbox) */}
        <GallerySection />

        {/* 9. Contact Section (Let's Move Together) */}
        <ContactSection />

        {/* Decorative Section Divider */}
        <SectionDivider reverse={true} />

        {/* 10. Final CTA */}
        <FinalCTA />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating Quick Action Triggers */}
      <FloatingActions />
    </div>
  );
}

