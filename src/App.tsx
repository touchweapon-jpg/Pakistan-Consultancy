import React, { useState, useEffect } from 'react';
import { Award, ChevronUp, MessageSquare, Phone, Sparkles } from 'lucide-react';
import { PageType } from './types';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomeView from './views/HomeView';
import AboutView from './views/AboutView';
import ServiceDetailView from './views/ServiceDetailView';
import BlogView from './views/BlogView';
import FaqView from './views/FaqView';
import ContactView from './views/ContactView';
import LegalView from './views/LegalView';
import AiChatBot from './components/AiChatBot';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('home');
  const [selectedServiceId, setSelectedServiceId] = useState<string>('income-tax');
  const [selectedPostId, setSelectedPostId] = useState<string>('');
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Scroll depth sensor for Back to Top
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handlePageChange = (page: PageType, param?: string) => {
    setCurrentPage(page);
    if (page === 'service-detail' && param) {
      setSelectedServiceId(param);
    }
    if (page === 'blog-detail' && param) {
      setSelectedPostId(param);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Render active view
  const renderView = () => {
    switch (currentPage) {
      case 'home':
        return <HomeView onPageChange={handlePageChange} />;
      case 'about':
        return <AboutView onPageChange={handlePageChange} />;
      case 'service-detail':
        return (
          <ServiceDetailView
            serviceId={selectedServiceId}
            onPageChange={handlePageChange}
          />
        );
      case 'blog':
        return <BlogView onPageChange={handlePageChange} />;
      case 'blog-detail':
        return <BlogView selectedPostId={selectedPostId} onPageChange={handlePageChange} />;
      case 'faq':
        return <FaqView />;
      case 'contact':
        return <ContactView />;
      case 'privacy':
      case 'terms':
        return <LegalView />;
      default:
        return <HomeView onPageChange={handlePageChange} />;
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col justify-between selection:bg-indigo-600 selection:text-white">
      
      {/* 1. Header Sticky Navbar with dropdown directories */}
      <Navbar currentPage={currentPage} onPageChange={handlePageChange} />

      {/* 2. Main Layout Render Switch */}
      <main className="flex-grow">
        {renderView()}
      </main>

      {/* 3. High-End Multi-Column Footer */}
      <Footer onPageChange={handlePageChange} />

      {/* 4. WhatsApp Floating Interactive Badge */}
      <a
        href="https://wa.me/923001234567?text=Hi%20Vertex%20Global%20Solutions,%20I%20would%20like%20to%20get%20a%20free%20consultation%20for%20my%20business%20compliance."
        target="_blank"
        rel="noreferrer"
        id="whatsapp-badge"
        className="fixed bottom-6 left-6 z-40 bg-emerald-500 hover:bg-emerald-600 text-white p-3.5 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 flex items-center gap-2 group cursor-pointer"
        aria-label="Direct support on WhatsApp"
      >
        <span className="w-2.5 h-2.5 bg-white rounded-full animate-ping absolute -top-0.5 -right-0.5" />
        <MessageSquare className="w-5.5 h-5.5" />
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 font-bold text-xs uppercase tracking-wider block whitespace-nowrap leading-none">
          WhatsApp Advisory
        </span>
      </a>

      {/* 5. Back to Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          id="back-to-top"
          className="fixed bottom-24 right-6 z-40 bg-slate-900 hover:bg-slate-800 text-white p-3 rounded-xl border border-slate-800 shadow-xl transition-all hover:-translate-y-1 cursor-pointer animate-in fade-in zoom-in-75 duration-150"
          aria-label="Back to top of portal"
        >
          <ChevronUp className="w-5 h-5" />
        </button>
      )}

      {/* 6. AI Tax & Regulatory Chat Bot */}
      <AiChatBot />

    </div>
  );
}
