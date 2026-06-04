import React from 'react';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { RevealOnScroll } from '../animations/RevealOnScroll';
import { STATS_DATA, INNOVATIONS } from '../data/constants';

export default function HomePage({ setCurrentPage }) {
  return (
    <>
      {/* --- 1. HERO SECTION (CINEMATIC & ROYAL) --- */}
      <section className="relative h-screen flex flex-col justify-center items-center overflow-hidden bg-[#050914]">
        
        {/* Layered Cinematic Tri-Services Background Collage */}
        <div className="absolute inset-0 z-0">
          
          {/* Base: Indian Flag Cinematic Fade */}
          <img 
            src="https://images.unsplash.com/photo-1532375810709-75b1da00537c?auto=format&fit=crop&q=80" 
            className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-luminosity saturate-[1.5] contrast-[1.2]" 
            alt="Flag Background"
          />

          {/* Tri-services blended overlays */}
          <div className="absolute inset-0 opacity-40 mix-blend-screen saturate-0 transition-all duration-1000">
             {/* Air Force (Top Right) */}
             <img 
               src="https://images.unsplash.com/photo-1544281679-e4a646c0d8df?auto=format&fit=crop&q=80" 
               className="absolute top-0 right-0 w-3/4 h-3/4 object-cover" 
               style={{ maskImage: 'linear-gradient(to bottom left, black, transparent 80%)', WebkitMaskImage: 'linear-gradient(to bottom left, black, transparent 80%)' }} 
               alt="Air Force"
             />
             
             {/* Navy Ship (Bottom Left) */}
             <img 
               src="https://images.unsplash.com/photo-1590076233261-24b91712a20b?auto=format&fit=crop&q=80" 
               className="absolute bottom-0 left-0 w-2/3 h-2/3 object-cover" 
               style={{ maskImage: 'radial-gradient(circle at bottom left, black, transparent 70%)', WebkitMaskImage: 'radial-gradient(circle at bottom left, black, transparent 70%)' }} 
               alt="Navy"
             />
             
             {/* Ground/Army (Bottom Right) */}
             <img 
               src="https://images.unsplash.com/photo-1605333454747-0e6d61d1985c?auto=format&fit=crop&q=80" 
               className="absolute bottom-0 right-0 w-2/3 h-2/3 object-cover" 
               style={{ maskImage: 'radial-gradient(circle at bottom right, black, transparent 80%)', WebkitMaskImage: 'radial-gradient(circle at bottom right, black, transparent 80%)' }} 
               alt="Army"
             />
          </div>

          {/* Heavy gradient for text legibility and deep royal look */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#050914] via-[#050914]/60 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-[#050914]/80 via-transparent to-transparent"></div>
        </div>

        {/* Rotating Ashok Chakra Watermark */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-15 pointer-events-none z-0">
          <img 
            src="https://upload.wikimedia.org/wikipedia/commons/1/17/Ashoka_Chakra.svg" 
            alt="Ashok Chakra" 
            className="w-[600px] h-[600px] md:w-[900px] md:h-[900px] animate-[spin_60s_linear_infinite] drop-shadow-[0_0_30px_rgba(255,255,255,0.6)]"
          />
        </div>
        
        <div className="relative z-10 text-center px-4 w-full flex flex-col items-center mt-16">
          <RevealOnScroll animation="fade-up">
            
            {/* Satyameva Jayate Emblem */}
            <div className="mb-6 flex justify-center">
              <img 
                src="https://upload.wikimedia.org/wikipedia/commons/5/55/Emblem_of_India.svg" 
                alt="Satyameva Jayate" 
                className="h-28 md:h-40 object-contain drop-shadow-[0_0_20px_rgba(212,175,55,0.5)] brightness-0 invert" 
              />
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-[80px] font-bold text-white leading-[1.05] tracking-tight mb-4 uppercase drop-shadow-[0_4px_10px_rgba(0,0,0,0.8)]">
              GOVERNMENT OF INDIA
            </h1>
            
            <p className="text-[#D4AF37] text-sm md:text-xl lg:text-2xl font-bold tracking-[0.25em] uppercase max-w-4xl mx-auto drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
              Defence Research and Development Organisation
            </p>

          </RevealOnScroll>
        </div>
      </section>

      {/* --- 2. NEW STATS SECTION --- */}
      <section className="py-20 px-6 md:px-16 bg-white border-b border-gray-100">
        <div className="max-w-[1400px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-10">
          {STATS_DATA.map((stat, i) => (
            <RevealOnScroll key={i} delay={i * 100} className="flex flex-col items-center md:items-start text-center md:text-left border-l-4 border-[#D2F34C] pl-6">
              <h4 className="text-4xl md:text-5xl font-bold tracking-tight text-[#111] mb-2">{stat.value}</h4>
              <p className="text-gray-500 font-medium uppercase text-sm tracking-wider">{stat.label}</p>
            </RevealOnScroll>
          ))}
        </div>
      </section>

      {/* --- 3. OVERLAPPING FEATURE --- */}
      <section className="py-32 px-6 md:px-16 bg-[#F4F4F5]">
        <div className="max-w-[1400px] mx-auto flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          <div className="w-full lg:w-1/2 relative h-[500px] md:h-[600px]">
            <RevealOnScroll className="absolute top-0 right-0 w-[75%] h-[85%] rounded-xl overflow-hidden shadow-xl bg-gray-200">
              <img src="https://images.unsplash.com/photo-1612450379051-78939a797457?auto=format&fit=crop&q=80" alt="Strategic Missile System" className="w-full h-full object-cover" />
            </RevealOnScroll>
            
            <RevealOnScroll delay={200} className="absolute bottom-0 left-0 w-[55%] h-[60%] rounded-xl overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,0.15)] border-[12px] border-[#F4F4F5] bg-white">
              <div className="w-full h-full flex items-center justify-center bg-gray-100">
                 <img src="https://images.unsplash.com/photo-1585827552668-d062bc02e6bb?auto=format&fit=crop&q=80" alt="Advanced Combat Vehicle" className="w-full h-full object-cover" />
              </div>
            </RevealOnScroll>
          </div>

          <div className="w-full lg:w-1/2 lg:pl-12">
            <RevealOnScroll>
              <h2 className="text-4xl md:text-5xl font-bold leading-[1.1] mb-6 text-[#111] tracking-tight">
                PRECISION MEETS <br/> PURE POWER
              </h2>
              <p className="text-gray-500 text-lg leading-relaxed font-light max-w-lg mb-8">
                We design defense systems that prioritize strategic superiority without sacrificing reliability. With an ergonomic design, premium engineering, and precision combat drivers, every detail is crafted to deliver a clear and decisive advantage.
              </p>
              <button onClick={() => setCurrentPage('innovations')} className="bg-[#D2F34C] text-black font-semibold px-8 py-3 rounded-full hover:bg-[#c2e43e] transition-colors text-sm shadow-sm">
                Explore Tech
              </button>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* --- 4. MULTI-DOMAIN GRID --- */}
      <section className="py-32 px-6 md:px-16 bg-white">
        <div className="max-w-[1400px] mx-auto">
          <RevealOnScroll className="mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight text-[#111] uppercase">DESIGNED AROUND MULTI-DOMAINS</h2>
            <p className="text-gray-500 font-light text-lg">Built for long hours of strategic operations across land, sea, and air.</p>
          </RevealOnScroll>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              "https://images.unsplash.com/photo-1605333454747-0e6d61d1985c?auto=format&fit=crop&q=80", // Cinematic Advanced Combat Vehicle
              "https://images.unsplash.com/photo-1583531352515-8884af319dc1?auto=format&fit=crop&q=80", // Cinematic Aviation
              "https://images.unsplash.com/photo-1541185933-ef5d8ed016c2?auto=format&fit=crop&q=80"  // Cinematic Strategic Missile Launch
            ].map((img, i) => (
              <RevealOnScroll key={i} delay={i * 150}>
                <div className="rounded-xl overflow-hidden h-[400px] bg-[#F4F4F5]">
                  <img src={img} alt={`Domain ${i}`} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* --- 5. ELITE TECH COLLECTION --- */}
      <section className="py-32 px-6 md:px-16 bg-[#F4F4F5]">
        <div className="max-w-[1400px] mx-auto">
          <RevealOnScroll className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-2 tracking-tight uppercase">ELITE TECH COLLECTION</h2>
              <p className="text-gray-500 font-light">Premium systems carefully crafted for exceptional performance.</p>
            </div>
            <button onClick={() => setCurrentPage('innovations')} className="hidden md:block bg-[#D2F34C] text-black font-semibold px-6 py-2.5 rounded-full hover:bg-[#c2e43e] transition-colors text-sm">
              View All
            </button>
          </RevealOnScroll>

          <div className="flex gap-6 overflow-x-auto pb-12 scrollbar-hide snap-x relative">
            {INNOVATIONS.map((item, i) => (
              <div key={i} className="min-w-[280px] md:min-w-[320px] snap-start">
                <div className="bg-[#F4F4F5] rounded-2xl p-6 h-[320px] flex items-center justify-center mb-6 relative group cursor-pointer hover:shadow-lg transition-all">
                  <img src={item.img} alt={item.title} className="max-h-[200px] w-auto object-contain rounded-xl" />
                  
                  {i === 2 && (
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-[#D2F34C] rounded-full flex items-center justify-center shadow-lg">
                      <ArrowRight className="w-5 h-5 text-black" />
                    </div>
                  )}
                </div>
                <div className="flex justify-between items-center px-1">
                  <h3 className="font-bold text-[#111]">{item.title}</h3>
                  <span className="font-bold text-[#111]">{item.status}</span>
                </div>
                <div className="flex gap-1 mt-2 px-1">
                  <div className="w-2 h-2 rounded-full bg-gray-800"></div>
                  <div className="w-2 h-2 rounded-full bg-gray-300"></div>
                  <div className="w-2 h-2 rounded-full bg-[#D2F34C]"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- 6. CRAFTED BY PEOPLE BENTO GRID --- */}
      <section className="py-32 px-6 md:px-16 bg-white border-t border-gray-100">
        <div className="max-w-[1400px] mx-auto flex flex-col lg:flex-row items-center gap-16">
          
          <div className="w-full lg:w-5/12">
            <RevealOnScroll>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 uppercase tracking-tight text-[#111]">
                CRAFTED BY PEOPLE <br/> WHO CARE
              </h2>
              <p className="text-gray-500 mb-8 font-light text-lg leading-relaxed max-w-md">
                Behind every detail is a team obsessed with precision, durability, and operational superiority. Every material and component is carefully tested to deliver lasting dominance.
              </p>
              <button onClick={() => setCurrentPage('about')} className="bg-[#D2F34C] text-black font-semibold px-8 py-3.5 rounded-full hover:bg-[#c2e43e] transition-colors text-sm shadow-sm">
                Learn Our Story
              </button>
            </RevealOnScroll>
          </div>
          
          <div className="w-full lg:w-7/12 flex justify-center lg:justify-end gap-4">
            <RevealOnScroll delay={100} className="flex flex-col gap-4 mt-20">
              <div className="w-32 h-40 md:w-40 md:h-48 rounded-xl overflow-hidden bg-[#F4F4F5] shadow-sm border border-gray-100">
                <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80" alt="Team" className="w-full h-full object-cover" />
              </div>
            </RevealOnScroll>
            
            <RevealOnScroll delay={200} className="flex flex-col gap-4">
              <div className="w-32 h-40 md:w-40 md:h-48 rounded-xl overflow-hidden bg-[#F4F4F5] shadow-sm border border-gray-100">
                <img src="https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&q=80" alt="Team" className="w-full h-full object-cover" />
              </div>
              <div className="w-32 h-40 md:w-40 md:h-48 rounded-xl overflow-hidden bg-[#F4F4F5] shadow-sm border border-gray-100">
                <img src="https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80" alt="Team" className="w-full h-full object-cover" />
              </div>
            </RevealOnScroll>
            
            <RevealOnScroll delay={300} className="flex flex-col gap-4 mt-10">
              <div className="w-40 h-48 md:w-48 md:h-64 rounded-xl overflow-hidden bg-[#F4F4F5] shadow-sm border border-gray-100">
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80" alt="Team" className="w-full h-full object-cover" />
              </div>
              <div className="w-40 h-32 md:w-48 md:h-40 rounded-xl overflow-hidden bg-[#F4F4F5] shadow-sm border border-gray-100">
                <img src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80" alt="Team" className="w-full h-full object-cover" />
              </div>
            </RevealOnScroll>
          </div>
          
        </div>
      </section>

      {/* --- 7. QUOTE/TESTIMONIAL --- */}
      <section className="py-32 px-6 md:px-16 bg-[#F4F4F5]">
        <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row items-center gap-16">
          <div className="w-full md:w-1/2">
            <RevealOnScroll>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-[#111] leading-tight mb-12">
                “The reliability lasts a really long time. I use it almost all day without <span className="text-gray-400">needing to worry. For this sector, the features are top-notch”</span>
              </h2>
              <div className="flex items-center gap-4">
                <button className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-white hover:border-gray-400 transition-colors">
                  <ArrowLeft className="w-4 h-4 text-gray-500" />
                </button>
                <button className="w-10 h-10 rounded-full bg-[#D2F34C] flex items-center justify-center hover:bg-[#c2e43e] transition-colors">
                  <ArrowRight className="w-4 h-4 text-black" />
                </button>
              </div>
            </RevealOnScroll>
          </div>
          
          <div className="w-full md:w-1/2 relative">
            <RevealOnScroll className="rounded-xl overflow-hidden h-[500px]">
              <img src="https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&q=80" alt="Commander" className="w-full h-full object-cover" />
              <div className="absolute bottom-0 left-0 w-full p-8 bg-gradient-to-t from-black/80 to-transparent text-white flex justify-between items-end">
                <div>
                  <h3 className="text-2xl font-bold">General Verma</h3>
                  <p className="text-white/70 text-sm">Strategic Command</p>
                </div>
                <div className="flex gap-1 text-[#D2F34C]">
                  ★★★★★
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* --- 8. LARGE CTA SECTION --- */}
      <section className="py-40 px-6 md:px-16 bg-[#111] text-white text-center">
        <div className="max-w-4xl mx-auto">
          <RevealOnScroll>
            <h2 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 uppercase leading-[1.05]">
              READY TO EXPERIENCE <br/> <span className="text-[#D2F34C]">TRUE RELIABILITY?</span>
            </h2>
            <p className="text-gray-400 font-light text-xl max-w-2xl mx-auto mb-12">
              Join the network of defense agencies and global partners relying on indigenous engineering for modern security.
            </p>
            <button onClick={() => setCurrentPage('divisions')} className="bg-[#D2F34C] text-black font-semibold px-10 py-4 rounded-full hover:bg-[#c2e43e] transition-colors text-lg shadow-lg">
              View All Divisions
            </button>
          </RevealOnScroll>
        </div>
      </section>
    </>
  );
}