import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import Button from '../components/Button';
import StatCard from '../components/StatCard';
import { siteData } from '../data/siteData';

export default function Hero() {
  const { personal, contact } = siteData;

  const scrollTo = (id) => {
    const el = document.querySelector(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-24 pb-12 md:pb-20 overflow-hidden">
      {/* Premium glowing orbs background */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-accent/20 rounded-full blur-[100px] -z-10 mix-blend-screen animate-pulse-slow"></div>
      <div className="absolute bottom-1/4 -right-32 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[120px] -z-10 mix-blend-screen animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay pointer-events-none -z-10"></div>
      
      <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 items-center">
        
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-7 z-10"
        >
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full glass-panel text-sm font-medium mb-6 md:mb-10 border border-accent/20"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
            </span>
            <span className="tracking-wide text-foreground/90">{personal.badge}</span>
          </motion.div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-[1.2] md:leading-[1.15] mb-6 md:mb-8 font-serif">
            {personal.headline.split(' ').map((word, i) => {
              // Highlight specific keywords
              const highlights = ['hitoshi.', 'visual', 'digital', 'premium.'];
              const isHighlight = highlights.includes(word.toLowerCase());
              return (
                <span key={i} className={isHighlight ? "gradient-text italic" : ""}>
                  {word}{' '}
                </span>
              )
            })}
          </h1>
          
          <p className="text-base md:text-xl text-foreground/70 mb-8 md:mb-12 max-w-2xl leading-relaxed font-light">
            {personal.subheadline}
          </p>
          
          <div className="flex flex-wrap items-center gap-5">
            <Button size="lg" onClick={() => scrollTo('#projects')} className="px-8 font-semibold tracking-wide">
              Lihat Portfolio
            </Button>
            <Button variant="outline" size="lg" onClick={() => scrollTo('#contact')} className="px-8 font-semibold tracking-wide">
              Diskusi Project
            </Button>
          </div>
        </motion.div>
        
        {/* Right Visual & Stats */}
        <div className="lg:col-span-5 relative z-10 lg:pl-10 h-full flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative w-full max-w-md mx-auto aspect-[4/5] rounded-[2.5rem] overflow-hidden glass-panel border border-border/50 shadow-2xl p-2"
          >
            <div className="w-full h-full rounded-[2rem] bg-secondary/50 overflow-hidden relative border border-border/30">
              {personal.avatarUrl ? (
                <img 
                  src={personal.avatarUrl} 
                  alt={personal.name} 
                  className="w-full h-full object-cover mix-blend-luminosity hover:mix-blend-normal transition-all duration-700 opacity-90"
                />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-secondary to-background p-8 text-center">
                  <div className="w-32 h-32 md:w-40 md:h-40 rounded-full border-2 border-accent/30 flex items-center justify-center mb-6 shadow-[0_0_50px_rgba(212,175,55,0.15)] overflow-hidden">
                    {siteData.personal.logoUrl ? (
                      <img src={siteData.personal.logoUrl} alt="Logo" className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-5xl font-serif text-accent">
                        {personal.brand.charAt(0)}
                      </span>
                    )}
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-foreground mb-2">{personal.brand} Studio</h3>
                  <p className="text-foreground/50 text-sm font-light uppercase tracking-widest">{personal.role}</p>
                </div>
              )}
              
              {/* Subtle overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent"></div>
            </div>

            {/* Floating Stats - Left */}
            <div className="absolute -left-6 md:-left-12 top-1/4 -translate-y-1/2">
              <StatCard stat={personal.stats[0]} index={0} />
            </div>
            
            {/* Floating Stats - Right */}
            <div className="absolute -right-6 md:-right-12 bottom-1/4 translate-y-1/2">
              <StatCard stat={personal.stats[1]} index={1} />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 hidden md:flex cursor-pointer group"
        onClick={() => scrollTo('#about')}
      >
        <span className="text-xs uppercase tracking-[0.2em] text-foreground/50 font-semibold group-hover:text-accent transition-colors">Scroll</span>
        <motion.div 
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-8 h-12 rounded-full border-2 border-border/50 flex justify-center p-1 group-hover:border-accent/50 transition-colors"
        >
          <div className="w-1 h-3 bg-accent rounded-full"></div>
        </motion.div>
      </motion.div>
    </section>
  );
}
