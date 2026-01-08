import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import InfiniteScroller from './components/InfiniteScroller';
import Services from './components/Services';
import About from './components/About';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import ServiceDetail from './components/ServiceDetail';
import GlobalReach from './components/GlobalReach';
import AviationExcellence from './components/AviationExcellence';
import FAQSection from './components/FAQSection';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import ContactPage from './pages/ContactPage';
import { SERVICES } from './constants';
import { ServiceItem } from './types';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

type Page = 'home' | 'about' | 'services' | 'contact' | 'service-detail';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const mainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initialize components with visible state
    gsap.set(mainRef.current, { opacity: 1 });
    
    // Scroll handling for returns
    if (currentPage === 'home' && !selectedService) {
      const sectionId = localStorage.getItem('returnToSection');
      if (sectionId) {
        const timer = setTimeout(() => {
          const element = document.getElementById(sectionId);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
          }
          localStorage.removeItem('returnToSection');
        }, 300);
        return () => clearTimeout(timer);
      } else {
        window.scrollTo(0, 0);
      }
    } else {
      window.scrollTo(0, 0);
    }
    
    // Simple fade in without hiding initially
    const ctx = gsap.context(() => {
      gsap.fromTo(mainRef.current, 
        { opacity: 0.9 }, // Start almost visible
        { opacity: 1, duration: 0.3, ease: 'linear' }
      );
    }, mainRef);

    return () => ctx.revert();
  }, [currentPage, selectedService]);

  const navigateTo = (page: Page, sectionId?: string) => {
    if (sectionId) {
      localStorage.setItem('returnToSection', sectionId);
    }
    setSelectedService(null);
    setCurrentPage(page);
  };

  const handleSelectService = (service: ServiceItem) => {
    setSelectedService(service);
    setCurrentPage('service-detail');
  };

  const handleBookFlight = () => {
    const flightService = SERVICES.find(s => s.id === 'flights');
    if (flightService) {
      handleSelectService(flightService);
    } else {
      navigateTo('contact');
    }
  };

  const handleExploreServices = () => {
    navigateTo('services');
  };

  const handleNavigateToAbout = () => {
    navigateTo('about');
  };

  const renderPage = () => {
    if (selectedService && currentPage === 'service-detail') {
      return (
        <ServiceDetail 
          service={selectedService} 
          onBack={() => navigateTo('home', 'services')} 
        />
      );
    }

    switch (currentPage) {
      case 'about':
        return <AboutPage onBack={() => navigateTo('home')} />;
      case 'services':
        return <ServicesPage onSelectService={handleSelectService} onBack={() => navigateTo('home')} />;
      case 'contact':
        return <ContactPage onBack={() => navigateTo('home')} />;
      case 'home':
      default:
        return (
          <>
            <Hero 
              onBookFlight={handleBookFlight} 
              onExploreServices={handleExploreServices}
              onNavigateToAbout={handleNavigateToAbout}
            />
            <InfiniteScroller />
            <Services onSelect={handleSelectService} />
            <About onNavigateToAbout={handleNavigateToAbout} />
            <Testimonials />
            
            <GlobalReach />
            <AviationExcellence />

            <FAQSection />
            
            {/* Call to Action Section */}
            <section className="py-20 bg-[#0D1B2A] text-white overflow-hidden relative border-t border-white/5">
              <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                <div className="absolute -top-24 -left-24 w-96 h-96 border-[40px] border-[#F4C430] rounded-full"></div>
                <div className="absolute -bottom-24 -right-24 w-96 h-96 border-[20px] border-[#F4C430] rounded-full"></div>
              </div>
              
              <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
                <h2 className="text-4xl md:text-5xl font-black mb-6 uppercase tracking-tighter" id="cta-title">
                  Plan Your Next <span className="text-[#F4C430]">Journey</span> With Us
                </h2>
                <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto font-light">
                  Whether it's a corporate logistics challenge or a dream pilgrimage, we bridge the gap between where you are and where you need to be.
                </p>
                <button 
                  onClick={() => navigateTo('contact')}
                  className="bg-[#F4C430] text-[#0D1B2A] px-12 py-5 rounded-sm font-black text-xs uppercase tracking-[0.3em] hover:bg-white transition-all transform hover:scale-105 shadow-[0_20px_40px_-15px_rgba(244,196,48,0.4)]"
                >
                  Get Started Now
                </button>
              </div>
            </section>
          </>
        );
    }
  };

  return (
    <div className="relative min-h-screen bg-white">
      <Navbar onNavigate={navigateTo} currentPage={currentPage} />
      <main ref={mainRef} style={{ opacity: 1 }}> {/* Force initial opacity */}
        {renderPage()}
      </main>
      <Footer onNavigate={navigateTo} />
    </div>
  );
};

export default App;