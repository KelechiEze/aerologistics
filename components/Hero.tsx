import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Plane, ChevronRight, Sparkles } from 'lucide-react';
import { DESTINATIONS } from '../constants';

interface HeroProps {
  onBookFlight: () => void;
  onExploreServices: () => void;
  onNavigateToAbout: () => void;
}

const HERO_IMAGES = [
  "https://images.unsplash.com/photo-1436491865332-7a61a109c0f3?auto=format&fit=crop&w=1920&q=90",
  "https://images.unsplash.com/photo-1569154941061-e231b4725ef1?auto=format&fit=crop&w=1920&q=90",
  "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1920&q=90",
  "https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?auto=format&fit=crop&w=1920&q=90"
];

// Desktop background image
const DESKTOP_HERO = "https://images.unsplash.com/photo-1436491865332-7a61a109c0f3?auto=format&fit=crop&w=1920&q=80";

// Mobile background image
const MOBILE_HERO = "https://images.unsplash.com/photo-1530521954074-e64f6810b32d?auto=format&fit=crop&w=800&q=80";

const Hero: React.FC<HeroProps> = ({ onBookFlight, onExploreServices, onNavigateToAbout }) => {
  const heroRef = useRef<HTMLElement>(null);
  const [currentImgIndex, setCurrentImgIndex] = useState(0);
  const tilesRef = useRef<HTMLDivElement>(null);
  const starfieldRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // SIMPLIFIED: Remove animations that hide content
    const tl = gsap.timeline();
    
    // Start all content as visible immediately
    gsap.set(['.hero-sub', '.hero-main', '.hero-cta', '.hero-card'], {
      opacity: 1, // CHANGED: Start visible
      y: 0,
      scale: 1
    });

    // Only add subtle animations
    tl.fromTo('.hero-sub', 
      { y: 10, opacity: 0.8 },
      { y: 0, opacity: 1, duration: 0.5, ease: 'power2.out' }
    )
    .fromTo('.hero-main', 
      { y: 20, opacity: 0.8 },
      { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' }, '-=0.3'
    )
    .fromTo('.hero-cta', 
      { scale: 0.95, opacity: 0.9 },
      { scale: 1, opacity: 1, duration: 0.4, ease: 'back.out(1.2)' }, '-=0.2'
    )
    .fromTo('.hero-card', 
      { x: 50, opacity: 0.9 },
      { x: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: 'power2.out' }, '-=0.2'
    );
  }, []);

  return (
    <section ref={heroRef} className="relative h-screen w-full overflow-hidden flex items-center bg-[#0D1B2A]">
      
      {/* Background for Desktop and Mobile */}
      <div className="absolute inset-0 z-0">
        {/* Desktop Background Image - Hidden on mobile */}
        <div 
          className="hidden md:block absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${DESKTOP_HERO})` }}
        />
        
        {/* Mobile Background Image - Visible only on mobile */}
        <div 
          className="md:hidden absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${MOBILE_HERO})` }}
        />
        
        {/* Solid overlay for readability - Different opacity for mobile vs desktop */}
        <div className="absolute inset-0 bg-[#0D1B2A]/70"></div>
        
        {/* Gradient overlay for better text contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0D1B2A]/95 via-[#0D1B2A]/80 to-transparent"></div>
        
        {/* Additional gradient overlay for mobile */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0D1B2A]/50 to-[#0D1B2A] md:hidden"></div>
      </div>

      {/* Adjusted container with more top padding for desktop */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center pt-16 md:pt-24 lg:pt-32">
        <div className="text-white">
          <div className="flex items-center gap-3 mb-6 hero-sub" style={{ opacity: 1 }}>
            <span className="w-12 h-[2px] bg-[#F4C430]"></span>
            <span className="text-[#F4C430] font-bold uppercase tracking-widest text-sm flex items-center gap-2">
              <Sparkles size={16} /> Excellence in Motion
            </span>
          </div>
          
          <h1 className="hero-main text-5xl md:text-8xl font-black mb-8 leading-[1.0] tracking-tighter uppercase" style={{ opacity: 1 }}>
            Travel <br />
            <span className="text-[#F4C430] relative inline-block">
              Beyond
              <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 100 10" preserveAspectRatio="none">
                <path d="M0 5 Q 50 10 100 5" stroke="#F4C430" strokeWidth="2" fill="none" />
              </svg>
            </span><br />
            Boundaries
          </h1>
          
          <p className="hero-sub text-lg md:text-xl text-gray-200 mb-10 max-w-lg font-light leading-relaxed" style={{ opacity: 1 }}>
            Your trusted partner for international flights, curated tours, global visas, and expert aviation logistics since 2006.
          </p>
          
          <div className="hero-cta flex flex-wrap gap-5" style={{ opacity: 1 }}>
            <button 
              onClick={onExploreServices}
              className="bg-[#F4C430] text-[#0D1B2A] px-10 py-5 rounded-sm font-black text-xs uppercase tracking-[0.3em] hover:bg-white transition-all flex items-center gap-4 group shadow-[0_20px_40px_-15px_rgba(244,196,48,0.4)]"
            >
              Explore Services <ChevronRight className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button 
              onClick={onBookFlight}
              className="border-2 border-white/20 backdrop-blur-md text-white px-10 py-5 rounded-sm font-black text-xs uppercase tracking-[0.3em] hover:bg-white hover:text-[#0D1B2A] transition-all"
            >
              Book a Flight
            </button>
          </div>
        </div>

        {/* Feature Display - Adjusted positioning */}
        <div className="hidden lg:block relative h-[500px]">
          <div className="hero-card absolute top-10 right-0 w-[80%] h-[400px] border-[10px] border-white/10 overflow-hidden shadow-2xl rounded-sm bg-[#0D1B2A] opacity-100">
             <img src="https://images.unsplash.com/photo-1569154941061-e231b4725ef1?auto=format&fit=crop&w=800&q=80" className="w-full h-full object-cover" alt="Aerologistics Aviation" />
          </div>
          
          <div 
            onClick={onNavigateToAbout}
            className="hero-card cursor-pointer absolute -bottom-4 left-0 bg-white/95 backdrop-blur-xl p-8 max-w-[340px] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.3)] border-l-8 border-l-[#F4C430] rounded-sm group hover:-translate-y-2 transition-all opacity-100"
          >
            <div className="hero-icon mb-4 w-12 h-12 bg-[#0D1B2A] flex items-center justify-center text-[#F4C430] rounded-full group-hover:rotate-12 transition-transform">
              <Plane size={24} />
            </div>
            <h3 className="text-xl font-black mb-2 text-[#0D1B2A] uppercase tracking-tighter">Global Reach</h3>
            <p className="text-sm text-gray-500 mb-4 font-medium leading-relaxed">
              Providing seamless logistics systems for aircrafts and travel enthusiasts since 2006.
            </p>
            <div className="flex items-center gap-2 text-[10px] font-black tracking-widest text-[#F4C430] uppercase">
              ABOUT US <ChevronRight size={14} className="group-hover:translate-x-2 transition-transform" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Destination Slider - Adjusted position */}
      <div className="absolute bottom-0 left-0 w-full py-8 bg-gradient-to-t from-[#0D1B2A] to-transparent z-10 hidden md:block overflow-hidden opacity-100">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex gap-10 overflow-x-auto no-scrollbar">
            {DESTINATIONS ? DESTINATIONS.map((dest) => (
              <div key={dest.id} className="flex-shrink-0 flex items-center gap-4 group cursor-pointer hero-card">
                <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-[#F4C430] transition-all group-hover:scale-110 group-hover:border-white bg-[#0D1B2A] shadow-xl">
                   <img src={dest.image} alt={dest.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <p className="text-white font-black text-xs uppercase tracking-tighter group-hover:text-[#F4C430] transition-colors">{dest.name}</p>
                  <p className="text-[#F4C430]/60 text-[10px] font-black tracking-widest">ACTIVE</p>
                </div>
              </div>
            )) : (
              <div className="text-white">Loading destinations...</div>
            )}
          </div>
          <div className="flex items-center gap-6 text-white/50 border-l border-white/10 pl-10">
            <div className="flex flex-col items-end">
              <span className="text-3xl font-black text-[#F4C430] leading-none">18+</span>
              <span className="text-[10px] uppercase font-black tracking-[0.2em] mt-1">Years</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;