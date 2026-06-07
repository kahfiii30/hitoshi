import React from 'react';
import { siteData } from '../data/siteData';
import { Mail } from 'lucide-react';
import { FaInstagram, FaLinkedinIn } from 'react-icons/fa';

export default function Footer() {
  const { personal, contact } = siteData;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background border-t border-border/30 pt-16 pb-8 relative overflow-hidden">
      {/* Decorative subtle background */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-[800px] h-[300px] bg-accent/5 rounded-[100%] blur-3xl -z-10 pointer-events-none"></div>

      <div className="container mx-auto px-6 md:px-12 max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center justify-between mb-16">
          <div className="text-center md:text-left">
            <a href="#" className="inline-flex items-center gap-3 mb-6">
              {personal.logoUrl ? (
                <>
                  <div className="w-10 h-10 rounded-full overflow-hidden border border-accent/30 shadow-[0_0_15px_rgba(212,175,55,0.1)]">
                    <img src={personal.logoUrl} alt={personal.brand} className="w-full h-full object-cover" />
                  </div>
                  <span className="text-2xl font-bold font-serif gradient-text">
                    {personal.brand} Studio
                  </span>
                </>
              ) : (
                <span className="text-2xl font-bold font-serif gradient-text">{personal.brand} Studio</span>
              )}
            </a>
            <p className="text-foreground/60 text-sm max-w-sm mx-auto md:mx-0 leading-relaxed">
              Membangun pengalaman digital yang berkesan, dari desain visual hingga sistem yang siap pakai.
            </p>
          </div>
          
          <div className="flex justify-center md:justify-end items-center gap-4">
            <a href={contact.instagram} target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full border border-border flex items-center justify-center text-foreground hover:bg-accent hover:text-background hover:border-accent transition-all duration-300">
              <FaInstagram size={20} />
            </a>
            <a href={contact.linkedin} target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full border border-border flex items-center justify-center text-foreground hover:bg-accent hover:text-background hover:border-accent transition-all duration-300">
              <FaLinkedinIn size={20} />
            </a>
            <a href={`mailto:${contact.email}`} className="w-12 h-12 rounded-full border border-border flex items-center justify-center text-foreground hover:bg-accent hover:text-background hover:border-accent transition-all duration-300">
              <Mail size={20} />
            </a>
          </div>
        </div>
        
        <div className="border-t border-border/30 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-foreground/40 font-medium">
          <p>&copy; {currentYear} {personal.name}. All rights reserved.</p>
          <p>Luxury Minimalism Template • Built with React & Tailwind</p>
        </div>
      </div>
    </footer>
  );
}
