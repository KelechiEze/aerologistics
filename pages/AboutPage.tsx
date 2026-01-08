
import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowLeft, History, MapPin, Award, Building, Plus, Minus, Zap } from 'lucide-react';
import { ORG_REVEALS } from '../constants';

interface AboutPageProps {
  onBack: () => void;
}

const DoubleRowCarousel: React.FC = () => {
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);

  const images1 = [
    "https://images.unsplash.com/photo-1559136555-9303baea8ebd?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1542296332-2e4473faf563?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1530521954074-e64f6810b32d?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1570710891163-6d3b5c47248b?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=600&q=80",
  ];

  // Using Hero section reliable images for Gallery 2 as requested
  const images2 = [
    "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1569154941061-e231b4725ef1?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1559136555-9303baea8ebd?auto=format&fit=crop&w=600&q=80",
  ];

  useEffect(() => {
    const r1 = row1Ref.current;
    const r2 = row2Ref.current;
    if (!r1 || !r2) return;

    const duplicateRow = (row: HTMLDivElement) => {
      const inner = row.children[0] as HTMLElement;
      row.appendChild(inner.cloneNode(true));
      row.appendChild(inner.cloneNode(true));
    };

    duplicateRow(r1);
    duplicateRow(r2);

    const anim1 = gsap.to(r1, {
      xPercent: -33.33,
      duration: 30,
      ease: "none",
      repeat: -1
    });

    const anim2 = gsap.to(r2, {
      xPercent: 33.33,
      duration: 30,
      ease: "none",
      repeat: -1
    });
    gsap.set(r2, { xPercent: -33.33 });

    return () => {
      anim1.kill();
      anim2.kill();
    };
  }, []);

  return (
    <section className="bg-white py-0 overflow-hidden border-t border-gray-100">
      <div className="flex" ref={row1Ref}>
        <div className="flex flex-shrink-0">
          {images1.map((img, i) => (
            <div key={i} className="w-[450px] h-[350px] flex-shrink-0">
              <img src={img} className="w-full h-full object-cover" alt="Gallery 1" />
            </div>
          ))}
        </div>
      </div>
      <div className="flex" ref={row2Ref}>
        <div className="flex flex-shrink-0">
          {images2.map((img, i) => (
            <div key={i} className="w-[450px] h-[350px] flex-shrink-0">
              <img src={img} className="w-full h-full object-cover" alt="Gallery 2" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const AboutPage: React.FC<AboutPageProps> = ({ onBack }) => {
  const [activeReveal, setActiveReveal] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-[#0D1B2A] pt-48 pb-24 px-6 text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
          <Building className="absolute -bottom-20 -right-20 text-[#F4C430]" size={500} strokeWidth={0.5} />
        </div>
        <div className="max-w-4xl mx-auto relative z-10">
          <button onClick={onBack} className="text-[#F4C430] flex items-center gap-3 mb-10 mx-auto hover:gap-5 transition-all group">
            <div className="w-10 h-10 border border-[#F4C430]/30 rounded-full flex items-center justify-center group-hover:bg-[#F4C430] group-hover:text-[#0D1B2A] transition-all">
              <ArrowLeft size={18} /> 
            </div>
            <span className="font-black text-xs uppercase tracking-widest">Back to Hub</span>
          </button>
          <h1 className="text-6xl md:text-8xl font-black text-white mb-8 tracking-tighter uppercase leading-[0.85]">
            Corporate <br /><span className="text-[#F4C430]">Heritage.</span>
          </h1>
          <p className="text-xl text-gray-400 font-light max-w-2xl mx-auto">Providing world-class aviation support and curated travel since 2006.</p>
        </div>
      </div>

      {/* Narrative Section */}
      <div className="max-w-7xl mx-auto px-6 py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div>
            <div className="flex items-center gap-4 mb-10">
              <div className="w-16 h-16 bg-[#0D1B2A] flex items-center justify-center rounded-2xl shadow-xl">
                <History className="text-[#F4C430]" size={28} />
              </div>
              <div>
                <h4 className="text-[#F4C430] text-[10px] font-black uppercase tracking-[0.4em]">The Beginning</h4>
                <h2 className="text-4xl font-black text-[#0D1B2A] uppercase tracking-tighter">Legacy Since 2006</h2>
              </div>
            </div>
            
            <p className="text-2xl text-gray-500 font-light leading-relaxed mb-8">
              Aerologistics & Travels Ltd was incorporated on January 6, 2006, in Lagos, Nigeria. We set out to redefine the African travel experience.
            </p>
            <p className="text-gray-400 leading-relaxed mb-12 text-lg">
              What began as a premier ticketing agency has expanded into a full-scale aviation logistics powerhouse. Our expertise spans across international aircraft chartering, corporate meet-and-assist, and globally recognized pilgrimage tours.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="p-8 bg-[#F8FAFC] border-l-4 border-[#F4C430] rounded-r-3xl">
                <MapPin className="text-[#F4C430] mb-4" size={24} />
                <h4 className="font-black text-[#0D1B2A] uppercase text-xs mb-2 tracking-widest">Headquarters</h4>
                <p className="text-gray-500 text-sm font-medium">Suite C247 Ikota Business Complex, VGC, Lekki, Lagos.</p>
              </div>
              <div className="p-8 bg-[#F8FAFC] border-l-4 border-[#F4C430] rounded-r-3xl">
                <Award className="text-[#F4C430] mb-4" size={24} />
                <h4 className="font-black text-[#0D1B2A] uppercase text-xs mb-2 tracking-widest">Compliance</h4>
                <p className="text-gray-500 text-sm font-medium">IATA Accredited, NANTA Member, & NCPC Licensed.</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-6 pt-16">
              <div className="rounded-[2.5rem] overflow-hidden shadow-2xl h-[350px] relative">
                <img src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=600&q=80" className="w-full h-full object-cover" alt="About 1" />
              </div>
              <div className="rounded-[2.5rem] overflow-hidden shadow-2xl h-[280px] relative">
                <img src="https://images.unsplash.com/photo-1542296332-2e4473faf563?auto=format&fit=crop&w=600&q=80" className="w-full h-full object-cover" alt="About 2" />
              </div>
            </div>
            <div className="space-y-6">
              <div className="rounded-[2.5rem] overflow-hidden shadow-2xl h-[300px] relative">
                <img src="https://images.unsplash.com/photo-1570710891163-6d3b5c47248b?auto=format&fit=crop&w=600&q=80" className="w-full h-full object-cover" alt="About 3" />
              </div>
              <div className="rounded-[2.5rem] overflow-hidden shadow-2xl h-[320px] relative">
                <img src="https://images.unsplash.com/photo-1530521954074-e64f6810b32d?auto=format&fit=crop&w=600&q=80" className="w-full h-full object-cover" alt="About 4" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Reveal Section */}
      <section className="bg-[#0D1B2A] py-32 overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <Zap className="text-[#F4C430] absolute top-10 right-10" size={300} strokeWidth={0.5} />
        </div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-24">
            <h4 className="text-[#F4C430] font-black uppercase tracking-[0.5em] text-xs mb-6">Our Core DNA</h4>
            <h2 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter leading-[0.9]">
              Click To Reveal Our <br />Principles.
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {ORG_REVEALS.map((fact) => (
              <div 
                key={fact.id}
                onClick={() => setActiveReveal(activeReveal === fact.id ? null : fact.id)}
                className={`relative cursor-pointer p-12 rounded-[3rem] transition-all duration-700 flex flex-col items-center text-center overflow-hidden border min-h-[350px] justify-center group ${
                  activeReveal === fact.id 
                  ? 'bg-[#F4C430] text-[#0D1B2A] border-transparent scale-105 shadow-[0_30px_60px_-15px_rgba(244,196,48,0.5)]' 
                  : 'bg-white/5 text-white border-white/10 hover:border-[#F4C430]/40'
                }`}
              >
                <div className="relative z-10 w-full">
                  <div className={`transition-all duration-700 transform ${activeReveal === fact.id ? 'opacity-0 -translate-y-12 h-0 overflow-hidden' : 'opacity-100 translate-y-0'}`}>
                    <h3 className="text-xs font-black uppercase tracking-widest text-gray-500 mb-6">{fact.title}</h3>
                    <div className="w-16 h-16 bg-[#F4C430] text-[#0D1B2A] rounded-2xl flex items-center justify-center mx-auto mb-6">
                      <Plus size={32} />
                    </div>
                    <p className="font-black text-2xl uppercase tracking-tighter">INSIGHTS</p>
                  </div>
                  
                  <div className={`transition-all duration-700 transform ${activeReveal === fact.id ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12 h-0 overflow-hidden'}`}>
                    <div className="w-12 h-12 border-2 border-[#0D1B2A] text-[#0D1B2A] rounded-full flex items-center justify-center mx-auto mb-8">
                      <Minus size={24} />
                    </div>
                    <h4 className="font-black text-2xl uppercase tracking-tighter mb-4 leading-none">{fact.revealTitle}</h4>
                    <p className="text-[#0D1B2A]/80 leading-relaxed text-sm font-medium">
                      {fact.content}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <DoubleRowCarousel />
    </div>
  );
};

export default AboutPage;
