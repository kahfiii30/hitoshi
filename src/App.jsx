import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Experience from './sections/Experience';
import Projects from './sections/Projects';
import Pricing from './sections/Pricing';
import ProblemToSystem from './sections/ProblemToSystem';
import Contact from './sections/Contact';
import Footer from './components/Footer';
import StarryBackground from './components/StarryBackground';
import { siteData } from './data/siteData';

function App() {
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', siteData.theme);
  }, []);

  return (
    <div className="min-h-screen text-foreground relative z-0">
      <StarryBackground />
      <Navbar />
      <main>
        <Hero />
        
        <About />
        <div className="grid grid-cols-1 xl:grid-cols-2 items-start w-full">
          <div className="w-full">
            <Skills />
          </div>
          <div className="w-full">
            <Experience />
          </div>
        </div>
        <Projects />
        <ProblemToSystem />
        <Pricing />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
