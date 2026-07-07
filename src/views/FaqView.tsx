import React, { useState } from 'react';
import { HelpCircle, Search, ChevronDown, Landmark, Briefcase, FileCheck, ShieldCheck } from 'lucide-react';
import { FAQItem } from '../types';

export default function FaqView() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeFaqIdx, setActiveFaqIdx] = useState<number | null>(null);

  const categories = ['All', 'FBR & Taxation', 'SECP Incorporation', 'WeBOC & Trade', 'Trademarks & SMM'];

  const faqItems: FAQItem[] = [
    {
      category: 'FBR & Taxation',
      question: 'What is the penalty for late filing of Income Tax return in Pakistan?',
      answer: 'Under Section 182 of the Income Tax Ordinance 2001, filing after the official FBR deadline can attract a minimum penalty of PKR 40,000, as well as high surcharge rates. Furthermore, late-filing delays your active taxpayer listing (ATL) activation, making you liable for double withholding tax rates on baking transactions and property sales.'
    },
    {
      category: 'FBR & Taxation',
      question: 'What is the Active Taxpayer List (ATL)?',
      answer: 'The Active Taxpayer List is a database compiled weekly by the Federal Board of Revenue (FBR). Only individuals and entities listed in the ATL are eligible for lower withholding tax rates on transactions. To enter the ATL, you must submit your annual tax return before the deadline. Late filers must pay a surcharge challan (PKR 1,000 for individuals, PKR 10,000 for private companies) to activate their status.'
    },
    {
      category: 'SECP Incorporation',
      question: 'What are the annual filing requirements for an SECP registered company?',
      answer: 'Every private limited company in Pakistan must file annual returns to SECP, including: 1) Form A (annual return summarizing directors, shares, and offices) and 2) Form 29 (declaring the election or change of directors/officers). Additionally, audited financial statements must be uploaded depending on paid-up capital limits.'
    },
    {
      category: 'SECP Incorporation',
      question: 'Can a foreign national register a company with SECP?',
      answer: 'Yes. Foreign nationals can own 100% equity in a Pakistani company under SECP guidelines. The registration process requires additional security clearances, digital visa stamps, and coordination with the Board of Investment (BOI), which our specialized legal division handles end-to-end.'
    },
    {
      category: 'WeBOC & Trade',
      question: 'What is the cost of registering with Lahore Chamber of Commerce (LCCI)?',
      answer: 'LCCI membership cost depends on your company structure. For Sole Proprietor/AOP (Associate Membership), the official fee is approximately PKR 5,000 - 8,000. For SECP Companies (Corporate Membership), the cost is approximately PKR 10,000 - 15,000. These are subject to annual renewals by 31st March.'
    },
    {
      category: 'WeBOC & Trade',
      question: 'How long does a WeBOC license take to get activated?',
      answer: 'After submitting documentation and scheduling biometrics at the designated customs office, FBR Customs typically approves and activates the WeBOC login credentials in 10 to 14 working days, subject to physical verification of the business premises.'
    },
    {
      category: 'Trademarks & SMM',
      question: 'Why is a Trademark Search critical before launching a brand in Pakistan?',
      answer: 'Before applying for trademark protection under IPO Pakistan, a thorough search on the trademark database prevents rejections. If another business already holds a similar name or logo in your designated product class (under Nice Classification), your TM-1 application will be rejected, or you will receive immediate cease-and-desist notices.'
    },
    {
      category: 'Trademarks & SMM',
      question: 'How do paid social media campaigns handle the digital tax in Pakistan?',
      answer: 'In Pakistan, bank transactions for international advertising (Meta, Google, LinkedIn) are subject to provincial sales tax withholding (usually 5%) and a cards tax if paid via personal cards. Our digital division helps configure verified corporate ad accounts to claim withholding tax credits legally and optimize ad budgets.'
    }
  ];

  const filteredFaqs = faqItems.filter((faq) => {
    const matchesCategory = selectedCategory === 'All' || faq.category === selectedCategory;
    const matchesSearch = faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-20 pt-10 space-y-12">
      
      {/* Page Title */}
      <div className="text-center space-y-4">
        <HelpCircle className="w-12 h-12 text-indigo-600 mx-auto" />
        <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight font-sans">
          FBR, SECP, & Trade Regulations FAQ Directory
        </h1>
        <p className="text-slate-500 text-xs md:text-sm max-w-2xl mx-auto leading-relaxed">
          Search our comprehensive index of answers to critical questions on filing income tax, obtaining STRN, registering companies with SECP, and securing custom WeBOC licenses.
        </p>
      </div>

      {/* Category filters & search */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-center bg-slate-50 p-2.5 rounded-xl border border-slate-200">
        <div className="flex flex-wrap gap-1 w-full md:w-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setSelectedCategory(cat);
                setActiveFaqIdx(null);
              }}
              className={`py-1.5 px-3 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                selectedCategory === cat ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-500 hover:text-slate-950 hover:bg-white/50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setActiveFaqIdx(null);
            }}
            placeholder="Search regulations index..."
            className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-xs font-medium focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent transition-all"
          />
        </div>
      </div>

      {/* Expandable Accordion List */}
      {filteredFaqs.length > 0 ? (
        <div className="space-y-4">
          {filteredFaqs.map((faq, idx) => (
            <div
              key={idx}
              className="bg-white rounded-xl border border-slate-150 overflow-hidden shadow-sm hover:shadow-md transition-all"
            >
              <button
                type="button"
                onClick={() => setActiveFaqIdx(activeFaqIdx === idx ? null : idx)}
                className="w-full text-left px-6 py-5 font-bold text-xs md:text-sm text-slate-950 hover:text-indigo-600 flex justify-between items-center transition-all cursor-pointer"
              >
                <span className="pr-4">{faq.question}</span>
                <ChevronDown className={`w-4 h-4 text-slate-400 shrink-0 transition-all ${activeFaqIdx === idx ? 'rotate-180 text-indigo-600' : ''}`} />
              </button>
              
              {activeFaqIdx === idx && (
                <div className="px-6 pb-6 text-slate-600 text-xs md:text-sm leading-relaxed border-t border-slate-50 pt-4 bg-slate-50/50">
                  {faq.answer}
                  <div className="mt-4 flex gap-2 items-center text-[10px] text-slate-400 font-semibold uppercase tracking-wider">
                    <span className="bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded">Category: {faq.category}</span>
                    <span>•</span>
                    <span className="text-slate-400">Validated 2026</span>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-slate-50 rounded-2xl border border-dashed border-slate-250">
          <HelpCircle className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <h3 className="text-sm font-bold text-slate-700">No Answers Matched Your Query</h3>
          <p className="text-slate-500 text-xs mt-1">
            Try adjusting your category search filters or use a simpler word.
          </p>
        </div>
      )}

      {/* Live Support Help Prompt */}
      <div className="bg-gradient-to-br from-slate-900 to-indigo-950 text-white rounded-2xl p-6 md:p-8 space-y-4 text-center">
        <h4 className="text-sm font-bold uppercase tracking-wider">
          Still Have Unresolved Tax Notices or Legal Ambiguities?
        </h4>
        <p className="text-slate-300 text-xs md:text-sm max-w-xl mx-auto leading-relaxed">
          Our team is physically present in Lahore and Karachi to defend clients before commissioners. Reach out to secure immediate support.
        </p>
        <div className="pt-2">
          <a
            href="https://wa.me/923001234567"
            target="_blank"
            rel="noreferrer"
            className="inline-flex bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs uppercase tracking-wider px-6 py-3 rounded-lg shadow-md transition-all cursor-pointer"
          >
            Ask a Specialist on WhatsApp
          </a>
        </div>
      </div>

    </div>
  );
}
