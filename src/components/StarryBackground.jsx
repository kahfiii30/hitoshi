import React, { useMemo } from 'react';

export default function StarryBackground() {
  // Generate static stars using a single div with massive box-shadow for ultra-high performance
  const generateStars = (count, size, opacity) => {
    let shadow = '';
    for (let i = 0; i < count; i++) {
      const x = Math.floor(Math.random() * 100);
      const y = Math.floor(Math.random() * 100);
      shadow += `${x}vw ${y}vh rgba(255, 255, 255, ${opacity})${i < count - 1 ? ', ' : ''}`;
    }
    return {
      width: `${size}px`,
      height: `${size}px`,
      background: 'transparent',
      boxShadow: shadow,
      borderRadius: '50%'
    };
  };

  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  const countMultiplier = isMobile ? 0.3 : 1;

  const starsSmall = useMemo(() => generateStars(Math.floor(300 * countMultiplier), 1, 0.4), [countMultiplier]);
  const starsMedium = useMemo(() => generateStars(Math.floor(100 * countMultiplier), 2, 0.6), [countMultiplier]);
  const starsLarge = useMemo(() => generateStars(Math.floor(40 * countMultiplier), 3, 0.8), [countMultiplier]);
  
  const twinklingCount = Math.floor(150 * countMultiplier);
  const meteorCount = Math.floor(15 * countMultiplier);

  // Generate meteors/asteroids
  const meteors = useMemo(() => {
    return Array.from({ length: meteorCount }).map((_, i) => ({
      id: i,
      top: Math.floor(Math.random() * 100) + 'vh',
      left: Math.floor(Math.random() * 100) + 'vw',
      animationDelay: Math.random() * 15 + 2 + 's',
      animationDuration: Math.random() * 1.5 + 1.5 + 's',
    }));
  }, [meteorCount]);

  return (
    <div className="fixed inset-0 z-[-50] bg-black overflow-hidden pointer-events-none">
      
      {/* Static Stars Layer */}
      <div className="absolute inset-0">
        <div style={starsSmall}></div>
        <div style={starsMedium}></div>
        <div style={starsLarge}></div>
      </div>

      {/* Twinkling Stars Layer */}
      <div className="absolute inset-0">
        {Array.from({ length: twinklingCount }).map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              top: Math.random() * 100 + 'vh',
              left: Math.random() * 100 + 'vw',
              width: Math.random() * 3 + 1 + 'px',
              height: Math.random() * 3 + 1 + 'px',
              animation: `twinkle ${Math.random() * 4 + 4}s infinite ease-in-out`,
              animationDelay: `${Math.random() * 3}s`
            }}
          ></div>
        ))}
      </div>

      {/* Falling Asteroids / Meteors Layer */}
      <div className="absolute inset-0 overflow-hidden">
        {meteors.map((meteor) => (
          <div
            key={meteor.id}
            className="absolute w-[100px] h-px opacity-0 before:absolute before:content-[''] before:w-full before:h-full before:bg-gradient-to-r before:from-transparent before:to-white"
            style={{
              top: meteor.top,
              left: meteor.left,
              animation: `meteor ${meteor.animationDuration} linear infinite`,
              animationDelay: meteor.animationDelay,
            }}
          >
            {/* The meteor head */}
            <div className="absolute top-1/2 right-0 w-[3px] h-[3px] -translate-y-1/2 bg-white rounded-full shadow-[0_0_10px_3px_rgba(255,255,255,0.8)]"></div>
          </div>
        ))}
      </div>

      {/* Deep Space Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#02040a]/50 to-[#000000]"></div>
    </div>
  );
}
