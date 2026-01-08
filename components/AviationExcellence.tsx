
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Package, Truck, ArrowUpRight, Anchor } from 'lucide-react';

const AviationExcellence: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.excellence-reveal', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
        },
        y: 80,
        opacity: 0,
        duration: 1.2,
        stagger: 0.15,
        ease: 'power4.out'
      });

      gsap.to('.excellence-bg', {
        scale: 1.2,
        duration: 20,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative min-h-[80vh] flex items-center bg-[#F4C430] overflow-hidden">
      {/* Background Graphic Element */}
      <div className="absolute top-0 right-0 w-1/2 h-full excellence-bg opacity-10 pointer-events-none">
        <Package className="absolute -top-20 -right-20" size={600} strokeWidth={0.5} />
      </div>

      <div className="max-w-7xl mx-auto px-6 py-24 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          
          <div className="excellence-reveal">
            <h4 className="text-[#0D1B2A] font-black uppercase tracking-[0.4em] text-xs mb-8">Industrial Logistics</h4>
            <h2 className="text-5xl md:text-7xl font-black text-[#0D1B2A] mb-10 tracking-tighter leading-none">
              Africa's Premier <br />
              <span className="text-white">Aviation Hub.</span>
            </h2>
            <p className="text-xl text-[#0D1B2A]/80 font-medium mb-12 leading-relaxed max-w-lg">
              Beyond commercial travel, we power the engines of commerce. From private jet charters to high-priority cargo handling, we are your logistical backbone in West Africa.
            </p>
            
            <div className="space-y-6">
              {[
                "Private Aircraft Charters",
                "Oversized Cargo Handling",
                "Airport Ground Operations",
                "Diplomatic Flight Support"
              ].map((text, idx) => (
                <div key={idx} className="flex items-center gap-4 text-[#0D1B2A] font-bold uppercase tracking-widest text-sm border-b border-[#0D1B2A]/10 pb-4 group cursor-default">
                  <ArrowUpRight className="text-white group-hover:rotate-45 transition-transform" size={20} />
                  {text}
                </div>
              ))}
            </div>
          </div>

          <div className="excellence-reveal relative group">
            <div className="absolute -inset-4 bg-[#0D1B2A] rounded-sm transform -rotate-2 scale-95 group-hover:rotate-0 transition-transform duration-700"></div>
            <div className="relative overflow-hidden rounded-sm shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1559136555-9303baea8ebd?auto=format&fit=crop&w=1200&q=80" 
                alt="Cargo Aviation" 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 transform group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-[#0D1B2A]/20 group-hover:bg-transparent transition-colors"></div>
            </div>
            
            {/* Floating Stat Card */}
            <div className="absolute -bottom-10 -left-10 bg-white p-10 shadow-2xl rounded-sm border-l-8 border-[#0D1B2A] hidden md:block">
              <div className="text-4xl font-black text-[#0D1B2A] mb-2 tracking-tighter">500k+</div>
              <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Tons Handled Annually</div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AviationExcellence;
