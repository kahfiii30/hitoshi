import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import Button from './Button';
import { cn } from '../utils/cn';
import { siteData } from '../data/siteData';

export default function PricingCard({ plan, index }) {
  const { contact } = siteData;
  const message = encodeURIComponent(`Halo Admin Hitoshi Studio, saya tertarik untuk memesan ${plan.name} (${plan.price}). Boleh minta info lebih lanjut?`);
  const whatsappLink = `https://wa.me/${contact.whatsapp}?text=${message}`;
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className={cn(
        "relative flex flex-col p-6 md:p-10 rounded-[2.5rem] transition-all duration-500 w-full h-full",
        plan.isExclusive 
          ? "bg-gradient-to-b from-card to-background border border-accent shadow-2xl shadow-accent/10 md:-translate-y-4" 
          : "glass-panel hover:-translate-y-2",
        plan.isPopular && !plan.isExclusive && "border-white/20 shadow-xl"
      )}
    >
      {/* Popular / Exclusive Badge */}
      {(plan.isPopular || plan.isExclusive) && (
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <span className={cn(
            "text-xs font-bold px-4 py-2 rounded-full uppercase tracking-wider whitespace-nowrap shadow-lg",
            plan.isExclusive ? "bg-accent text-background" : "bg-white text-background"
          )}>
            {plan.isExclusive ? 'Eksklusif' : 'Paling Populer'}
          </span>
        </div>
      )}

      <div className="mb-8 text-center">
        <h3 className={cn(
          "text-xl md:text-2xl font-bold mb-4 font-serif",
          plan.isExclusive ? "gradient-text" : ""
        )}>{plan.name}</h3>
        
        <div className="flex items-baseline justify-center gap-1 mb-4">
          <span className="text-3xl md:text-5xl font-black tracking-tighter">
            {plan.price}
          </span>
        </div>

        <p className="text-foreground/70 text-sm min-h-[40px] px-2 md:px-4">
          {plan.description}
        </p>
      </div>

      <div className="w-full h-px bg-border/50 mb-8"></div>

      <ul className="flex-1 space-y-5 mb-10">
        {plan.features.map((feature, i) => (
          <li key={i} className="flex items-start gap-4">
            <div className={cn(
              "mt-0.5 rounded-full p-1 shrink-0",
              plan.isExclusive ? "bg-accent/20 text-accent" : "bg-white/10 text-foreground"
            )}>
              <Check size={14} strokeWidth={3} />
            </div>
            <span className="text-sm text-foreground/80 leading-relaxed">{feature}</span>
          </li>
        ))}
      </ul>

      <Button 
        variant={plan.isExclusive ? 'primary' : (plan.isPopular ? 'secondary' : 'outline')} 
        className="w-full py-4 text-sm tracking-wide"
        href={whatsappLink}
        target="_blank"
        rel="noreferrer"
      >
        {plan.buttonText}
      </Button>
    </motion.div>
  );
}
