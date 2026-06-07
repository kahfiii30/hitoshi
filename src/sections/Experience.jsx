import React from 'react';
import { motion } from 'framer-motion';
import SectionTitle from '../components/SectionTitle';
import { siteData } from '../data/siteData';

export default function Experience() {
  const { experience } = siteData;

  return (
    <section id="experience" className="py-8 md:py-16 relative">
      <div className="container mx-auto px-6 md:px-12 max-w-5xl">
        <SectionTitle 
          title="Perjalanan Karir" 
          centered 
          subtitle="Rekam jejak pengalaman dalam berinteraksi dengan pelanggan, mengelola operasional bisnis, dan menciptakan solusi desain yang relevan."
        />
        
        <div className="grid grid-cols-2 gap-3 md:gap-8 mt-10 md:mt-16">
          {experience.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass-panel p-4 sm:p-6 md:p-8 rounded-2xl md:rounded-[2rem] border border-border/40 hover:border-accent/40 transition-colors group flex flex-col"
            >
              <span className="inline-block text-[10px] md:text-sm font-bold text-accent tracking-widest uppercase mb-2 md:mb-3 bg-accent/10 px-2 md:px-3 py-1 rounded-full w-fit">
                {exp.period}
              </span>
              <h3 className="text-sm md:text-xl font-bold font-serif mb-1 md:mb-2 group-hover:text-accent transition-colors">{exp.role}</h3>
              <h4 className="text-foreground/50 font-medium mb-3 md:mb-4 tracking-wide text-[10px] md:text-sm uppercase">{exp.company}</h4>
              <p className="text-foreground/60 text-[10px] md:text-sm leading-relaxed font-light flex-grow">
                {exp.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
