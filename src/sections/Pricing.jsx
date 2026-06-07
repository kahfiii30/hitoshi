import React from 'react';
import SectionTitle from '../components/SectionTitle';
import PricingCard from '../components/PricingCard';
import { siteData } from '../data/siteData';

export default function Pricing() {
  const { pricing } = siteData;

  return (
    <section id="pricing" className="py-8 md:py-16 relative">
      <div className="container mx-auto px-6 md:px-12">
        <SectionTitle 
          title="Investasi Digital" 
          subtitle="Pilih paket pembuatan portfolio dan website yang sesuai dengan kebutuhan dan target Anda."
          centered
        />
        
        <div className="mt-6 pt-8 flex overflow-x-auto pb-6 -mx-6 px-6 md:mx-0 md:px-0 md:grid md:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-8 xl:gap-12 items-center max-w-7xl mx-auto snap-x snap-mandatory elegant-scrollbar">
          {pricing.map((plan, index) => (
            <div key={plan.id} className="w-[85vw] sm:w-[350px] md:w-auto snap-center shrink-0">
              <PricingCard plan={plan} index={index} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
