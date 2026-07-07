import React, { useState } from 'react';
import { BookOpen, Briefcase, FileText, HelpCircle, Mail, Menu, Search, Sparkles, X, ChevronDown, Award } from 'lucide-react';
import { PageType } from '../types';
import { servicesData } from '../data/services';

interface NavbarProps {
  currentPage: PageType;
  onPageChange: (page: PageType, serviceId?: string) => void;
}

export default function Navbar({ currentPage, onPageChange }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const navigateTo = (page: PageType, serviceId?: string) => {
    onPageChange(page, serviceId);
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
    setSearchOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    
    // Simple heuristic search on our services
    const query = searchQuery.toLowerCase();
    const matchedService = servicesData.find(
      (s) => s.title.toLowerCase().includes(query) || s.shortDescription.toLowerCase().includes(query)
    );

    if (matchedService) {
      navigateTo('service-detail', matchedService.id);
    } else if (query.includes('tax') || query.includes('fbr')) {
      navigateTo('service-detail', 'income-tax');
    } else if (query.includes('secp') || query.includes('company') || query.includes('register')) {
      navigateTo('service-detail', 'company-registration');
    } else if (query.includes('blog') || query.includes('article') || query.includes('news')) {
      navigateTo('blog');
    } else {
      navigateTo('faq');
    }
    setSearchQuery('');
    setSearchOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-slate-900/95 backdrop-blur-md border-b border-slate-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Brand Strategist Section */}
          <div className="flex-shrink-0 flex items-center cursor-pointer gap-2.5" onClick={() => navigateTo('home')}>
            <div className="w-10 h-10 bg-gradient-to-tr from-indigo-600 to-emerald-500 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-600/10">
              <Award className="w-5.5 h-5.5 text-white" />
            </div>
            <div>
              <span className="text-sm font-black tracking-tight uppercase block leading-none text-white">
                Vertex <span className="text-emerald-400">Global Solutions</span>
              </span>
              <span className="text-[9px] text-slate-400 tracking-widest block uppercase font-medium mt-0.5">
                Compliance & Growth Agency
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            <button
              onClick={() => navigateTo('home')}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                currentPage === 'home' ? 'text-emerald-400 bg-white/5' : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              Home
            </button>
            <button
              onClick={() => navigateTo('about')}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                currentPage === 'about' ? 'text-emerald-400 bg-white/5' : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              About Agency
            </button>

            {/* Interactive Dropdown for Services */}
            <div className="relative">
              <button
                onClick={() => setServicesDropdownOpen(!servicesDropdownOpen)}
                onMouseEnter={() => setServicesDropdownOpen(true)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all flex items-center gap-1 cursor-pointer ${
                  currentPage === 'services' || currentPage === 'service-detail'
                    ? 'text-emerald-400 bg-white/5'
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                Services <ChevronDown className="w-3.5 h-3.5" />
              </button>

              {servicesDropdownOpen && (
                <div 
                  className="absolute left-0 mt-1 w-72 bg-slate-950 border border-slate-800 rounded-xl shadow-2xl p-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150"
                  onMouseLeave={() => setServicesDropdownOpen(false)}
                >
                  <div className="px-3.5 py-2.5 border-b border-slate-800 mb-1">
                    <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest block">
                      Core Operations
                    </span>
                    <span className="text-slate-400 text-[10px]">FBR, SECP, and Growth services</span>
                  </div>
                  <div className="grid grid-cols-1 divide-y divide-slate-900">
                    {servicesData.map((s) => (
                      <button
                        key={s.id}
                        onClick={() => navigateTo('service-detail', s.id)}
                        className="w-full text-left px-3.5 py-2 text-xs hover:bg-white/5 text-slate-300 hover:text-emerald-400 rounded-lg transition-all flex items-center justify-between group cursor-pointer"
                      >
                        <div>
                          <span className="font-semibold block text-slate-200 group-hover:text-white">{s.title}</span>
                          <span className="text-[10px] text-slate-400 block truncate max-w-[200px]">{s.category}</span>
                        </div>
                        <Briefcase className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-all text-emerald-400 shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={() => navigateTo('blog')}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                currentPage === 'blog' || currentPage === 'blog-detail' ? 'text-emerald-400 bg-white/5' : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              Tax Blog
            </button>

            <button
              onClick={() => navigateTo('faq')}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                currentPage === 'faq' ? 'text-emerald-400 bg-white/5' : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              FAQ
            </button>

            <button
              onClick={() => navigateTo('contact')}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                currentPage === 'contact' ? 'text-emerald-400 bg-white/5' : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              Contact Us
            </button>
          </nav>

          {/* Search and CTAs */}
          <div className="hidden lg:flex items-center space-x-4">
            {/* Live Search */}
            <div className="relative">
              {searchOpen ? (
                <form onSubmit={handleSearchSubmit} className="flex items-center bg-slate-950 border border-slate-700 rounded-lg overflow-hidden animate-in zoom-in-95 duration-100">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search SECP, FBR, or TM..."
                    className="bg-transparent pl-3 pr-8 py-1.5 text-xs text-white focus:outline-none w-48 font-medium"
                    autoFocus
                  />
                  <button type="submit" className="absolute right-2 text-slate-400 hover:text-emerald-400">
                    <Search className="w-3.5 h-3.5" />
                  </button>
                </form>
              ) : (
                <button
                  onClick={() => setSearchOpen(true)}
                  className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-white/5 cursor-pointer"
                >
                  <Search className="w-4.5 h-4.5" />
                </button>
              )}
            </div>

            {/* Action CTA Button */}
            <button
              onClick={() => navigateTo('contact')}
              className="bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-slate-950 font-bold text-xs uppercase tracking-wider px-5 py-3 rounded-lg shadow-md transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-slate-950" /> Free Consultation
            </button>
          </div>

          {/* Mobile Hamburguer / Single Clean Menu Control */}
          <div className="flex lg:hidden items-center">
            {/* Menu Trigger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2.5 rounded-full border border-slate-800 bg-slate-950 shadow-md shadow-slate-950/40 transition-all cursor-pointer ${
                mobileMenuOpen ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' : 'text-slate-300 hover:text-white hover:bg-slate-900'
              }`}
              title="Toggle Menu"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile/Tablet Drawer menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-slate-950 border-b border-slate-800 px-4 pt-4 pb-6 space-y-3 animate-in slide-in-from-top duration-200">
          
          {/* Integrated Search Bar inside the Menu */}
          <div className="px-1 pb-2">
            <form onSubmit={handleSearchSubmit} className="relative flex items-center bg-slate-900 border border-slate-800 rounded-lg overflow-hidden focus-within:border-emerald-500/50 transition-all">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search services (e.g. NTN, SECP)..."
                className="bg-transparent pl-3 pr-10 py-2.5 text-xs text-white focus:outline-none w-full font-medium"
              />
              <button type="submit" className="absolute right-3 text-slate-400 hover:text-emerald-400 cursor-pointer">
                <Search className="w-4 h-4" />
              </button>
            </form>
          </div>

          <button
            onClick={() => navigateTo('home')}
            className={`w-full text-left px-4 py-3 rounded-lg text-sm font-semibold transition-all ${
              currentPage === 'home' ? 'text-emerald-400 bg-white/5' : 'text-slate-300 hover:text-white hover:bg-white/5'
            }`}
          >
            Home
          </button>
          <button
            onClick={() => navigateTo('about')}
            className={`w-full text-left px-4 py-3 rounded-lg text-sm font-semibold transition-all ${
              currentPage === 'about' ? 'text-emerald-400 bg-white/5' : 'text-slate-300 hover:text-white hover:bg-white/5'
            }`}
          >
            About Agency
          </button>

          {/* Mobile Services expandable list */}
          <div className="px-4 py-2 border-l-2 border-slate-800 ml-2 space-y-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">
              Our Services
            </span>
            {servicesData.map((s) => (
              <button
                key={s.id}
                onClick={() => navigateTo('service-detail', s.id)}
                className="w-full text-left py-2 text-xs text-slate-300 hover:text-emerald-400 block transition-all"
              >
                • {s.title}
              </button>
            ))}
          </div>

          <button
            onClick={() => navigateTo('blog')}
            className={`w-full text-left px-4 py-3 rounded-lg text-sm font-semibold transition-all ${
              currentPage === 'blog' || currentPage === 'blog-detail' ? 'text-emerald-400 bg-white/5' : 'text-slate-300 hover:text-white hover:bg-white/5'
            }`}
          >
            Tax Blog & Guides
          </button>
          <button
            onClick={() => navigateTo('faq')}
            className={`w-full text-left px-4 py-3 rounded-lg text-sm font-semibold transition-all ${
              currentPage === 'faq' ? 'text-emerald-400 bg-white/5' : 'text-slate-300 hover:text-white hover:bg-white/5'
            }`}
          >
            FAQ
          </button>
          <button
            onClick={() => navigateTo('contact')}
            className={`w-full text-left px-4 py-3 rounded-lg text-sm font-semibold transition-all ${
              currentPage === 'contact' ? 'text-emerald-400 bg-white/5' : 'text-slate-300 hover:text-white hover:bg-white/5'
            }`}
          >
            Contact Us
          </button>

          {/* Action Button on mobile */}
          <div className="pt-4 px-4 flex flex-col gap-3">
            <button
              onClick={() => navigateTo('contact')}
              className="w-full bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-slate-950 text-center font-bold text-xs uppercase tracking-widest py-3 rounded-lg shadow-md transition-all block"
            >
              Get Free Consultation
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
