
import React from 'react';
import { SERVICES } from '../constants';
import { ServiceItem } from '../types';

interface ServicesProps {
  onSelect: (service: ServiceItem) => void;
}

const Services: React.FC<ServicesProps> = ({ onSelect }) => {
  return (
    <section id="services" className="py-24 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h4 className="text-[#F4C430] font-bold uppercase tracking-widest text-sm mb-4">Our Expertise</h4>
          <h2 className="text-4xl md:text-5xl font-black text-[#0D1B2A] mb-6 tracking-tighter uppercase">Comprehensive Travel Solutions</h2>
          <div className="w-20 h-1.5 bg-[#F4C430] mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <div 
                key={service.id}
                className="service-card group bg-white p-8 rounded-[2rem] shadow-sm hover:shadow-2xl transition-all duration-500 border border-transparent hover:border-[#F4C430]/20 flex flex-col items-start"
              >
                {/* Vice-Versa Color Logic for Icons */}
                <div className="mb-8 p-5 rounded-2xl bg-[#F4C430] text-[#0D1B2A] group-hover:bg-[#0D1B2A] group-hover:text-[#F4C430] transition-all duration-500 shadow-lg group-hover:shadow-none">
                  <Icon size={36} />
                </div>
                
                <h3 className="text-xl font-black mb-4 text-[#0D1B2A] uppercase tracking-tighter">
                  {service.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-8 line-clamp-3">
                  {service.description}
                </p>
                <button 
                  onClick={() => onSelect(service)}
                  className="mt-auto text-[10px] font-black tracking-[0.2em] text-[#0D1B2A] flex items-center gap-3 transition-all hover:gap-5 group-hover:text-[#F4C430] uppercase"
                >
                  LEARN MORE <span className="text-lg">→</span>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
