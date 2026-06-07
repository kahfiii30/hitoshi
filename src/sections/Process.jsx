import React from 'react';
import { motion } from 'framer-motion';
import SectionTitle from '../components/SectionTitle';
import { siteData } from '../data/siteData';

export default function Process() {
  const { process } = siteData;

  return (
    <section id="process" className="py-16 md:py-32 relative">
      <div className="container mx-auto px-6 md:px-12 max-w-5xl">
        <SectionTitle 
          title="The Solution Maker" 
          subtitle="Saya tidak sekadar 'mendesain'. Saya membuat sistem khusus untuk menjadi pemecah masalah bagi klien."
          centered
        />
        
        <div className="mt-20">
          <div className="relative">
            {/* Connecting line */}
            <div className="hidden lg:block absolute top-1/2 left-0 w-full h-px bg-border -translate-y-1/2"></div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 relative z-10">
              {process.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex flex-col items-center text-center group"
                >
                  <div className="w-16 h-16 rounded-full glass-panel border border-border flex items-center justify-center text-2xl font-serif text-accent mb-6 group-hover:bg-accent group-hover:text-background group-hover:scale-110 transition-all duration-300 relative">
                    {index + 1}
                  </div>
                  <h3 className="text-lg md:text-xl font-bold mb-3 font-serif">{step.title}</h3>
                  <p className="text-foreground/70 text-sm leading-relaxed max-w-[220px]">
                    {step.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
