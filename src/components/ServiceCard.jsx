import React from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

export default function ServiceCard({ service, index }) {
  const Icon = Icons[service.icon] || Icons.HelpCircle;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="glass-panel p-6 md:p-8 rounded-3xl group hover:border-accent/50 transition-all duration-500 hover:-translate-y-2 relative overflow-hidden w-full h-full flex flex-col"
    >
      {/* Decorative gradient blob */}
      <div className="absolute -right-10 -top-10 w-40 h-40 bg-accent/5 rounded-full blur-2xl group-hover:bg-accent/10 transition-colors duration-500"></div>
      
      <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-secondary flex items-center justify-center text-accent mb-6 md:mb-8 group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-500 relative z-10 border border-border/50">
        <Icon size={28} className="md:w-[32px] md:h-[32px] w-[24px] h-[24px]" strokeWidth={1.5} />
      </div>
      
      <h3 className="text-lg md:text-xl font-bold font-serif mb-2 md:mb-3 relative z-10 group-hover:text-accent transition-colors">
        {service.title}
      </h3>
      
      <p className="text-foreground/70 text-sm leading-relaxed mb-4 md:mb-6 relative z-10 flex-grow">
        {service.description}
      </p>

      <div className="pt-6 border-t border-border/50 relative z-10">
        <span className="block text-xs font-semibold text-accent uppercase tracking-wider mb-2">
          Cocok Untuk:
        </span>
        <p className="text-sm text-foreground/80 italic">
          {service.target}
        </p>
      </div>
    </motion.div>
  );
}
