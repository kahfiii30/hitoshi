import React from 'react';
import SectionTitle from '../components/SectionTitle';
import ProjectCard from '../components/ProjectCard';
import { siteData } from '../data/siteData';

import { ArrowRight } from 'lucide-react';

export default function Projects() {
  const { projects } = siteData;

  return (
    <section id="projects" className="py-8 md:py-16 relative">
      <div className="container mx-auto px-6 md:px-12">
        <SectionTitle 
          title="Karya & Konsep" 
          subtitle="Kumpulan desain visual, konsep website, dan workflow digital yang dirancang dengan fokus pada estetika dan fungsi bisnis."
          centered
        />
        
        <div className="mt-10 pt-10 flex overflow-x-auto pb-10 -mx-6 px-6 md:mx-0 md:px-0 md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 snap-x snap-mandatory elegant-scrollbar">
          {projects.map((project, index) => (
            <div key={project.id} className="w-[85vw] sm:w-[350px] md:w-auto snap-center shrink-0">
              <ProjectCard project={project} index={index} />
            </div>
          ))}
        </div>

        {/* Mobile Swipe Indicator */}
        <div className="flex md:hidden items-center justify-center gap-3 text-foreground/40 mt-2 mb-4">
          <span className="text-xs uppercase tracking-[0.2em] font-medium">Geser</span>
          <ArrowRight size={16} className="animate-pulse" />
        </div>
      </div>
    </section>
  );
}
