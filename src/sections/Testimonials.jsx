import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

export default function Testimonials() {
  return (
    <section className="py-16 md:py-24 bg-background relative overflow-hidden border-t border-border/30">
      <div className="container mx-auto px-6 md:px-12 text-center max-w-4xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="relative py-16"
        >
          <Quote size={48} className="absolute top-0 left-1/2 -translate-x-1/2 text-border/40 rotate-180" />
          
          <p className="text-2xl md:text-3xl font-serif text-foreground/80 leading-relaxed italic mt-8 mb-8">
            "Testimoni client akan ditampilkan di sini setelah proyek pertama kami selesai."
          </p>
          
          <div className="w-16 h-px bg-accent/50 mx-auto mb-6"></div>
          
          <h4 className="text-sm font-bold tracking-widest uppercase text-foreground/60">
            Klien Mendatang
          </h4>
        </motion.div>
      </div>
    </section>
  );
}
