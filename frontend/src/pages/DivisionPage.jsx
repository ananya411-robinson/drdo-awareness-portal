import React from 'react';
import { ArrowRight } from 'lucide-react';
import { RevealOnScroll } from '../animations/RevealOnScroll';
import ScrollTextReveal from '../components/ScrollTextReveal';

export default function DivisionsPage() {
  return (
    <div className="bg-[#F4F4F5] min-h-screen">
      
      {/* Auto-play Intro Header */}
      <ScrollTextReveal />

      {/* Main Divisions Content - Follows normally, NO sticky/pinning gaps */}
      <section className="py-24 px-6 md:px-16 relative z-20 bg-white rounded-t-[40px] md:rounded-t-[60px] shadow-[0_-20px_40px_rgba(0,0,0,0.03)] border-t border-gray-100">
        <div className="max-w-[1400px] mx-auto">
          <RevealOnScroll className="mb-16">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight text-[#111] uppercase">OUR DIVISIONS</h1>
            <p className="text-gray-500 font-light text-xl max-w-2xl">Engineered for absolute superiority across every theater of operation. Built for land, sea, air, and space without compromise.</p>
          </RevealOnScroll>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {[
              { title: "Aeronautics", desc: "Dominating the skies with cutting-edge fighter aircraft, UAVs, and airborne early warning systems.", img: "https://images.unsplash.com/photo-1544281679-e4a646c0d8df?auto=format&fit=crop&q=80" },
              { title: "Naval Systems", desc: "Securing maritime boundaries through advanced torpedoes, sonar systems, and stealth capabilities.", img: "https://images.unsplash.com/photo-1590076233261-24b91712a20b?auto=format&fit=crop&q=80" },
              { title: "Combat Vehicles", desc: "Ground superiority powered by next-generation main battle tanks and autonomous armored vehicles.", img: "https://images.unsplash.com/photo-1585827552668-d062bc02e6bb?auto=format&fit=crop&q=80" },
              { title: "Strategic Missiles", desc: "The ultimate deterrence. Intercontinental ballistic systems delivering unparalleled precision and range.", img: "https://images.unsplash.com/photo-1612450379051-78939a797457?auto=format&fit=crop&q=80" }
            ].map((div, i) => (
              <RevealOnScroll key={i} delay={i * 100}>
                <div className="rounded-2xl overflow-hidden bg-[#F4F4F5] group">
                  <div className="h-[350px] overflow-hidden">
                    <img src={div.img} alt={div.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  </div>
                  <div className="p-10">
                    <h3 className="text-3xl font-bold text-[#111] mb-4 tracking-tight uppercase">{div.title}</h3>
                    <p className="text-gray-500 font-light text-lg leading-relaxed">{div.desc}</p>
                    <button className="mt-8 flex items-center gap-3 text-black font-semibold hover:text-gray-600 transition-colors">
                      Explore Division <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
