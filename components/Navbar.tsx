import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onNavigate: (page: any) => void;
  currentPage: string;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, currentPage }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Initial Entrance Animation - SIMPLIFIED
  useEffect(() => {
    // REMOVE opacity animation that might hide elements
    gsap.from('.nav-item', {
      y: -10,  // Reduced from -20
      opacity: 1, // CHANGED: Start from visible (was 0)
      duration: 0.5, // Faster
      stagger: 0.05, // Faster stagger
      ease: 'power2.out'
    });
  }, []);

  // Mobile Menu Animation - SIMPLIFIED
  useEffect(() => {
    if (isMobileMenuOpen) {
      gsap.to(mobileMenuRef.current, {
        x: 0,
        duration: 0.3, // Faster
        ease: 'power2.out'
      });
      gsap.fromTo('.mobile-nav-item', 
        { x: 20, opacity: 1 }, // CHANGED: Start from visible (was opacity: 0)
        { x: 0, opacity: 1, duration: 0.3, stagger: 0.05, ease: 'power2.out', delay: 0.1 }
      );
    } else {
      gsap.to(mobileMenuRef.current, {
        x: '100%',
        duration: 0.3,
        ease: 'power2.in'
      });
    }
  }, [isMobileMenuOpen]);

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  const handleNavigate = (page: string) => {
    onNavigate(page);
    setIsMobileMenuOpen(false);
  };

  const navLinks = [
    { label: 'Home', page: 'home' },
    { label: 'Services', page: 'services' },
    { label: 'About Us', page: 'about' },
    { label: 'Contact', page: 'contact' }
  ];

  return (
    <>
      <nav 
        ref={navRef}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 h-20 md:h-24 flex items-center ${
          isScrolled || isMobileMenuOpen ? 'bg-[#0D1B2A] shadow-2xl border-b border-white/5' : 'bg-[#0D1B2A]/95' // CHANGED: Always have background
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 w-full flex items-center justify-between">
          
          {/* Logo Area */}
          <button 
            onClick={() => handleNavigate('home')}
            className="flex items-center gap-2 nav-item group"
            style={{ opacity: 1 }} // Force opacity to 1
          >
            <div className="w-10 h-10 bg-[#F4C430] flex items-center justify-center rounded-sm group-hover:rotate-12 transition-transform">
              <span className="text-[#0D1B2A] font-black text-xl italic leading-none">A</span>
            </div>
            <span className="text-xl font-extrabold tracking-tighter text-white leading-none">
              AEROLOGISTICS
            </span>
          </button>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10" style={{ opacity: 1 }}> {/* Force opacity */}
            {navLinks.map((item) => {
              const isActive = currentPage === item.page;
              return (
                <button
                  key={item.label}
                  onClick={() => handleNavigate(item.page)}
                  className={`relative font-bold text-xs uppercase tracking-[0.2em] nav-item py-2 transition-colors flex flex-col items-center ${
                    isActive ? 'text-[#F4C430]' : 'text-white hover:text-[#F4C430]'
                  }`}
                  style={{ opacity: 1 }} // Force opacity
                >
                  <span>{item.label}</span>
                  <div 
                    className={`absolute bottom-0 h-[2px] bg-[#F4C430] transition-all duration-300 ${
                      isActive ? 'w-full' : 'w-0'
                    }`}
                  ></div>
                </button>
              );
            })}
            
            <button 
              onClick={() => handleNavigate('contact')}
              className="bg-[#F4C430] text-[#0D1B2A] px-8 py-3 rounded-sm font-black text-[10px] uppercase tracking-[0.3em] transition-all hover:scale-105 hover:bg-white nav-item leading-none flex items-center justify-center"
              style={{ opacity: 1 }} // Force opacity
            >
              Book Now
            </button>
          </div>

          {/* Hamburger Icon for Mobile */}
          <button 
            className="md:hidden text-[#F4C430] p-2 hover:bg-white/5 rounded-full transition-colors nav-item flex items-center justify-center"
            onClick={toggleMobileMenu}
            aria-label="Toggle menu"
            style={{ opacity: 1 }} // Force opacity
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div 
        ref={mobileMenuRef}
        className="fixed inset-0 z-40 bg-[#0D1B2A] transform translate-x-full md:hidden pt-32 px-10 flex flex-col"
        style={{ display: isMobileMenuOpen ? 'flex' : 'none' }} // Added display control
      >
        <div className="flex flex-col gap-10">
          {navLinks.map((item) => {
            const isActive = currentPage === item.page;
            return (
              <button
                key={item.label}
                onClick={() => handleNavigate(item.page)}
                className={`text-4xl font-black uppercase tracking-tighter text-left mobile-nav-item transition-colors ${
                  isActive ? 'text-[#F4C430]' : 'text-white'
                }`}
                style={{ opacity: 1 }} // Force opacity
              >
                {item.label}
              </button>
            );
          })}
          <div className="h-[1px] bg-white/10 my-2 mobile-nav-item" style={{ opacity: 1 }}></div>
          <button 
            onClick={() => handleNavigate('contact')}
            className="bg-[#F4C430] text-[#0D1B2A] text-xl font-black py-6 rounded-sm uppercase tracking-[0.2em] shadow-xl mobile-nav-item transform active:scale-95 transition-transform"
            style={{ opacity: 1 }} // Force opacity
          >
            Book Your Trip
          </button>
          
          <div className="mt-auto pb-12 space-y-4 mobile-nav-item">
            <p className="text-[#F4C430] text-xs font-bold uppercase tracking-widest">Global Support 24/7</p>
            <p className="text-white text-sm">info@aerologisticstravels.com</p>
            <p className="text-white text-sm">+234 803 000 0000</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;