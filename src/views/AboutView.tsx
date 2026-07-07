import React from 'react';
import { Award, ShieldCheck, Users, UsersRound, Scale, Landmark, CheckCircle2 } from 'lucide-react';
import { PageType } from '../types';

interface AboutViewProps {
  onPageChange: (page: PageType) => void;
}

export default function AboutView({ onPageChange }: AboutViewProps) {
  const navigateTo = (page: PageType) => {
    onPageChange(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const partners = [
    {
      name: 'M. Kashif Chaudhry, FCA',
      role: 'Senior Managing Partner - Corporate Finance & Taxation',
      desc: 'With over 18 years of post-qualification experience as a Fellow Chartered Accountant (FCA), Kashif specializes in high-value FBR audits, transfer pricing, and cross-border tax structures.',
      edu: 'Fellow Member of the Institute of Chartered Accountants of Pakistan (ICAP)'
    },
    {
      name: 'Barrister Hamza Ali',
      role: 'Head of Corporate Litigation & SECP Services',
      desc: 'Hamza advises tech software houses, venture capital funds, and SMEs on SECP compliance, trademark defense (IPO Pakistan), and mergers. He regularly represents clients before appellate tribunals.',
      edu: 'LL.B (Hons), London School of Economics | Called to the Bar of England & Wales (Lincoln’s Inn)'
    },
    {
      name: 'Sardar Azam Khan',
      role: 'Director - International Trade & Customs (WeBOC)',
      desc: 'Sardar has over 15 years of trade advisory experience. He has guided hundreds of Pakistani manufacturers in securing WeBOC licenses, LCCI recommendations, and bilateral custom trade clearings.',
      edu: 'MBA (Customs Administration & Supply Chain), University of Karachi'
    }
  ];

  const valuePillars = [
    { title: 'Vision', text: 'To be the most trustworthy and client-centric corporate consultancy in Pakistan, enabling local enterprises to scale and integrate into the global digital economy seamlessly.', icon: Landmark },
    { title: 'Mission', text: 'We translate complex tax legislations and corporate rules into simple, actionable steps for founders and freelancers, removing the anxiety of tax filings and audits.', icon: Scale },
    { title: 'Ethics', text: 'We uphold absolute financial accuracy, confidentiality of records under strict ISO 27001 standards, and transparency in government challan structures.', icon: ShieldCheck }
  ];

  return (
    <div className="space-y-24 pb-20 pt-10">
      
      {/* Hero Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest block">
          Corporate Credentials
        </span>
        <h1 className="text-3xl md:text-5xl font-bold text-slate-900 tracking-tight max-w-4xl mx-auto">
          We Safeguard Your Tax Assets and SECP Status So You Can Build Your Business
        </h1>
        <p className="text-slate-500 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
          Established in 2014, Vertex Global Solutions has grown from a specialized tax advisory boutique into Pakistan’s premier, multi-disciplinary corporate consulting firm. 
        </p>
      </section>

      {/* Vision, Mission, Values */}
      <section className="bg-slate-50/50 py-16 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {valuePillars.map((vp, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm space-y-4">
                <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center">
                  <vp.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900">{vp.title}</h3>
                <p className="text-slate-500 text-xs leading-relaxed">{vp.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Partners */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest block">
            Executive Leadership
          </span>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900">
            Guided by Chartered Accountants and Corporate Attorneys
          </h2>
          <p className="text-slate-500 text-xs md:text-sm">
            Our directors hold active professional certifications with ICAP and high appellate bar councils, guaranteeing absolute compliance standards.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {partners.map((partner, idx) => (
            <div key={idx} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-8 flex flex-col justify-between hover:shadow-md transition-all">
              <div className="space-y-4">
                <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center text-lg font-bold font-mono shadow-inner">
                  {partner.name.split(' ')[1] ? partner.name.split(' ')[1][0] : partner.name[0]}
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-slate-900">{partner.name}</h3>
                  <p className="text-[11px] font-bold text-indigo-600 uppercase tracking-wider mt-0.5">{partner.role}</p>
                </div>
                <p className="text-slate-500 text-xs leading-relaxed">
                  {partner.desc}
                </p>
              </div>
              
              <div className="pt-6 mt-6 border-t border-slate-50 text-[10px] text-slate-400 font-medium">
                📚 {partner.edu}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Institutional Affiliations */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <div className="bg-gradient-to-br from-slate-900 to-indigo-950 text-white rounded-3xl p-8 md:p-12 shadow-xl border border-slate-800 space-y-6">
          <Award className="w-12 h-12 text-emerald-400 mx-auto" />
          <h3 className="text-xl md:text-2xl font-bold">Licensed & Certified Practitioner Portal</h3>
          <p className="text-slate-300 text-xs md:text-sm leading-relaxed max-w-2xl mx-auto">
            Vertex Global Solutions is a registered corporate service agent of SECP and actively represented in Karachi, Lahore, and Islamabad Chambers of Commerce. We operate in strict conformity with ICAP legal auditing guides.
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-xs">
            <span className="bg-white/5 border border-white/10 px-3.5 py-1.5 rounded-full flex items-center gap-1.5 font-medium">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> SECP Authorized Intermediary
            </span>
            <span className="bg-white/5 border border-white/10 px-3.5 py-1.5 rounded-full flex items-center gap-1.5 font-medium">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> ICAP Guideline Compliance
            </span>
            <span className="bg-white/5 border border-white/10 px-3.5 py-1.5 rounded-full flex items-center gap-1.5 font-medium">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> IPO Pakistan Licensed Agent
            </span>
          </div>
          <div className="pt-4">
            <button
              onClick={() => navigateTo('contact')}
              className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs uppercase tracking-wider px-6 py-3.5 rounded-xl cursor-pointer transition-all"
            >
              Verify Licensing & Certifications
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
