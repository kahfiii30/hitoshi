import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import Button from './Button';
import { siteData } from '../data/siteData';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Pricing', href: '#pricing' },
  ];

  const scrollTo = (href) => {
    setIsMobileMenuOpen(false);
    if (href === '#home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const element = document.querySelector(href);
    if (element) {
      const top = element.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <header 
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-background/95 backdrop-blur-2xl border-b border-border/50 py-4 shadow-sm' 
          : 'bg-transparent py-6 md:py-8'
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
        <a 
          href="#" 
          onClick={(e) => { e.preventDefault(); scrollTo('#home'); }}
          className="relative z-50 flex items-center"
        >
          {siteData.personal.logoUrl ? (
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 md:w-10 md:h-10 rounded-full overflow-hidden border border-accent/30 shadow-[0_0_15px_rgba(212,175,55,0.1)]">
                <img src={siteData.personal.logoUrl} alt={siteData.personal.brand} className="w-full h-full object-cover" />
              </div>
              <span className="text-xl md:text-2xl font-bold font-serif tracking-tight gradient-text">
                {siteData.personal.brand} Studio
              </span>
            </div>
          ) : (
            <span className="text-2xl font-bold font-serif tracking-tight gradient-text">
              {siteData.personal.brand}
            </span>
          )}
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-10">
          <ul className="flex items-center gap-8">
            {navLinks.slice(1).map((link) => (
              <li key={link.name}>
                <a 
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); scrollTo(link.href); }}
                  className="text-sm font-medium text-foreground/70 hover:text-accent transition-colors tracking-wide"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
          <Button size="sm" onClick={() => scrollTo('#contact')}>Start Project</Button>
        </nav>

        {/* Mobile Menu Toggle */}
        <button 
          className="lg:hidden text-foreground hover:text-accent transition-colors relative z-50 p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle Menu"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden absolute top-full left-0 w-full bg-background/95 backdrop-blur-2xl border-b border-border/50 shadow-xl"
          >
            <ul className="flex flex-col px-6 py-8 space-y-6">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); scrollTo(link.href); }}
                    className="block text-xl font-medium text-foreground hover:text-accent transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
              <li className="pt-4 border-t border-border">
                <Button className="w-full py-4" onClick={() => scrollTo('#contact')}>
                  Start Project
                </Button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
