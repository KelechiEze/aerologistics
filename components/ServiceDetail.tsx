
import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { 
  ArrowLeft, 
  CheckCircle2, 
  ChevronRight, 
  ArrowRight, 
  ShieldCheck, 
  Star
} from 'lucide-react';
import { ServiceItem } from '../types';

interface ServiceDetailProps {
  service: ServiceItem;
  onBack: () => void;
}

const ServiceDetail: React.FC<ServiceDetailProps> = ({ service, onBack }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    const ctx = gsap.context(() => {
      // Entry animations
      gsap.from('.header-reveal', {
        y: 60,
        opacity: 0,
        duration: 1.2,
        stagger: 0.15,
        ease: 'power4.out'
      });

      gsap.from('.feature-item', {
        scrollTrigger: {
          trigger: '.features-grid',
          start: 'top 85%',
        },
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power2.out'
      });

      gsap.from('.stat-box', {
        scrollTrigger: {
          trigger: '.stats-section',
          start: 'top 90%',
        },
        scale: 0.8,
        opacity: 0,
        duration: 0.6,
        stagger: 0.15,
        ease: 'back.out(1.7)'
      });

      gsap.from('.process-card', {
        scrollTrigger: {
          trigger: '.process-section',
          start: 'top 80%',
        },
        x: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'power3.out'
      });

      // Parallax for main image
      gsap.to('.detail-parallax', {
        yPercent: 20,
        ease: 'none',
        scrollTrigger: {
          trigger: '.detail-parallax-wrap',
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, containerRef);
    return () => ctx.revert();
  }, [service]);

  const Icon = service.icon;

  return (
    <div ref={containerRef} className="min-h-screen bg-white">
      
      {/* Dynamic Header / Hero - MATCHES THE SERVICE IMAGE */}
      <section className="relative min-h-[90vh] w-full overflow-hidden flex items-end pb-24 bg-[#0D1B2A] pt-40 md:pt-48">
        
        {/* Return Button - Fixed Position at Top Right with more breathing room */}
        <div className="absolute top-36 right-6 md:right-12 z-20 header-reveal">
          <button 
            onClick={onBack}
            className="group flex items-center gap-4 bg-[#F4C430] text-[#0D1B2A] px-6 py-4 rounded-sm font-black shadow-[0_20px_40px_-10px_rgba(244,196,48,0.5)] hover:bg-white hover:text-[#0D1B2A] transition-all transform hover:-translate-y-1"
          >
            <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
            <span className="tracking-[0.2em] uppercase text-[10px]">Return to Hub</span>
          </button>
        </div>

        <div className="absolute inset-0 z-0 detail-parallax-wrap">
          <img 
            src={service.image} 
            className="w-full h-full object-cover opacity-60 scale-110 detail-parallax" 
            alt={service.title} 
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D1B2A] via-[#0D1B2A]/20 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#0D1B2A]/80 via-transparent to-transparent"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <div className="flex flex-col items-start pt-12">
            <div className="inline-flex items-center gap-4 bg-white/10 backdrop-blur-xl px-8 py-4 border border-white/20 rounded-full mb-10 header-reveal shadow-2xl">
              <Icon className="text-[#F4C430]" size={24} />
              <div className="h-4 w-[1px] bg-white/20"></div>
              <span className="text-white font-black tracking-[0.3em] text-[10px] uppercase">Service Specialization</span>
            </div>
            
            <h1 className="text-5xl md:text-[8rem] font-black text-white leading-[0.85] mb-12 header-reveal tracking-tighter uppercase">
              {service.title.split(' ')[0]}<br />
              <span className="text-[#F4C430]">{service.title.split(' ').slice(1).join(' ')}</span>
            </h1>
            
            <div className="max-w-3xl header-reveal">
              <p className="text-xl md:text-2xl text-gray-200 font-light leading-relaxed mb-10">
                {service.description}
              </p>
              <div className="flex items-center gap-6">
                 <div className="flex -space-x-3">
                    {[1,2,3,4].map(i => (
                       <div key={i} className="w-10 h-10 rounded-full border-2 border-[#0D1B2A] overflow-hidden bg-gray-500">
                          <img src={`https://i.pravatar.cc/100?u=${i + service.id}`} alt="client" />
                       </div>
                    ))}
                 </div>
                 <div className="text-white/60 text-xs font-bold uppercase tracking-widest">
                    Trusted by 5,000+ Clients
                 </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-12 right-12 flex flex-col items-center gap-4 text-white/50 group cursor-pointer animate-float">
          <div className="w-[1px] h-20 bg-gradient-to-b from-[#F4C430] to-transparent"></div>
          <span className="text-[9px] font-black tracking-[0.4em] uppercase -rotate-90 origin-right whitespace-nowrap">Technical Spec</span>
        </div>
      </section>

      {/* Main Content Layout */}
      <div className="max-w-7xl mx-auto px-6 pt-32 pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-24">
          
          {/* Left Column: Core Info & Process */}
          <div className="lg:col-span-7">
            <div className="mb-24">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-16 h-[1px] bg-[#F4C430]"></div>
                <h2 className="text-xs font-black tracking-[0.4em] uppercase text-gray-400">Our Industrial Standards</h2>
              </div>
              <p className="text-3xl md:text-4xl text-[#0D1B2A] font-black uppercase tracking-tighter leading-none mb-12">
                Engineering <span className="text-[#F4C430]">Precision</span> in Every Movement.
              </p>
              <p className="text-xl text-gray-500 font-light leading-relaxed mb-12">
                {service.longDescription}
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 features-grid">
                {service.features.map((feature, idx) => (
                  <div key={idx} className="feature-item flex items-center gap-4 p-8 bg-white border border-gray-100 rounded-[2rem] hover:shadow-2xl hover:border-[#F4C430]/30 transition-all group">
                    <div className="w-10 h-10 rounded-xl bg-[#F4C430]/10 flex items-center justify-center text-[#F4C430] group-hover:bg-[#F4C430] group-hover:text-[#0D1B2A] transition-all">
                      <CheckCircle2 size={20} />
                    </div>
                    <span className="text-[#0D1B2A] font-black text-sm uppercase tracking-tighter">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Stats Visualization */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-24 stats-section">
              {service.stats?.map((stat, idx) => (
                <div key={idx} className="stat-box p-12 bg-[#F8FAFC] border border-gray-100 rounded-[3rem] relative overflow-hidden group hover:bg-[#0D1B2A] transition-colors duration-500">
                  <div className="relative z-10">
                    <p className="text-5xl font-black mb-2 flex items-baseline text-[#0D1B2A] group-hover:text-white transition-colors">
                      {stat.value}<span className="text-[#F4C430] text-xl ml-1">{stat.suffix}</span>
                    </p>
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest group-hover:text-gray-500">{stat.label}</p>
                  </div>
                  <Icon className="absolute -bottom-6 -right-6 text-[#F4C430]/5 group-hover:text-[#F4C430]/10 transition-all" size={120} />
                </div>
              ))}
            </div>

            {/* How It Works (Process) */}
            <div className="mb-24 process-section">
              <h3 className="text-4xl font-black text-[#0D1B2A] mb-16 flex items-center gap-6 uppercase tracking-tighter">
                Methodology <ArrowRight className="text-[#F4C430]" />
              </h3>
              <div className="space-y-12 relative">
                <div className="absolute left-10 top-0 bottom-0 w-[1px] bg-gray-100"></div>
                {service.process?.map((item, idx) => (
                  <div key={idx} className="process-card flex gap-10 items-start group relative z-10">
                    <div className="flex-shrink-0 w-20 h-20 rounded-3xl bg-[#0D1B2A] flex items-center justify-center text-[#F4C430] text-3xl font-black shadow-xl group-hover:scale-110 transition-all border-4 border-white">
                      {item.step}
                    </div>
                    <div className="pt-4 border-b border-gray-100 pb-12 flex-grow">
                      <h4 className="text-2xl font-black text-[#0D1B2A] mb-4 uppercase tracking-tighter">{item.title}</h4>
                      <p className="text-gray-500 leading-relaxed text-lg font-light max-w-lg">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Sticky Contact & Trust */}
          <div className="lg:col-span-5">
            <div className="sticky top-32 space-y-10">
              <div className="bg-[#0D1B2A] p-16 rounded-[4rem] text-white shadow-[0_50px_100px_-20px_rgba(13,27,42,0.4)] relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-[#F4C430]/10 rounded-full blur-3xl pointer-events-none"></div>
                
                <h3 className="text-4xl font-black mb-6 tracking-tighter uppercase leading-none">
                  Secure Your<br /><span className="text-[#F4C430]">Priority</span> Booking.
                </h3>
                <p className="text-gray-400 text-lg mb-12 font-light leading-relaxed">
                  Experience world-class {service.title} services. Our corporate consultants are standing by.
                </p>
                
                <form className="space-y-6">
                  <div className="group">
                    <label className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-500 mb-2 block group-focus-within:text-[#F4C430]">Full Identity</label>
                    <input 
                      type="text" 
                      placeholder="Enter Full Name" 
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-8 py-6 text-white placeholder:text-gray-700 focus:outline-none focus:border-[#F4C430] focus:bg-white/10 transition-all" 
                    />
                  </div>
                  <div className="group">
                    <label className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-500 mb-2 block group-focus-within:text-[#F4C430]">Corporate Email</label>
                    <input 
                      type="email" 
                      placeholder="name@company.com" 
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-8 py-6 text-white placeholder:text-gray-700 focus:outline-none focus:border-[#F4C430] focus:bg-white/10 transition-all" 
                    />
                  </div>
                  <button className="w-full bg-[#F4C430] text-[#0D1B2A] font-black py-7 rounded-2xl hover:bg-white transition-all transform active:scale-95 shadow-2xl flex items-center justify-center gap-4 text-xs tracking-[0.3em]">
                    EXECUTE REQUEST <ChevronRight size={20} />
                  </button>
                </form>
                
                <div className="mt-12 flex items-center justify-between pt-12 border-t border-white/10">
                  <div className="flex items-center gap-4">
                    <div className="w-3 h-3 rounded-full bg-green-500 shadow-[0_0_15px_#22c55e]"></div>
                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Active Support</span>
                  </div>
                  <div className="flex items-center gap-1">
                    {[1,2,3,4,5].map(i => <Star key={i} size={10} className="text-[#F4C430] fill-[#F4C430]" />)}
                  </div>
                </div>
              </div>

              <div className="p-12 border border-gray-100 rounded-[4rem] bg-[#F8FAFC] flex items-center gap-10">
                <div className="w-24 h-24 bg-white rounded-3xl shadow-xl flex items-center justify-center p-6 border border-gray-100">
                  <ShieldCheck className="text-[#F4C430]" size={40} />
                </div>
                <div>
                  <h4 className="text-[#0D1B2A] font-black uppercase tracking-tighter text-xl mb-2">Verified Integrity</h4>
                  <p className="text-gray-500 text-sm font-light leading-relaxed">
                    IATA Accredited & NCPC Licensed. Professional travel management you can trust.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceDetail;
