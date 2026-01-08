
import React from 'react';
import { ArrowLeft, Mail, Phone, MapPin, Send, MessageCircle } from 'lucide-react';

interface ContactPageProps {
  onBack: () => void;
}

const ContactPage: React.FC<ContactPageProps> = ({ onBack }) => {
  return (
    <div className="min-h-screen bg-white">
      <div className="bg-[#0D1B2A] pt-40 pb-20 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <button onClick={onBack} className="text-[#F4C430] flex items-center gap-2 mb-8 mx-auto hover:gap-4 transition-all">
            <ArrowLeft size={18} /> BACK TO HOME
          </button>
          <h1 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tighter uppercase">Connect With Us</h1>
          <p className="text-xl text-gray-400 font-light">Global Logistics Support, Just a Message Away.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <h2 className="text-4xl font-black text-[#0D1B2A] mb-12 uppercase tracking-tighter">Office Headquarters</h2>
            <div className="space-y-12">
              <div className="flex gap-6 items-start">
                <div className="w-14 h-14 bg-[#F8FAFC] flex items-center justify-center rounded-2xl text-[#F4C430] flex-shrink-0">
                  <MapPin size={28} />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-[#0D1B2A] uppercase mb-2">Location</h4>
                  <p className="text-gray-500 leading-relaxed">Suite C247 Ikota Business Complex,<br />Victoria Garden City (VGC), Lekki, Lagos, Nigeria.</p>
                </div>
              </div>
              <div className="flex gap-6 items-start">
                <div className="w-14 h-14 bg-[#F8FAFC] flex items-center justify-center rounded-2xl text-[#F4C430] flex-shrink-0">
                  <Phone size={28} />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-[#0D1B2A] uppercase mb-2">Direct Lines</h4>
                  <p className="text-gray-500 leading-relaxed">+234 803 000 0000<br />+234 802 000 0000</p>
                </div>
              </div>
              <div className="flex gap-6 items-start">
                <div className="w-14 h-14 bg-[#F8FAFC] flex items-center justify-center rounded-2xl text-[#F4C430] flex-shrink-0">
                  <Mail size={28} />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-[#0D1B2A] uppercase mb-2">Email Inquiry</h4>
                  <p className="text-gray-500 leading-relaxed font-bold text-[#F4C430]">info@aerologisticstravels.com</p>
                </div>
              </div>
            </div>
            
            <div className="mt-16 p-8 bg-[#0D1B2A] rounded-3xl text-white">
              <div className="flex items-center gap-4 mb-4">
                <MessageCircle className="text-[#F4C430]" size={24} />
                <h4 className="font-bold uppercase tracking-widest text-sm">24/7 Corporate Support</h4>
              </div>
              <p className="text-gray-400 text-sm">For emergency flight changes or critical logistics cargo support, our team is available around the clock.</p>
            </div>
          </div>
          
          <div className="bg-[#F8FAFC] p-12 rounded-[3rem]">
            <h3 className="text-3xl font-black text-[#0D1B2A] mb-8 uppercase tracking-tighter">Request a Quote</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input type="text" placeholder="Full Name" className="w-full bg-white rounded-2xl p-5 border border-gray-100 focus:outline-none focus:border-[#F4C430] transition-all" />
                <input type="email" placeholder="Work Email" className="w-full bg-white rounded-2xl p-5 border border-gray-100 focus:outline-none focus:border-[#F4C430] transition-all" />
              </div>
              <select className="w-full bg-white rounded-2xl p-5 border border-gray-100 focus:outline-none focus:border-[#F4C430] transition-all text-gray-400 appearance-none">
                <option>Select Service of Interest</option>
                <option>Aviation Logistics</option>
                <option>Airline Ticketing</option>
                <option>Tours & Pilgrimages</option>
                <option>Corporate Car Rental</option>
              </select>
              <textarea placeholder="Tell us about your travel or logistics needs..." rows={6} className="w-full bg-white rounded-2xl p-5 border border-gray-100 focus:outline-none focus:border-[#F4C430] transition-all"></textarea>
              <button className="w-full bg-[#0D1B2A] text-[#F4C430] font-black py-6 rounded-2xl hover:bg-[#F4C430] hover:text-[#0D1B2A] transition-all flex items-center justify-center gap-3 shadow-xl uppercase tracking-widest">
                Send Request <Send size={20} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
