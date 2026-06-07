import React from 'react';
import { motion } from 'framer-motion';

export default function StatCard({ stat, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
      className="glass-panel rounded-2xl p-6 text-center hover:border-accent/50 transition-colors"
    >
      <div className="text-3xl md:text-4xl font-bold font-serif text-accent mb-2">
        {stat.value}
      </div>
      <div className="text-xs md:text-sm text-foreground/70 uppercase tracking-widest font-medium">
        {stat.label}
      </div>
    </motion.div>
  );
}
