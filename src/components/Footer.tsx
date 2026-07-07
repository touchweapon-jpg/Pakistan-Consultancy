import React, { useState } from 'react';
import { Award, Mail, MapPin, Phone, Send, Sparkles, Clock, ShieldCheck } from 'lucide-react';
import { PageType } from '../types';
import { servicesData } from '../data/services';

interface FooterProps {
  onPageChange: (page: PageType, serviceId?: string) => void;
}

export default function Footer({ onPageChange }: FooterProps) {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setSubscribed(true);
    setNewsletterEmail('');
    setTimeout(() => setSubscribed(false), 5000);
  };

  const navigateTo = (page: PageType, serviceId?: string) => {
    onPageChange(page, serviceId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-white border-t border-slate-900 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-slate-900">
          
          {/* Column 1: Agency brand and newsletter */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => navigateTo('home')}>
              <div className="w-9 h-9 bg-gradient-to-tr from-indigo-600 to-emerald-500 rounded-lg flex items-center justify-center">
                <Award className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="text-xs font-black tracking-wider uppercase block leading-none text-white">
                  Vertex <span className="text-emerald-400">Global Solutions</span>
                </span>
                <span className="text-[8px] text-slate-400 tracking-widest block uppercase font-medium mt-0.5">
                  Compliance & Growth Agency
                </span>
              </div>
            </div>
            
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              We are Pakistan's leading premium corporate consultants, helping individuals, freelancers, and businesses file taxes, incorporate company structures with SECP, register with chambers, and scale internationally with peace of mind.
            </p>

            {/* Newsletter */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-200 uppercase tracking-wider block">
                Weekly Regulatory Alerts
              </span>
              <p className="text-[10px] text-slate-400">
                Get notified on FBR deadline extensions, SECP updates, and trade policies.
              </p>
              
              {subscribed ? (
                <div className="p-2.5 bg-emerald-950/40 border border-emerald-900/50 rounded-lg text-emerald-400 text-xs font-semibold flex items-center gap-1.5 animate-in fade-in">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" /> Subscribed successfully!
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex max-w-md bg-slate-900 rounded-lg overflow-hidden border border-slate-800 focus-within:ring-2 focus-within:ring-indigo-600 focus-within:border-transparent transition-all">
                  <input
                    type="email"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="name@business.com"
                    className="bg-transparent pl-3 pr-2 py-2 text-xs text-white placeholder-slate-500 focus:outline-none w-full"
                    required
                  />
                  <button
                    type="submit"
                    className="bg-indigo-600 hover:bg-indigo-500 px-4 text-white flex items-center justify-center transition-all cursor-pointer shrink-0"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h5 className="text-xs font-bold text-slate-300 uppercase tracking-widest">
              Quick Links
            </h5>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => navigateTo('home')}
                  className="text-xs text-slate-400 hover:text-white transition-all text-left cursor-pointer"
                >
                  Home Portal
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo('about')}
                  className="text-xs text-slate-400 hover:text-white transition-all text-left cursor-pointer"
                >
                  About Agency
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo('blog')}
                  className="text-xs text-slate-400 hover:text-white transition-all text-left cursor-pointer"
                >
                  Tax Blog
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo('faq')}
                  className="text-xs text-slate-400 hover:text-white transition-all text-left cursor-pointer"
                >
                  FBR / SECP FAQ
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo('contact')}
                  className="text-xs text-slate-400 hover:text-white transition-all text-left cursor-pointer"
                >
                  Contact & Maps
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Corporate Services */}
          <div className="lg:col-span-3 space-y-4">
            <h5 className="text-xs font-bold text-slate-300 uppercase tracking-widest">
              Key Services
            </h5>
            <ul className="space-y-2">
              {servicesData.slice(0, 5).map((s) => (
                <li key={s.id}>
                  <button
                    onClick={() => navigateTo('service-detail', s.id)}
                    className="text-xs text-slate-400 hover:text-white transition-all text-left truncate max-w-full cursor-pointer"
                  >
                    {s.title}
                  </button>
                </li>
              ))}
              <li>
                <button
                  onClick={() => navigateTo('service-detail', 'social-media')}
                  className="text-xs text-slate-400 hover:text-white transition-all text-left cursor-pointer"
                >
                  Digital Marketing Consultancy
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Location Contact Info */}
          <div className="lg:col-span-3 space-y-4 text-slate-400">
            <h5 className="text-xs font-bold text-slate-300 uppercase tracking-widest">
              Corporate Office
            </h5>
            
            <div className="space-y-3.5 text-xs">
              <div className="flex gap-2">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <p className="leading-relaxed">
                  3rd Floor, Executive Heights, Gulberg III, Lahore, Punjab, Pakistan
                </p>
              </div>

              <div className="flex gap-2">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div className="font-mono">
                  <a href="tel:+923001234567" className="hover:text-white block">+92 (300) 123-4567</a>
                  <a href="tel:+924235771234" className="hover:text-white block">+92 (42) 3577-1234</a>
                </div>
              </div>

              <div className="flex gap-2">
                <Mail className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <a href="mailto:support@apexcompliance.pk" className="hover:text-white block font-mono">
                  support@apexcompliance.pk
                </a>
              </div>

              <div className="flex gap-2">
                <Clock className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-slate-300">Office Hours:</p>
                  <p className="text-[11px] text-slate-400">Monday - Saturday (09:00 AM - 06:00 PM)</p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Lower copyright bar */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[11px] text-slate-500">
          <div>
            <p>© {new Date().getFullYear()} Vertex Global Solutions. All Rights Reserved.</p>
            <p className="mt-0.5 text-slate-600">Registered Corporate Member under SECP and FBR guidelines.</p>
          </div>
          <div className="flex items-center gap-4 font-semibold">
            <button onClick={() => navigateTo('privacy')} className="hover:text-white cursor-pointer">
              Privacy Policy
            </button>
            <span>•</span>
            <button onClick={() => navigateTo('terms')} className="hover:text-white cursor-pointer">
              Terms & Conditions
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
