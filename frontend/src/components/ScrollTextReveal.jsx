import React, { useState, useEffect } from 'react';
import { 
  Shield, Cpu, Radar, Crosshair, Target, Activity 
} from 'lucide-react';

export default function ScrollTextReveal() {
  const [activeIndex, setActiveIndex] = useState(0);

  const phrases = [
    { text: "A growing legacy of", type: "intro" },
    { text: "52 research labs", type: "stat" },
    { text: "30,000+ top scientists", type: "stat" },
    { text: "100% indigenous precision", type: "stat" }
  ];

  useEffect(() => {
    // Auto-plays the text change every 1000ms (1 sec)
    // Stops automatically at the last line. Replays only when visiting the page again.
    const interval = setInterval(() => {
      setActiveIndex((prev) => {
        if (prev >= phrases.length - 1) {
          clearInterval(interval);
          return prev;
        }
        return prev + 1;
      });
    }, 1000); 
    
    return () => clearInterval(interval);
  }, [phrases.length]);

  // Defense-themed floating particles
  const particles = [
    { Icon: Shield, top: '20%', left: '15%', size: 'w-20 h-20', iconSize: 'w-10 h-10' },
    { Icon: Cpu, top: '15%', left: '70%', size: 'w-16 h-16', iconSize: 'w-8 h-8' },
    { Icon: Radar, top: '65%', left: '10%', size: 'w-24 h-24', iconSize: 'w-12 h-12' },
    { Icon: Crosshair, top: '75%', left: '75%', size: 'w-20 h-20', iconSize: 'w-10 h-10' },
    { Icon: Target, top: '40%', left: '85%', size: 'w-14 h-14', iconSize: 'w-7 h-7' },
    { Icon: Activity, top: '30%', left: '10%', size: 'w-12 h-12', iconSize: 'w-6 h-6' },
  ];

  return (
    // Height set to 60vh so it acts as a normal header banner. 
    // The user can scroll past it to the content immediately.
    <div className="relative h-[60vh] bg-[#F4F4F5] overflow-hidden flex flex-col items-center justify-center pt-16">

        {/* Floating Particles with Continuous CSS Float */}
        {particles.map((p, i) => {
          return (
            <div
              key={i}
              className="absolute"
              style={{
                top: p.top,
                left: p.left,
              }}
            >
              <div 
                className={`bg-white rounded-3xl shadow-[0_12px_40px_rgb(0,0,0,0.08)] flex items-center justify-center border border-gray-100 animate-float ${p.size}`}
                style={{ animationDelay: `${i * 0.4}s` }}
              >
                <p.Icon className={`${p.iconSize} text-[#111]`} />
              </div>
            </div>
          );
        })}

        {/* REPLACEMENT ARCHITECTURE: Texts swap out automatically based on the 1-second interval */}
        <div className="z-10 relative flex items-center justify-center px-6 text-center w-full max-w-5xl h-32">
          {phrases.map((item, index) => {
            const isActive = index === activeIndex;
            const isPast = index < activeIndex;
            const isFuture = index > activeIndex;

            return (
              <div
                key={index}
                // Transition duration slowed down slightly to 700ms to match the 1 sec interval smoothly
                className={`absolute w-full transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] flex justify-center
                  ${isActive ? 'opacity-100 translate-y-0 scale-100' : ''}
                  ${isPast ? 'opacity-0 -translate-y-8 scale-95 pointer-events-none' : ''}
                  ${isFuture ? 'opacity-0 translate-y-8 scale-95 pointer-events-none' : ''}
                `}
              >
                <div 
                  className={`tracking-tight
                    ${item.type === 'intro' ? 'text-4xl md:text-5xl font-bold text-[#111]' : 'text-5xl md:text-7xl font-extrabold text-[#D2F34C] drop-shadow-md'} 
                  `}
                >
                  {item.text}
                </div>
              </div>
            );
          })}
        </div>
    </div>
  );
}
