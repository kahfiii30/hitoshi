import React from 'react';
import { motion } from 'framer-motion';

export default function SectionTitle({ title, subtitle, centered = false }) {
  return (
    <div className={`mb-10 md:mb-16 ${centered ? 'text-center' : ''}`}>
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7 }}
        className="text-3xl md:text-5xl font-bold mb-4 md:mb-6 font-serif"
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-foreground/70 max-w-2xl text-base md:text-lg font-light"
          style={{ margin: centered ? '0 auto' : '0' }}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
