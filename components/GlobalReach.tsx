
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Globe, PlaneTakeoff, ShieldCheck } from 'lucide-react';

const GlobalReach: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(bgRef.current, {
        yPercent: 15,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.from('.reach-card', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
        },
        y: 60,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'power3.out'
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-32 overflow-hidden bg-[#0D1B2A]">
      <div 
        ref={bgRef}
        className="absolute inset-0 z-0 opacity-30 scale-110"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&w=1920&q=80")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0D1B2A] via-transparent to-[#0D1B2A]"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="max-w-3xl mb-20 reach-card">
          <h4 className="text-[#F4C430] font-bold uppercase tracking-[0.3em] text-sm mb-6 flex items-center gap-4">
            <span className="w-8 h-[1px] bg-[#F4C430]"></span>
            Global Infrastructure
          </h4>
          <h2 className="text-5xl md:text-7xl font-black text-white mb-8 tracking-tighter leading-tight">
            Connecting Lagos <br />To The <span className="text-[#F4C430]">Entire World.</span>
          </h2>
          <p className="text-xl text-gray-300 font-light leading-relaxed">
            With over 150 airline partnerships and a presence in 180+ cities, we don't just book flights—we engineer global connectivity.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { 
              icon: Globe, 
              title: "180+ Destinations", 
              desc: "Seamless connectivity across 6 continents with local support in major hubs." 
            },
            { 
              icon: PlaneTakeoff, 
              title: "150+ Airline Partners", 
              desc: "Preferred access to major global carriers ensuring the best rates and routes." 
            },
            { 
              icon: ShieldCheck, 
              title: "IATA Certified", 
              desc: "Adhering to the highest international standards of safety and reliability." 
            }
          ].map((item, idx) => (
            <div key={idx} className="reach-card group bg-white/5 backdrop-blur-xl p-12 border border-white/10 hover:border-[#F4C430]/40 transition-all rounded-sm">
              <div className="text-[#F4C430] mb-8 group-hover:scale-110 transition-transform inline-block">
                <item.icon size={48} strokeWidth={1.5} />
              </div>
              <h3 className="text-2xl font-black text-white mb-4 uppercase tracking-tighter">{item.title}</h3>
              <p className="text-gray-400 leading-relaxed text-sm">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GlobalReach;
