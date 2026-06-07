import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export default function ProjectCard({ project, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group flex flex-col glass-panel rounded-3xl overflow-hidden hover:-translate-y-2 transition-all duration-500 w-full h-full"
    >
      <div className="p-6 md:p-8 flex flex-col h-full">
        <div className="mb-6">
          <span className="inline-block px-3 py-1 rounded-full border border-accent/30 text-accent text-xs font-medium uppercase tracking-wider mb-3 md:mb-4">
            {project.category}
          </span>
          <h3 className="text-xl md:text-2xl font-bold font-serif mb-2 md:mb-3 group-hover:text-accent transition-colors">
            {project.title}
          </h3>
          <p className="text-foreground/70 text-sm md:text-base leading-relaxed mb-4 md:mb-6 flex-grow">
            {project.description}
          </p>
        </div>

        <div className="mt-auto">
          <div className="flex flex-wrap gap-2 mb-6">
            {project.tools.map((tool, i) => (
              <span key={i} className="text-xs font-medium text-foreground/60 bg-secondary px-2 py-1 rounded-md">
                {tool}
              </span>
            ))}
          </div>

          <div className="pt-6 border-t border-border flex items-center justify-between">
            <p className="text-xs text-foreground/50 max-w-[70%] italic">
              "{project.highlight}"
            </p>
            <a 
              href={project.link}
              className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-foreground hover:bg-accent hover:text-background transition-colors"
            >
              <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
