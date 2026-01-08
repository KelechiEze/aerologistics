
import React from 'react';
import { Quote } from 'lucide-react';
import { TESTIMONIALS } from '../constants';

const Testimonials: React.FC = () => {
  return (
    <section className="py-24 bg-[#0D1B2A] text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-[#F4C430]/5 skew-x-12 transform translate-x-20"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="max-w-xl">
            <h4 className="text-[#F4C430] font-bold uppercase tracking-widest text-sm mb-4">Client Feedback</h4>
            <h2 className="text-4xl md:text-5xl font-black mb-6">Trusted by Corporate Giants & Travelers</h2>
          </div>
          <div className="text-gray-400 font-medium italic border-l-2 border-[#F4C430] pl-6 max-w-sm">
            "Excellence is not an act, but a habit. We strive to make every journey a testament to our commitment."
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className="bg-white/5 backdrop-blur-sm p-10 rounded-sm border border-white/10 hover:border-[#F4C430]/30 transition-all group">
              <div className="text-[#F4C430] mb-8 group-hover:scale-110 transition-transform inline-block">
                <Quote size={40} />
              </div>
              <p className="text-gray-300 text-lg mb-8 italic leading-relaxed">
                "{t.content}"
              </p>
              <div className="flex items-center gap-4">
                <img src={t.avatar} alt={t.author} className="w-12 h-12 rounded-full grayscale group-hover:grayscale-0 transition-all border-2 border-transparent group-hover:border-[#F4C430]" />
                <div>
                  <h5 className="font-bold text-white text-sm">{t.author}</h5>
                  <p className="text-[10px] text-[#F4C430] uppercase tracking-widest font-bold">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
