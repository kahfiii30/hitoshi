import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquareShare } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import Button from '../components/Button';
import { siteData } from '../data/siteData';

export default function ProblemToSystem() {
  const { process, systemTypes, contact } = siteData;

  const handleWhatsApp = () => {
    const text = "Halo, saya ingin menceritakan masalah bisnis/kebutuhan sistem saya...";
    window.open(`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <section id="problem-solver" className="py-8 md:py-16 relative border-y border-border/30">
      <div className="container mx-auto px-6 md:px-12 xl:px-24">
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-bold uppercase tracking-widest mb-6"
          >
            Digital Problem Solver
          </motion.div>
          <SectionTitle 
            title="Dari Masalah Menjadi Sistem Digital yang Rapi" 
            centered
          />
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-foreground/70 md:text-lg leading-relaxed font-light mt-6"
          >
            Setiap bisnis, creator, dan personal brand punya workflow yang berbeda. Karena itu, saya tidak membuat sistem dari template asal jadi. Saya mulai dari memahami problem, kendala, tujuan, dan cara kerja klien, lalu mengubahnya menjadi sistem digital yang lebih rapi, mudah dipakai, dan sesuai kebutuhan.
          </motion.p>
        </div>
        
        {/* The 4-Step Process */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 relative z-10">
          {process.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-panel p-6 md:p-8 rounded-[2rem] border border-border/40 hover:border-accent/40 transition-colors group flex flex-col relative overflow-hidden"
            >
              <div className="absolute -right-4 -top-4 text-9xl font-serif text-accent/5 group-hover:text-accent/10 transition-colors font-bold z-0">
                {index + 1}
              </div>
              <div className="relative z-10">
                <div className="text-accent font-serif text-xl italic mb-4">Step 0{index + 1}</div>
                <h3 className="text-lg md:text-xl font-bold mb-3 font-serif group-hover:text-accent transition-colors">{step.title}</h3>
                <p className="text-foreground/60 text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>



      </div>
    </section>
  );
}
