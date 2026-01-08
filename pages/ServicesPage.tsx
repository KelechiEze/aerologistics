
import React from 'react';
import { ArrowLeft, Quote, Sparkles, ChevronRight, Zap } from 'lucide-react';
import { SERVICES, SERVICE_TESTIMONIALS } from '../constants';
import { ServiceItem } from '../types';

interface ServicesPageProps {
  onBack: () => void;
  onSelectService: (service: ServiceItem) => void;
}

const ServicesPage: React.FC<ServicesPageProps> = ({ onBack, onSelectService }) => {
  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Header */}
      <div className="bg-[#0D1B2A] pt-48 pb-24 px-6 text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <Zap className="absolute top-20 left-20 text-[#F4C430]" size={400} strokeWidth={0.2} />
        </div>
        <div className="max-w-4xl mx-auto relative z-10">
          <button onClick={onBack} className="text-[#F4C430] flex items-center gap-3 mb-10 mx-auto hover:gap-5 transition-all group">
            <div className="w-10 h-10 border border-[#F4C430]/30 rounded-full flex items-center justify-center group-hover:bg-[#F4C430] group-hover:text-[#0D1B2A] transition-all">
              <ArrowLeft size={18} /> 
            </div>
            <span className="font-black text-xs uppercase tracking-widest">Return Home</span>
          </button>
          <h1 className="text-6xl md:text-9xl font-black text-white mb-6 tracking-tighter uppercase leading-[0.8]">
            Our <br /><span className="text-[#F4C430]">Expertise.</span>
          </h1>
          <p className="text-xl text-gray-400 font-light max-w-xl mx-auto mt-8">Engineering precision in aviation logistics and curated travel solutions across the globe.</p>
        </div>
      </div>

      {/* Manifesto Intro */}
      <section className="bg-white py-32 border-b border-gray-100 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-3 bg-[#F4C430]/10 px-6 py-3 rounded-full mb-10">
                <Sparkles size={18} className="text-[#F4C430]" />
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[#0D1B2A]">Industrial Strength</span>
              </div>
              <h2 className="text-5xl md:text-7xl font-black text-[#0D1B2A] mb-10 tracking-tighter uppercase leading-[0.85]">
                Redefining the <br />Standard of <span className="text-[#F4C430]">Motion.</span>
              </h2>
              <p className="text-2xl text-gray-400 font-light leading-relaxed mb-12">
                At Aerologistics, we don't just facilitate travel; we manage complex human and material movement with military-grade precision and five-star care.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="p-8 bg-[#F8FAFC] rounded-[2rem] border border-gray-100">
                  <h4 className="font-black text-[#0D1B2A] uppercase tracking-widest text-[10px] mb-4">Precision Logistics</h4>
                  <p className="text-gray-500 text-sm leading-relaxed">Our aviation wing handles high-stakes cargo and aircraft charters with 24/7 real-time tracking and ground support at every major West African airport hub.</p>
                </div>
                <div className="p-8 bg-[#F8FAFC] rounded-[2rem] border border-gray-100">
                  <h4 className="font-black text-[#0D1B2A] uppercase tracking-widest text-[10px] mb-4">Global Network</h4>
                  <p className="text-gray-500 text-sm leading-relaxed">Leveraging IATA accreditation and strategic GDS integrations, we provide access to thousands of routes with preferred seating and corporate pricing models.</p>
                </div>
              </div>
            </div>
            <div className="lg:col-span-5 relative">
              <div className="absolute -inset-6 bg-[#F4C430] rounded-3xl transform rotate-6 opacity-5"></div>
              <div className="relative z-10 rounded-3xl overflow-hidden shadow-[0_50px_100px_-20px_rgba(13,27,42,0.3)]">
                <img src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=800&q=80" className="w-full h-auto" alt="Service Experience" />
              </div>
              <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-[#F4C430] rounded-full flex items-center justify-center text-[#0D1B2A] font-black text-center p-4 leading-tight shadow-2xl">
                <div>
                  <span className="text-4xl">18+</span><br />
                  <span className="text-xs uppercase tracking-widest">Years of Trust</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="bg-white max-w-7xl mx-auto px-6 py-32">
        <div className="text-center mb-24">
          <h2 className="text-4xl md:text-5xl font-black text-[#0D1B2A] uppercase tracking-tighter">Our Full Spectrum</h2>
          <div className="w-20 h-2 bg-[#F4C430] mx-auto mt-6 rounded-full"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <div 
                key={service.id} 
                className="bg-white rounded-[3rem] p-12 shadow-md border border-gray-100 hover:shadow-2xl transition-all duration-500 flex flex-col items-start group"
              >
                <div className="w-20 h-20 bg-[#F4C430] text-[#0D1B2A] rounded-[1.8rem] flex items-center justify-center mb-10 group-hover:bg-[#0D1B2A] group-hover:text-[#F4C430] transition-all duration-500 shadow-xl group-hover:shadow-none">
                  <Icon size={36} />
                </div>
                <h3 className="text-2xl font-black text-[#0D1B2A] mb-6 tracking-tighter uppercase">{service.title}</h3>
                <p className="text-gray-400 mb-10 leading-relaxed text-base font-light">
                  {service.longDescription}
                </p>
                <button 
                  onClick={() => onSelectService(service)}
                  className="mt-auto group inline-flex items-center gap-4 text-[10px] font-black uppercase tracking-[0.4em] text-[#0D1B2A] hover:text-[#F4C430] transition-colors"
                >
                  Explore Specialty <ChevronRight size={16} className="group-hover:translate-x-2 transition-transform" />
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-[#0D1B2A] py-32 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#F4C430]/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#F4C430]/5 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-24">
            <Quote className="text-[#F4C430] mx-auto mb-8 opacity-30" size={60} strokeWidth={1} />
            <h2 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter leading-none">
              Voices of <br /><span className="text-[#F4C430]">Satisfaction.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {SERVICE_TESTIMONIALS.map((t) => (
              <div key={t.id} className="bg-white/5 backdrop-blur-xl p-12 rounded-[3rem] border border-white/10 hover:border-[#F4C430]/30 transition-all group">
                <p className="text-gray-300 text-xl font-light italic mb-12 leading-relaxed">"{t.content}"</p>
                <div className="flex items-center gap-6">
                  <div className="w-12 h-[1px] bg-[#F4C430] group-hover:w-20 transition-all duration-500"></div>
                  <div>
                    <h5 className="text-white font-black text-sm uppercase tracking-widest">{t.author}</h5>
                    <p className="text-[#F4C430] text-[10px] font-black uppercase tracking-[0.2em] mt-1">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;
