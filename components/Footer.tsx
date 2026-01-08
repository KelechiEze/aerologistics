
import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: any) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer id="contact" className="bg-[#F8FAFC] pt-20 pb-10 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
        
        {/* Brand Column */}
        <div className="col-span-1 lg:col-span-1">
          <button className="flex items-center gap-2 mb-8" onClick={() => onNavigate('home')}>
            <div className="w-8 h-8 bg-[#0D1B2A] flex items-center justify-center rounded-sm">
              <span className="text-[#F4C430] font-black text-lg italic">A</span>
            </div>
            <span className="text-lg font-black tracking-tighter text-[#0D1B2A]">
              AEROLOGISTICS
            </span>
          </button>
          <p className="text-gray-500 text-sm leading-relaxed mb-8">
            Your bridge to the world. Accredited travel services and world-class aviation logistics based in the heart of Lagos.
          </p>
          <div className="flex gap-4">
            {[Facebook, Twitter, Instagram, Linkedin].map((Icon, idx) => (
              <a key={idx} href="#" className="w-10 h-10 bg-white border border-gray-100 flex items-center justify-center rounded-sm text-[#0D1B2A] hover:bg-[#F4C430] hover:text-[#0D1B2A] transition-all">
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-[#0D1B2A] font-bold text-sm uppercase tracking-widest mb-8">Quick Links</h4>
          <ul className="space-y-4">
            {[
              { label: 'Home', page: 'home' },
              { label: 'Services', page: 'services' },
              { label: 'About Us', page: 'about' },
              { label: 'Contact', page: 'contact' }
            ].map((item) => (
              <li key={item.label}>
                <button 
                  onClick={() => onNavigate(item.page as any)}
                  className="text-gray-500 text-sm hover:text-[#F4C430] transition-colors"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Specialties */}
        <div>
          <h4 className="text-[#0D1B2A] font-bold text-sm uppercase tracking-widest mb-8">Specialties</h4>
          <ul className="space-y-4">
            {['Ticketing', 'Visa Assistance', 'Hotel Booking', 'Car Rentals', 'Study Abroad'].map((item) => (
              <li key={item}>
                <button 
                  onClick={() => onNavigate('services')}
                  className="text-gray-500 text-sm hover:text-[#F4C430] transition-colors text-left"
                >
                  {item}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-[#0D1B2A] font-bold text-sm uppercase tracking-widest mb-8">Contact Us</h4>
          <ul className="space-y-6">
            <li className="flex gap-4">
              <MapPin className="text-[#F4C430] flex-shrink-0" size={20} />
              <span className="text-gray-500 text-sm">
                Suite C247 Ikota Business Complex, VGC, Lekki, Lagos, Nigeria.
              </span>
            </li>
            <li className="flex gap-4">
              <Phone className="text-[#F4C430] flex-shrink-0" size={20} />
              <button 
                className="text-gray-500 text-sm hover:text-[#F4C430] transition-colors text-left"
              >
                +234 803 000 0000<br />
                +234 802 000 0000
              </button>
            </li>
            <li className="flex gap-4">
              <Mail className="text-[#F4C430] flex-shrink-0" size={20} />
              <a href="mailto:info@aerologisticstravels.com" className="text-gray-500 text-sm hover:text-[#F4C430]">info@aerologisticstravels.com</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-10 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-gray-400 text-xs">
          © {new Date().getFullYear()} Aerologistics & Travels Ltd. All Rights Reserved.
        </p>
        <div className="flex gap-8">
          <button className="text-gray-400 text-xs hover:text-[#0D1B2A]">Privacy Policy</button>
          <button className="text-gray-400 text-xs hover:text-[#0D1B2A]">Terms of Service</button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
