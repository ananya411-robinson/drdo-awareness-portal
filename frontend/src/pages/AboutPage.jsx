import React from 'react';
import { RevealOnScroll } from '../animations/RevealOnScroll';
import { TIMELINE_DATA } from '../data/constants';

export default function AboutPage({ setCurrentPage }) {
  return (
    // ... PASTE YOUR ENTIRE <AboutPage /> COMPONENT CONTENT HERE ...
    <div className="pt-32 bg-white min-h-screen">
      {/* TIMELINE SECTION */}
      <section className="py-12 px-6 md:px-16">
        <div className="max-w-[1400px] mx-auto flex flex-col lg:flex-row gap-16 lg:gap-24">

          <div className="w-full lg:w-5/12 lg:sticky lg:top-32 h-fit">
            <RevealOnScroll>
              <h1 className="text-5xl md:text-6xl font-bold mb-6 text-[#111] tracking-tight leading-none uppercase">
                WHERE IT ALL BEGAN
              </h1>
              <p className="text-gray-500 text-xl mb-10 font-light max-w-md">
                We set out to solve one problem: making the nation truly self-reliant in defense technologies.
              </p>
              <div className="rounded-2xl overflow-hidden h-[450px]">
                <img src="https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&q=80" alt="Lab" className="w-full h-full object-cover" />
              </div>
            </RevealOnScroll>
          </div>

          <div className="w-full lg:w-7/12 mt-10 lg:mt-0">
            <div className="space-y-20">
              {TIMELINE_DATA.map((item, i) => (
                <RevealOnScroll key={i} delay={100}>
                  <div className="flex flex-col md:flex-row gap-6 md:gap-12">
                    <div className="md:w-32 flex-shrink-0">
                      <span className="text-2xl font-bold text-[#111]">{item.year}</span>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-[#111] mb-4 tracking-tight">{item.title}</h3>
                      <p className="text-gray-500 font-light text-lg leading-relaxed whitespace-pre-line">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </RevealOnScroll>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* CRAFTED BY PEOPLE BENTO GRID */}
      <section className="py-32 px-6 md:px-16 bg-[#F4F4F5] mt-20">
        <div className="max-w-[1400px] mx-auto flex flex-col lg:flex-row items-center gap-16">

          <div className="w-full lg:w-5/12">
            <RevealOnScroll>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 uppercase tracking-tight text-[#111]">
                CRAFTED BY PEOPLE <br /> WHO CARE
              </h2>
              <p className="text-gray-500 mb-8 font-light text-lg leading-relaxed max-w-md">
                Behind every detail is a team obsessed with precision, durability, and user experience. Every curve, material, and component is carefully tested to deliver lasting dominance and immersive capability.
              </p>
              <button onClick={() => setCurrentPage('innovations')} className="bg-[#D2F34C] text-black font-semibold px-8 py-3.5 rounded-full hover:bg-[#c2e43e] transition-colors text-sm shadow-sm">
                View Our Work
              </button>
            </RevealOnScroll>
          </div>

          <div className="w-full lg:w-7/12 flex justify-center lg:justify-end gap-4">
            <RevealOnScroll delay={100} className="flex flex-col gap-4 mt-20">
              <div className="w-32 h-40 md:w-40 md:h-48 rounded-xl overflow-hidden bg-white shadow-sm border border-gray-100">
                <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80" alt="Team" className="w-full h-full object-cover" />
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={200} className="flex flex-col gap-4">
              <div className="w-32 h-40 md:w-40 md:h-48 rounded-xl overflow-hidden bg-white shadow-sm border border-gray-100">
                <img src="https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&q=80" alt="Team" className="w-full h-full object-cover" />
              </div>
              <div className="w-32 h-40 md:w-40 md:h-48 rounded-xl overflow-hidden bg-white shadow-sm border border-gray-100">
                <img src="https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80" alt="Team" className="w-full h-full object-cover" />
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={300} className="flex flex-col gap-4 mt-10">
              <div className="w-40 h-48 md:w-48 md:h-64 rounded-xl overflow-hidden bg-white shadow-sm border border-gray-100">
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80" alt="Team" className="w-full h-full object-cover" />
              </div>
              <div className="w-40 h-32 md:w-48 md:h-40 rounded-xl overflow-hidden bg-white shadow-sm border border-gray-100">
                <img src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80" alt="Team" className="w-full h-full object-cover" />
              </div>
            </RevealOnScroll>
          </div>

        </div>
      </section>
    </div>
  );
}