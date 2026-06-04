import React, { useState, useEffect } from 'react';
import { Search, User, Menu } from 'lucide-react';

// Import Pages
import HomePage from './pages/HomePage';
import DivisionPage from './pages/DivisionPage';
import InnovationsPage from './pages/InnovationsPage';
import AboutPage from './pages/AboutPage';

// Import Components
import IntelAssistant from './components/IntelAssistant';

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const getPageFromPath = () => {

    switch(window.location.pathname) {

        case "/about":

            return "about";

        case "/divisions":

            return "divisions";

        case "/innovations":

            return "innovations";

        default:

            return "home";

    }

};

const [currentPage, setCurrentPage] =

    useState(getPageFromPath());

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll to top when changing pages
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  useEffect(() => {

    const handler = () => {

        setCurrentPage(
            getPageFromPath()
        );

    };

    window.addEventListener(
        "popstate",
        handler
    );

    return () => {

        window.removeEventListener(
            "popstate",
            handler
        );

    };

  }, []);

  const navClass = (page) => `hover:text-[#D2F34C] transition-colors cursor-pointer ${currentPage === page ? 'text-[#D2F34C] font-semibold' : ''}`;

  return (
    <div className="min-h-screen bg-white font-sans text-[#111] selection:bg-[#D2F34C] selection:text-black overflow-x-hidden">
      
      {/* Dynamic CSS for Animations */}
      <style>
        {`
          @keyframes floatParticle {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-15px); }
          }
          .animate-float {
            animation: floatParticle 4s ease-in-out infinite;
          }
        `}
      </style>

      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-500 ${isScrolled || currentPage !== 'home' ? 'bg-white/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'} px-6 md:px-16`}>
        <div className="max-w-[1400px] mx-auto flex justify-between items-center text-sm font-medium">
          
          {/* Left Links */}
            <div className={`hidden md:flex space-x-8 ${isScrolled || currentPage !== 'home' ? 'text-gray-600' : 'text-white/90 drop-shadow-md'}`}>
            <span onClick={() => {

              window.history.pushState({}, "", "/");

              setCurrentPage('home');

            }} className={navClass('home')}>Home</span>
            <span onClick={() => {

              window.history.pushState({}, "", "/divisions");

              setCurrentPage('divisions');

            }} className={navClass('divisions')}>Divisions</span>
            <span onClick={() => {

              window.history.pushState({}, "", "/innovations");

              setCurrentPage('innovations');

            }} className={navClass('innovations')}>Innovations</span>
            <span onClick={() => {

              window.history.pushState(
                {},
                "",
                "/about"
              );

              setCurrentPage("about");

            }} className={navClass('about')}>About Us</span>
            </div>

          {/* Logo */}
          <div className="absolute left-1/2 transform -translate-x-1/2 cursor-pointer" onClick={() => setCurrentPage('home')}>
             <img 
               src="drdo-seeklogo.png" 
               alt="DRDO Logo" 
               className={`transition-all duration-500 ${isScrolled || currentPage !== 'home' ? 'h-10' : 'h-14 drop-shadow-[0_0_15px_rgba(255,255,255,0.4)]'}`} 
             />
          </div>

          {/* Icons */}
          <div className={`flex items-center space-x-6 ${isScrolled || currentPage !== 'home' ? 'text-black' : 'text-white drop-shadow-md'}`}>
            <Search className="w-5 h-5 cursor-pointer hover:text-[#D2F34C] transition-colors" />
            <User className="w-5 h-5 cursor-pointer hover:text-[#D2F34C] transition-colors" />
            <div className="w-5 h-5 cursor-pointer flex items-center justify-center">
              <div className="w-4 h-4 border-2 border-current rounded-sm"></div>
            </div>
            <Menu className="w-6 h-6 cursor-pointer md:hidden" />
          </div>
        </div>
      </nav>

      <main>
        {currentPage === 'home' && <HomePage setCurrentPage={setCurrentPage} />}
        {currentPage === 'divisions' && <DivisionPage />}
        {currentPage === 'innovations' && <InnovationsPage />}
        {currentPage === 'about' && <AboutPage setCurrentPage={setCurrentPage} />}
      </main>

      {/* Floating AI Assistant */}
      <IntelAssistant />

      {/* --- FOOTER --- */}
      <footer className="bg-[#EAEAEA] pt-24 pb-8 px-6 md:px-16 text-[#111]">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-8 mb-24">
            
            {/* Left: Subscribe */}
            <div className="md:col-span-5">
              <div className="flex items-center gap-2 mb-8">
                <div className="w-6 h-6 bg-[#D2F34C] rotate-45 rounded-sm"></div>
                <span className="text-xl font-bold tracking-tight">DRDO</span>
              </div>
              
              <h3 className="text-2xl font-bold mb-8 max-w-sm">
                Subscribe to our newsletter to stay in touch with the latest.
              </h3>
              
              <div className="flex gap-2 max-w-md">
                <input 
                  type="email" 
                  placeholder="Your Email..." 
                  className="bg-white rounded-full px-6 py-3 flex-grow outline-none border-none text-sm shadow-sm" 
                />
                <button className="bg-[#D2F34C] text-black font-semibold px-8 py-3 rounded-full hover:bg-[#c2e43e] transition-colors text-sm shadow-sm">
                  Subscribe
                </button>
              </div>

              <div className="flex gap-4 mt-12 text-gray-400">
                <div className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:text-black hover:border-black cursor-pointer transition-all">f</div>
                <div className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:text-black hover:border-black cursor-pointer transition-all">t</div>
                <div className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:text-black hover:border-black cursor-pointer transition-all">in</div>
                <div className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:text-black hover:border-black cursor-pointer transition-all">ig</div>
              </div>
            </div>
            
            {/* Empty center spacing */}
            <div className="hidden md:block md:col-span-3"></div>

            {/* Right: Links */}
            <div className="md:col-span-2">
              <h4 className="font-bold mb-6 text-sm">Navigations</h4>
              <ul className="space-y-4 text-sm text-gray-500">
                <li><a href="#" className="hover:text-black transition-colors">Home</a></li>
                <li><a href="#" className="hover:text-black transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-black transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-black transition-colors">Contact</a></li>
              </ul>
            </div>

            <div className="md:col-span-2">
              <h4 className="font-bold mb-6 text-sm">Resources</h4>
              <ul className="space-y-4 text-sm text-gray-500">
                <li><a href="#" className="hover:text-black transition-colors">Help center</a></li>
                <li><a href="#" className="hover:text-black transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-black transition-colors">FAQ</a></li>
                <li><a href="#" className="hover:text-black transition-colors">Directorates</a></li>
              </ul>
            </div>
            
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-center text-xs text-gray-400 pt-8 border-t border-gray-300">
            <p>© {new Date().getFullYear()} DRDO. All rights reserved.</p>
            <div className="flex gap-2 mt-4 md:mt-0 opacity-50">
               {/* Mock Payment/Partner Icons */}
               <div className="w-8 h-5 bg-gray-300 rounded px-1 flex items-center justify-center">v</div>
               <div className="w-8 h-5 bg-gray-300 rounded px-1 flex items-center justify-center">m</div>
               <div className="w-8 h-5 bg-gray-300 rounded px-1 flex items-center justify-center">p</div>
            </div>
          </div>
        </div>
      </footer>
      
    </div>
  );
}