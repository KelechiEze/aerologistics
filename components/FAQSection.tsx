
import React, { useState } from 'react';
import { HelpCircle, Plus, Minus, ChevronDown } from 'lucide-react';
import { LANDING_FAQS } from '../constants';

const FAQSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<number | null>(0);

  return (
    <section className="py-32 bg-white overflow-hidden border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
          
          {/* FAQ Headline Side */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-4 bg-[#F4C430]/10 px-6 py-3 rounded-full mb-8">
              <HelpCircle size={20} className="text-[#F4C430]" />
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#0D1B2A]">Knowledge Base</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-black text-[#0D1B2A] mb-8 tracking-tighter uppercase leading-[0.9]">
              Common <br />
              <span className="text-[#F4C430]">Inquiries.</span>
            </h2>
            <p className="text-xl text-gray-400 font-light leading-relaxed mb-12">
              We understand that global logistics and complex travel planning can be daunting. Here are answers to the questions we receive most often.
            </p>
            <div className="p-8 bg-[#0D1B2A] rounded-3xl text-white relative overflow-hidden group">
              <div className="relative z-10">
                <h4 className="text-xl font-bold mb-4 text-white">Still have questions?</h4>
                <p className="text-gray-400 text-sm mb-6">Our corporate travel consultants are available 24/7 to assist with your specific requirements.</p>
                <a href="mailto:info@aerologisticstravels.com" className="text-[#F4C430] font-black text-xs uppercase tracking-widest flex items-center gap-3 hover:gap-5 transition-all">
                  Contact Support <ChevronDown className="-rotate-90" size={16} />
                </a>
              </div>
              <HelpCircle className="absolute -bottom-10 -right-10 text-white/5" size={200} />
            </div>
          </div>

          {/* Accordion Side */}
          <div className="lg:col-span-7 space-y-4">
            {LANDING_FAQS.map((faq, idx) => (
              <div 
                key={faq.id} 
                className={`border rounded-[2rem] overflow-hidden transition-all duration-500 ${
                  activeTab === idx 
                  ? 'bg-[#0D1B2A] border-[#F4C430] shadow-2xl scale-[1.02]' 
                  : 'bg-[#F8FAFC] border-gray-100 hover:border-[#F4C430]/30'
                }`}
              >
                <button 
                  onClick={() => setActiveTab(activeTab === idx ? null : idx)}
                  className="w-full px-10 py-8 text-left flex items-center justify-between group"
                >
                  <span className={`text-lg font-black uppercase tracking-tighter transition-colors ${
                    activeTab === idx ? 'text-[#F4C430]' : 'text-[#0D1B2A]'
                  }`}>
                    {faq.question}
                  </span>
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                    activeTab === idx ? 'bg-[#F4C430] text-[#0D1B2A]' : 'bg-white text-gray-400'
                  }`}>
                    {activeTab === idx ? <Minus size={20} /> : <Plus size={20} />}
                  </div>
                </button>
                <div className={`overflow-hidden transition-all duration-500 ease-in-out ${
                  activeTab === idx ? 'max-h-96 pb-10' : 'max-h-0'
                }`}>
                  <div className="px-10">
                    <div className="w-12 h-1 bg-[#F4C430] mb-6 rounded-full"></div>
                    <p className="text-gray-400 leading-relaxed text-lg font-light">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default FAQSection;
