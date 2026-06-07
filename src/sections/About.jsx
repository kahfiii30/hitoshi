import React from 'react';
import { motion } from 'framer-motion';
import SectionTitle from '../components/SectionTitle';
import { MessageSquareShare } from 'lucide-react';
import Button from '../components/Button';
import { siteData } from '../data/siteData';

export default function About() {
  const { personal, systemTypes, contact } = siteData;

  const handleWhatsApp = () => {
    const text = "Halo, saya ingin menceritakan masalah bisnis/kebutuhan sistem saya...";
    window.open(`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <section id="about" className="py-8 md:py-16 relative">
      {/* Decorative vertical line */}
      <div className="absolute left-1/2 top-0 bottom-0 w-px bg-border/30 -translate-x-1/2 hidden lg:block z-0"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 xl:gap-24 items-center">
          
          {/* Left Column: Tentang Saya */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="w-full text-center lg:text-left"
          >
            <SectionTitle title="Tentang Saya" className="lg:items-start" />
            <div className="space-y-6 text-foreground/80 leading-relaxed font-light md:text-lg">
              {personal.about.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-12 flex justify-center lg:justify-start items-center gap-8 md:gap-16 border-t border-border/50 pt-8">
              <div>
                <p className="text-4xl md:text-5xl font-serif text-accent mb-2">{personal.stats[2].value}</p>
                <p className="text-xs md:text-sm uppercase tracking-widest text-foreground/50 font-medium">Experience</p>
              </div>
              <div className="w-px h-16 bg-border/50"></div>
              <div>
                <p className="text-4xl md:text-5xl font-serif text-accent mb-2">{personal.stats[3].value}</p>
                <p className="text-xs md:text-sm uppercase tracking-widest text-foreground/50 font-medium">Location</p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Jenis Sistem */}
          <motion.div
             initial={{ opacity: 0, x: 30 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true, margin: "-100px" }}
             transition={{ duration: 0.8 }}
             className="glass-panel p-8 md:p-12 rounded-[2rem] border border-accent/20 relative overflow-hidden flex flex-col"
          >
             <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-50"></div>
             <div className="relative z-10">
                <h3 className="text-2xl md:text-3xl font-serif font-bold mb-4 leading-tight text-center lg:text-left">Jenis Sistem yang <span className="text-accent italic">Bisa Dibuat</span></h3>
                <p className="text-foreground/70 mb-8 font-light leading-relaxed text-sm text-center lg:text-left">
                  Dari pencatatan manual yang bikin pusing hingga kebutuhan branding profesional. Sistem ini dirancang khusus untuk memecahkan hambatan harian Anda.
                </p>
                <div className="flex flex-wrap justify-center lg:justify-start gap-2 md:gap-3 mb-8">
                  {systemTypes.map((type, index) => (
                    <span
                      key={index}
                      className="px-3 py-2 rounded-xl text-[11px] md:text-xs font-medium border border-border/50 bg-background text-foreground/80 hover:bg-accent hover:text-background hover:border-accent transition-all duration-300 shadow-sm"
                    >
                      {type}
                    </span>
                  ))}
                </div>
                <Button onClick={handleWhatsApp} className="w-full shadow-[0_0_20px_rgba(212,175,55,0.15)]">
                  <MessageSquareShare className="w-5 h-5 mr-2" />
                  Ceritakan Masalahmu
                </Button>
             </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
