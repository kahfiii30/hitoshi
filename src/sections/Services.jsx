import React from 'react';
import SectionTitle from '../components/SectionTitle';
import ServiceCard from '../components/ServiceCard';
import { siteData } from '../data/siteData';

import { ArrowRight } from 'lucide-react';

export default function Services() {
  const { services } = siteData;

  return (
    <section id="services" className="py-8 md:py-16 relative">
      <div className="container mx-auto px-6 md:px-12">
        <SectionTitle 
          title="Layanan & Solusi Digital" 
          subtitle="Membantu Anda tampil lebih profesional dan efisien lewat desain, website, dan sistem digital."
          centered
        />
        
        <div className="mt-6 pt-4 flex overflow-x-auto pb-6 -mx-6 px-6 md:mx-0 md:px-0 md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 snap-x snap-mandatory elegant-scrollbar">
          {services.map((service, index) => (
            <div key={service.id} className={`w-[85vw] sm:w-[350px] md:w-auto snap-center shrink-0 ${index >= 3 && services.length === 5 ? "lg:col-span-1.5" : ""}`}>
               {/* Just standard grid layout, last row might not center perfectly without flex, but grid is clean. */}
              <ServiceCard service={service} index={index} />
            </div>
          ))}
        </div>

        {/* Mobile Swipe Indicator */}
        <div className="flex md:hidden items-center justify-center gap-3 text-foreground/40 mt-2 mb-4">
          <span className="text-xs uppercase tracking-[0.2em] font-medium">Geser</span>
          <ArrowRight size={16} className="animate-pulse" />
        </div>
      </div>
    </section>
  );
}
