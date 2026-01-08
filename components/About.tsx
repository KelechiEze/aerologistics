
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ShieldCheck, Award, Globe, Users } from 'lucide-react';

interface AboutProps {
  onNavigateToAbout: () => void;
}

const About: React.FC<AboutProps> = ({ onNavigateToAbout }) => {
  const aboutRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.about-img', {
        scrollTrigger: {
          trigger: aboutRef.current,
          start: 'top 80%',
        },
        x: -50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
      });
      
      gsap.from('.about-content', {
        scrollTrigger: {
          trigger: aboutRef.current,
          start: 'top 80%',
        },
        x: 50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
      });
    }, aboutRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about-us" ref={aboutRef} className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Image Side */}
          <div className="about-img relative">
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-[#F4C430]/10 rounded-full z-0"></div>
            <div className="relative z-10 rounded-sm overflow-hidden shadow-2xl bg-[#0D1B2A]">
              <img 
                src="https://images.unsplash.com/photo-1530521954074-e64f6810b32d?auto=format&fit=crop&w=800&q=80" 
                alt="Corporate Travel" 
                className="w-full h-auto object-cover min-h-[400px]"
              />
            </div>
            
            <div className="absolute -bottom-10 -right-6 lg:right-10 glass-card p-6 shadow-xl grid grid-cols-2 gap-4">
              <div className="text-center">
                <div className="text-[#F4C430] font-black text-xl mb-1">IATA</div>
                <div className="text-[8px] uppercase font-bold tracking-widest text-gray-400">Accredited</div>
              </div>
              <div className="text-center border-l border-gray-200">
                <div className="text-[#0D1B2A] font-black text-xl mb-1">NCPC</div>
                <div className="text-[8px] uppercase font-bold tracking-widest text-gray-400">Licensed</div>
              </div>
            </div>
          </div>

          {/* Content Side */}
          <div className="about-content">
            <h4 className="text-[#F4C430] font-bold uppercase tracking-widest text-sm mb-4">Who We Are</h4>
            <h2 className="text-4xl md:text-5xl font-black text-[#0D1B2A] mb-8 leading-tight">
              Leading the Way in <br />
              <span className="text-gray-400">Aviation Logistics.</span>
            </h2>
            
            <p className="text-gray-600 mb-8 text-lg leading-relaxed">
              Founded on January 6, 2006, Aerologistics & Travels Ltd has grown from a local travel agency into a powerhouse of aviation support and premium tours in Lagos, Nigeria.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
              {[
                { icon: ShieldCheck, title: 'IATA Accredited', text: 'Internationally recognized quality standards.' },
                { icon: Award, title: 'NANTA Member', text: 'Proud member of Nigerian Travel Agents body.' },
                { icon: Globe, title: 'Global Partners', text: 'Strategic alliances with major world airlines.' },
                { icon: Users, title: 'Pilgrimage Experts', text: 'Official NCPC licensed tour operator.' },
              ].map((item, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="text-[#F4C430] flex-shrink-0">
                    <item.icon size={24} />
                  </div>
                  <div>
                    <h5 className="font-bold text-[#0D1B2A]">{item.title}</h5>
                    <p className="text-xs text-gray-500 mt-1">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>

            <button 
              onClick={onNavigateToAbout}
              className="bg-[#0D1B2A] text-white px-8 py-4 rounded-sm font-bold hover:bg-[#F4C430] hover:text-[#0D1B2A] transition-all transform hover:translate-y-[-2px]"
            >
              Learn Our Full Story
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
