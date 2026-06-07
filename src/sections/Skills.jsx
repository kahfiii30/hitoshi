import React from 'react';
import { motion } from 'framer-motion';
import { PenTool, Code, Workflow, Briefcase } from 'lucide-react';
import { siteData } from '../data/siteData';
import SectionTitle from '../components/SectionTitle';

const categoryIcons = {
  design: <PenTool className="w-6 h-6" strokeWidth={1.5} />,
  web: <Code className="w-6 h-6" strokeWidth={1.5} />,
  workflow: <Workflow className="w-6 h-6" strokeWidth={1.5} />,
  business: <Briefcase className="w-6 h-6" strokeWidth={1.5} />
};

export default function Skills() {
  const { skills } = siteData;
  const categories = Object.keys(skills);

  return (
    <section id="skills" className="py-8 md:py-16 relative overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[120px] -z-10 mix-blend-screen"></div>
      <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-accent/5 rounded-full blur-[100px] -z-10 mix-blend-screen"></div>

      <div className="container mx-auto px-6 md:px-12 max-w-5xl">
        <SectionTitle 
          title="Expertise & Skills" 
          centered 
          subtitle="Kombinasi antara keahlian desain visual, pengembangan web modern, dan pemahaman alur kerja bisnis digital." 
        />
        
        <div className="grid grid-cols-2 gap-3 md:gap-8 mt-10 md:mt-16">
          {categories.map((category, catIndex) => (
            <motion.div 
              key={category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: catIndex * 0.1 }}
              className="glass-panel p-4 sm:p-6 md:p-10 rounded-2xl md:rounded-[2rem] border border-border/40 hover:border-accent/40 transition-colors group relative overflow-hidden flex flex-col"
            >
              {/* Subtle hover gradient inside card */}
              <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="flex flex-col xl:flex-row xl:items-center gap-3 md:gap-5 mb-4 md:mb-8 relative z-10 border-b border-border/50 pb-4 md:pb-6">
                <div className="w-10 h-10 md:w-14 md:h-14 rounded-xl md:rounded-2xl bg-background border border-border/50 flex items-center justify-center text-accent group-hover:scale-110 transition-transform duration-500 shadow-md md:shadow-lg shrink-0">
                  {categoryIcons[category]}
                </div>
                <h3 className="text-sm md:text-xl font-bold font-serif text-foreground capitalize tracking-wide group-hover:text-accent transition-colors">
                  {category}
                </h3>
              </div>
              
              <div className="flex flex-wrap gap-1.5 md:gap-3 relative z-10">
                {skills[category].map((skill, index) => (
                  <span
                    key={index}
                    className="px-2.5 py-1.5 md:px-4 md:py-2 rounded-lg md:rounded-xl text-[10px] md:text-sm font-medium border border-border/50 bg-background/50 text-foreground/80 hover:bg-accent hover:text-background hover:border-accent transition-all duration-300 cursor-default shadow-sm hover:shadow-md md:hover:-translate-y-1 leading-tight"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
