import React, { useState } from 'react';
import { Award, Briefcase, ChevronRight, FileCheck, Landmark, ShieldAlert, Sparkles, Star, Users, ArrowUpRight, CheckCircle2, ChevronDown, Check, TrendingUp, HelpCircle, BookOpen } from 'lucide-react';
import { PageType } from '../types';
import { servicesData } from '../data/services';
import { blogPosts } from '../data/blog';
import PakistanTaxCalculator from '../components/PakistanTaxCalculator';
import SecpFeeEstimator from '../components/SecpFeeEstimator';

interface HomeViewProps {
  onPageChange: (page: PageType, serviceId?: string) => void;
}

export default function HomeView({ onPageChange }: HomeViewProps) {
  const [calculatorTab, setCalculatorTab] = useState<'tax' | 'secp'>('tax');
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [heroTab, setHeroTab] = useState<'fbr' | 'secp' | 'weboc' | 'trademark'>('fbr');

  const navigateTo = (page: PageType, serviceId?: string) => {
    onPageChange(page, serviceId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const heroTabDetails = {
    fbr: {
      title: 'FBR Tax Compliance Registry',
      tagline: 'Federal Board of Revenue • Iris Portal',
      badge: 'ATL ACTIVE IN 24H',
      badgeColor: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/20',
      items: [
        { name: 'Income Tax Return (NTN Filing)', status: 'Active (ATL)', desc: 'Secure the lowest withholding tax rates legally' },
        { name: 'STRN & Sales Tax (PRA/SRB)', status: 'Federal/Provincial', desc: 'Integrated retail & service sales ledger' },
        { name: 'Wealth Statement Reconciliation', status: 'Mandatory', desc: 'Secure asset mapping to prevent FBR audit notices' },
      ],
      alert: 'Ensure filing prior to the September 30th deadline to bypass penalties.'
    },
    secp: {
      title: 'SECP Corporate Registry',
      tagline: 'Securities & Exchange Commission of Pakistan',
      badge: 'INCORPORATION 5-7 DAYS',
      badgeColor: 'bg-teal-500/15 text-teal-300 border-teal-500/20',
      items: [
        { name: 'Private Limited & SMC Setup', status: 'Incorporated', desc: 'Official Certificate, Memorandums, & Articles' },
        { name: 'Name Reservation Clearance', status: 'Priority 24h', desc: 'Immediate availability search with SECP index' },
        { name: 'Annual Form A & 29 Filing', status: 'Compliance', desc: 'Director appointments and statutory return updates' },
      ],
      alert: 'Pakistan laws permit 100% foreign direct investment in private limited firms.'
    },
    weboc: {
      title: 'WeBOC Customs & Chamber ID',
      tagline: 'Web Based One Customs Clearing Portal',
      badge: 'PORT ID ACTIVATED',
      badgeColor: 'bg-amber-500/15 text-amber-400 border-amber-500/20',
      items: [
        { name: 'Import / Export Customs Profile', status: 'Ready to Clear', desc: 'Complete login credentials for clearing cargo' },
        { name: 'LCCI & KCCI Chamber Membership', status: 'Corporate Class', desc: 'Official trade council endorsement certification' },
        { name: 'Biometric Customs House Verification', status: 'Expedited', desc: 'Direct booking at Lahore or Karachi custom terminals' },
      ],
      alert: 'Requires business bank maintenance certificate indicating trade.'
    },
    trademark: {
      title: 'Intellectual Property & IPO',
      tagline: 'IPO Pakistan Trademark Registry',
      badge: 'BRAND SECURED',
      badgeColor: 'bg-purple-500/15 text-purple-400 border-purple-500/20',
      items: [
        { name: 'Form TM-1 Mark Protection', status: 'IPO Filed', desc: 'Logo, wordmark, or slogan legal reservation' },
        { name: 'Comprehensive Registry Search', status: 'No Clashes', desc: 'Thorough query of existing brands across classes 1-45' },
        { name: 'Copyright & Patent Guarding', status: 'Registered', desc: 'Securing software codes, blueprints, and designs' },
      ],
      alert: 'Filing a trademark search beforehand prevents high-stakes trademark lawsuits.'
    }
  };

  const stats = [
    { value: '15,000+', label: 'Satisfied Clients', desc: 'Across Pakistan & abroad' },
    { value: '12+', label: 'Years Experience', desc: 'In FBR & SECP filings' },
    { value: '98.7%', label: 'Success Clearance', desc: 'In custom & trade licenses' },
    { value: '25+', label: 'Certified Partners', desc: 'FCAs, Barristers & tax attorneys' }
  ];

  const partners = [
    'Habib Bank Limited', 'Engro Corporation', 'Lucky Cement', 'Systems Limited', 'Daraz Pakistan', 'National Foods'
  ];

  const coreValues = [
    { title: 'Legal Integrity', desc: 'Strict alignment with the Income Tax Ordinance 2001 and Companies Act 2017.', icon: FileCheck },
    { title: 'Absolute Discretion', desc: 'Highly secured client files, data portals, and financial statements.', icon: ShieldAlert },
    { title: 'Expedited Processing', desc: 'Direct digital links with SECP e-services and FBR Iris portal API workflows.', icon: TrendingUp }
  ];

  const industries = [
    { title: 'E-commerce & Amazon Sellers', desc: 'Complete corporate setup, Stripe routing, and foreign tax registrations.' },
    { title: 'IT Exporters & Software Houses', desc: 'Claim 100% remittance compliance and 1% export final tax certificate under FBR.' },
    { title: 'Importers & Exporters', desc: 'Smooth WeBOC setup, Chamber memberships, and customs duty clearance.' },
    { title: 'Real Estate & Builders', desc: 'Provincial sales tax planning and corporate structured joint-venture partnerships.' },
    { title: 'Retailers & Distributors', desc: 'Sales tax STRN registration, POS FBR-linked software setups.' },
    { title: 'SMEs & Tech Startups', desc: 'Seed round equity structuring, employee stock options compliance (ESOP).' }
  ];

  const steps = [
    { phase: '01', title: 'Consultation', desc: 'We review your business model, expected revenue, and regulatory compliance liabilities free of cost.' },
    { phase: '02', title: 'Documentation', desc: 'Our legal and financial division compiles CNICs, lease agreements, and draft Memorandums of Association.' },
    { phase: '03', title: 'Portal Submission', desc: 'We upload your request through SECP e-services, FBR Iris, or custom customs portals securely.' },
    { phase: '04', title: 'Approval Delivery', desc: 'We hand over verified certificates of incorporation, STRN, NTN, or WeBOC licenses.' },
    { phase: '05', title: 'Ongoing Support', desc: 'We manage monthly sales returns, annual filing deadlines, and provide audit support year-round.' }
  ];

  const testimonials = [
    {
      name: 'Salman Ghazi',
      role: 'CEO, Systems Tech Ltd',
      text: 'Vertex Global Solutions handled our transition from a partnership firm into an SECP registered Single Member Company. Their response speed and legal knowledge of FBR export credits saved us millions in withholding tax.',
      rating: 5
    },
    {
      name: 'Sanam Maqbool',
      role: 'Founder, Organic Bloom Co.',
      text: 'As an e-commerce brand selling on Daraz and Shopify, sales tax registration seemed incredibly daunting. They got our STRN and PRA filings sorted in 10 days flat. Fantastic support!',
      rating: 5
    },
    {
      name: 'Yousuf Raza',
      role: 'Managing Partner, Indus Imports',
      text: 'Their WeBOC licensing team is incredibly connected and professional. Our biometric verification and Chamber of Commerce registration were scheduled within a week without any hiccups.',
      rating: 5
    }
  ];

  const previewFaqs = [
    { q: 'What is the deadline for filing annual income tax returns in Pakistan?', a: 'Under the Income Tax Ordinance 2001, the standard deadline for individuals and associations of persons (AOPs) is 30th September of each year. For companies, it is typically 31st December.' },
    { q: 'How long does SECP company registration take?', a: 'With our online portal priority submission, SECP company registration, name reservation, and NTN generation are completed in 5 to 7 business days.' },
    { q: 'Is a bank account maintenance certificate mandatory for WeBOC registration?', a: 'Yes. You must provide a physical, stamped Bank Account Maintenance Certificate from your commercial bank explicitly indicating that the account is under the business name and supports import/export operations.' }
  ];

  return (
    <div className="space-y-24 pb-20">
      
      {/* 1. Hero Section & Stats */}
      <section className="relative bg-[#091517] text-white overflow-hidden pt-12 md:pt-20 pb-28 border-b border-teal-950/40">
        
        {/* Decent and unique compliance background gradient and subtle grid overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_100%_100%_at_50%_-20%,rgba(20,184,166,0.14),rgba(255,255,255,0))] pointer-events-none" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none opacity-40" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-6 md:space-y-8">
              
              <div className="inline-flex items-center gap-1.5 bg-emerald-500/10 border border-emerald-500/20 px-3.5 py-1.5 rounded-full text-emerald-400 text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" /> High-End Corporate Services By Suhail Zulfiqar Siyal
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.1] font-sans">
                Secure Pakistan’s Elite <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-amber-300">Tax & Corporate Registry</span> Status
              </h1>

              <p className="text-slate-300 text-sm md:text-base leading-relaxed max-w-xl">
                We handle the heavy operational friction of SECP incorporations, FBR sales/income tax filing, and trademark clearances. Secure fully compliant, audit-immune status for local firms and foreign partners.
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => navigateTo('contact')}
                  className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-bold text-xs uppercase tracking-wider px-8 py-4 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  Schedule Free Case Audit <ArrowUpRight className="w-4 h-4 text-slate-950" />
                </button>
                <a
                  href="#tax-calculator-section"
                  className="bg-[#0f2427] hover:bg-[#143135] border border-teal-900/40 text-slate-200 hover:text-white font-semibold text-xs uppercase tracking-wider px-8 py-4 rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  Use FBR Tax Calculator
                </a>
              </div>

              {/* Statistics Row */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-6 border-t border-teal-950/40">
                {stats.map((s, idx) => (
                  <div key={idx} className="space-y-1">
                    <span className="text-2xl md:text-3xl font-extrabold text-white block tracking-tight font-mono">{s.value}</span>
                    <span className="text-[11px] font-bold text-emerald-400 uppercase tracking-wider block leading-none">{s.label}</span>
                    <span className="text-[10px] text-slate-400 block leading-tight">{s.desc}</span>
                  </div>
                ))}
              </div>

            </div>

            {/* Right Interactive Mockup/Illustration Column */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md bg-gradient-to-b from-[#102428] to-[#071315] p-5 md:p-6 rounded-2xl border border-teal-500/20 shadow-2xl space-y-5">
                
                {/* Micro Tab bar inside hero */}
                <div className="grid grid-cols-4 gap-1 p-1 bg-slate-950/60 rounded-xl border border-teal-950/40">
                  {(['fbr', 'secp', 'weboc', 'trademark'] as const).map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setHeroTab(tab)}
                      className={`py-1.5 text-[10px] font-bold uppercase rounded-lg transition-all cursor-pointer text-center ${
                        heroTab === tab
                          ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {tab === 'trademark' ? 'TM/IPO' : tab.toUpperCase()}
                    </button>
                  ))}
                </div>

                {/* Simulated registry screen header */}
                <div className="flex justify-between items-center border-b border-teal-950/40 pb-3">
                  <div className="space-y-0.5">
                    <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest block leading-none">
                      {heroTabDetails[heroTab].tagline}
                    </span>
                    <h3 className="text-sm font-bold text-white tracking-tight">{heroTabDetails[heroTab].title}</h3>
                  </div>
                  <span className={`text-[9px] px-2 py-0.5 rounded-full font-bold border ${heroTabDetails[heroTab].badgeColor}`}>
                    {heroTabDetails[heroTab].badge}
                  </span>
                </div>

                {/* Simulated registry list */}
                <div className="space-y-2.5">
                  {heroTabDetails[heroTab].items.map((item, index) => (
                    <div key={index} className="bg-slate-950/45 p-3 rounded-xl border border-teal-950/20 flex justify-between items-start">
                      <div className="space-y-0.5 pr-2">
                        <span className="text-xs font-semibold text-slate-200 block leading-tight">{item.name}</span>
                        <span className="text-[10px] text-slate-400 block leading-snug">{item.desc}</span>
                      </div>
                      <span className="text-[9px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-md font-mono shrink-0">
                        {item.status}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Warning/Regulatory Notice Alert */}
                <div className="bg-amber-500/5 border border-amber-500/15 p-3 rounded-xl flex gap-2.5 items-start">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-[11px] font-bold text-amber-300 leading-none">Regulatory Advisory Alert</h4>
                    <p className="text-[10px] text-slate-300 leading-normal mt-1">
                      {heroTabDetails[heroTab].alert}
                    </p>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. Trusted By Slider/List */}
      <section className="-mt-16 relative z-20">
        <div className="max-w-5xl mx-auto px-4">
          <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-6">
            <p className="text-center text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">
              Trusted by Leading Enterprises & Startups Across Pakistan
            </p>
            <div className="flex flex-wrap justify-center items-center gap-6 md:gap-10 opacity-75">
              {partners.map((p, i) => (
                <div key={i} className="px-4 py-2 border border-slate-50 rounded-lg text-slate-600 font-semibold text-xs uppercase tracking-wide bg-slate-50">
                  {p}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Why Choose Us (Bento Grid Style) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest block">
            Agency Standards
          </span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 font-sans">
            Engineered for Flawless Accuracy and Complete Corporate Compliance
          </h2>
          <p className="text-slate-500 text-sm leading-relaxed">
            In Pakistan's complex FBR and provincial legal landscape, minor typing mistakes lead to severe audit notices. Here is why premium brands secure their compliance exclusively with our agency.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {coreValues.map((v, i) => (
            <div key={i} className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all space-y-4 relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-1.5 h-full bg-indigo-600 group-hover:bg-emerald-500 transition-all" />
              <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center">
                <v.icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">{v.title}</h3>
              <p className="text-slate-500 text-xs leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Core Services Cards */}
      <section className="bg-slate-50/50 py-16 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
            <div className="max-w-2xl space-y-3">
              <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest block">
                Executive Services
              </span>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 font-sans">
                Comprehensive Tax, Corporate & Scaling Services
              </h2>
              <p className="text-slate-500 text-xs md:text-sm">
                From initial Sole Proprietorship setup to monthly income and sales tax filings, trademark defense, and digital outreach management.
              </p>
            </div>
            <button
              onClick={() => navigateTo('contact')}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs uppercase tracking-wider px-5 py-3 rounded-lg flex items-center gap-1 shrink-0 transition-all cursor-pointer"
            >
              Browse All Services <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {servicesData.slice(0, 8).map((s) => (
              <div
                key={s.id}
                onClick={() => navigateTo('service-detail', s.id)}
                className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between cursor-pointer group"
              >
                <div className="space-y-4">
                  <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-lg flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300">
                    <Briefcase className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest block mb-1">
                      {s.category}
                    </span>
                    <h3 className="text-sm font-extrabold text-slate-950 group-hover:text-indigo-600 transition-all truncate">
                      {s.title}
                    </h3>
                  </div>
                  <p className="text-slate-500 text-xs leading-normal line-clamp-3">
                    {s.shortDescription}
                  </p>
                </div>
                
                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-slate-700 group-hover:text-indigo-600">
                  <span>Learn Legal Requirements</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-all" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Live Interactive Tools Section (Tax Calculator / SECP fee estimator) */}
      <section id="tax-calculator-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest block">
            Compliance Sandboxes
          </span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 font-sans">
            Instant Compliance Pricing & Tax Calculators
          </h2>
          <p className="text-slate-500 text-sm">
            We provide absolute pricing transparency. Toggle between our live tax deduction tool and SECP setup cost estimator to budget your business requirements.
          </p>

          {/* Toggle buttons */}
          <div className="flex flex-col sm:inline-flex sm:flex-row p-1.5 bg-slate-100 rounded-xl border border-slate-200 mt-2 gap-1 sm:gap-0 max-w-full">
            <button
              onClick={() => setCalculatorTab('tax')}
              className={`py-2 px-3 sm:px-5 text-[11px] sm:text-xs font-bold uppercase tracking-wider rounded-lg transition-all cursor-pointer text-center ${
                calculatorTab === 'tax' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              FBR Income Tax Estimator
            </button>
            <button
              onClick={() => setCalculatorTab('secp')}
              className={`py-2 px-3 sm:px-5 text-[11px] sm:text-xs font-bold uppercase tracking-wider rounded-lg transition-all cursor-pointer text-center ${
                calculatorTab === 'secp' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              SECP Fee Estimator
            </button>
          </div>
        </div>

        <div className="bg-slate-50/50 p-4 md:p-8 rounded-3xl border border-slate-100">
          {calculatorTab === 'tax' ? <PakistanTaxCalculator /> : <SecpFeeEstimator />}
        </div>
      </section>

      {/* 6. Industries We Serve (Grid Layout) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest block">
            Tailored Industry Solutions
          </span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 font-sans">
            Corporate Expertise Across Diverse Verticals
          </h2>
          <p className="text-slate-500 text-xs md:text-sm">
            Every business sector has specific legal allowances under the FBR code. Here is how we customize our compliance strategies for your niche.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((ind, idx) => (
            <div key={idx} className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm hover:border-indigo-100 transition-all space-y-3">
              <span className="w-7 h-7 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center text-xs font-extrabold font-mono">
                {idx + 1}
              </span>
              <h3 className="text-sm font-extrabold text-slate-900">{ind.title}</h3>
              <p className="text-slate-500 text-xs leading-relaxed">{ind.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Business Registration Process Timeline */}
      <section className="bg-slate-950 text-white py-20 border-y border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
            <span className="text-indigo-400 text-xs font-bold uppercase tracking-widest block">
              The Blueprint to Success
            </span>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white font-sans">
              Our Standard Regulatory Filing Process
            </h2>
            <p className="text-slate-400 text-xs md:text-sm">
              We leverage highly efficient, fully secure legal pipelines to ensure your FBR registrations and SECP incorporation forms bypass structural red-tape.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-8 relative">
            {/* Horizontal timeline bar on desktop */}
            <div className="hidden md:block absolute top-[28px] left-[10%] right-[10%] h-[1px] bg-slate-800 z-0" />
            
            {steps.map((s, i) => (
              <div key={i} className="space-y-4 relative z-10 text-center md:text-left">
                <div className="w-14 h-14 bg-slate-900 border border-slate-800 text-emerald-400 rounded-full flex items-center justify-center font-mono font-bold text-lg mx-auto md:mx-0 shadow-lg shadow-indigo-600/5">
                  {s.phase}
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider">{s.title}</h3>
                  <p className="text-slate-400 text-xs leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Testimonials Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest block">
            Client Success
          </span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 font-sans">
            Endorsed by Top Industry Professionals
          </h2>
          <p className="text-slate-500 text-xs md:text-sm">
            Read how we help remote developers, local industrial factories, and international importers secure FBR approvals and avoid active taxpayer listing blocks.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all space-y-4">
              <div className="flex items-center gap-1 text-amber-500">
                {[...Array(t.rating)].map((_, idx) => (
                  <Star key={idx} className="w-4.5 h-4.5 fill-amber-500" />
                ))}
              </div>
              <p className="text-slate-600 text-xs leading-relaxed italic">
                "{t.text}"
              </p>
              <div className="pt-4 border-t border-slate-50 flex items-center gap-3">
                <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-indigo-600 font-bold text-xs">
                  {t.name[0]}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-950">{t.name}</h4>
                  <span className="text-[10px] text-slate-400">{t.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 9. Latest Blog Articles Previews */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6 mb-12">
          <div className="space-y-2">
            <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest block">
              Tax intelligence
            </span>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 font-sans">
              Latest Regulatory Analysis & Tax Tips
            </h2>
            <p className="text-slate-500 text-xs">
              Stay ahead of FBR deadline extensions, sales tax slabs, and corporate filings with analysis by our certified accountants.
            </p>
          </div>
          <button
            onClick={() => navigateTo('blog')}
            className="bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs uppercase tracking-wider px-5 py-3 rounded-lg flex items-center gap-1 cursor-pointer transition-all shrink-0"
          >
            Read All Articles <BookOpen className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {blogPosts.slice(0, 4).map((post) => (
            <article
              key={post.id}
              onClick={() => navigateTo('blog-detail', post.id)}
              className="bg-white rounded-xl border border-slate-100 overflow-hidden shadow-sm hover:shadow-md transition-all cursor-pointer flex flex-col justify-between group"
            >
              <div className="p-5 space-y-3.5">
                <span className="bg-indigo-50 text-indigo-600 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                  {post.category}
                </span>
                <h3 className="text-xs font-extrabold text-slate-950 group-hover:text-indigo-600 transition-all line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-slate-500 text-[11px] leading-relaxed line-clamp-3">
                  {post.excerpt}
                </p>
              </div>

              <div className="p-5 pt-0 mt-auto border-t border-slate-50 flex items-center justify-between text-[10px] text-slate-400">
                <span>{post.date}</span>
                <span className="font-semibold text-indigo-600 group-hover:translate-x-1 transition-all inline-flex items-center gap-0.5">
                  Read Guide <ChevronRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 10. Direct FAQ Preview Accordion */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center space-y-3 mb-12">
          <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest block">
            FBR & SECP Support
          </span>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900 font-sans">
            Frequently Asked Compliance Questions
          </h2>
          <p className="text-slate-500 text-xs">
            Quickly understand your corporate filing liabilities and tax structures in Pakistan.
          </p>
        </div>

        <div className="space-y-3">
          {previewFaqs.map((faq, idx) => (
            <div key={idx} className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
              <button
                type="button"
                onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                className="w-full text-left px-5 py-4 font-bold text-xs md:text-sm text-slate-900 hover:text-indigo-600 flex justify-between items-center transition-all cursor-pointer"
              >
                <span>{faq.q}</span>
                <ChevronDown className={`w-4 h-4 text-slate-400 shrink-0 transition-all ${activeFaq === idx ? 'rotate-185 text-indigo-600' : ''}`} />
              </button>
              {activeFaq === idx && (
                <div className="px-5 pb-5 text-slate-600 text-xs leading-relaxed border-t border-slate-50 pt-3 bg-slate-50/50">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="text-center mt-6">
          <button
            onClick={() => navigateTo('faq')}
            className="text-xs font-bold text-indigo-600 hover:text-indigo-800 transition-all underline flex items-center justify-center gap-1 mx-auto cursor-pointer"
          >
            View extensive FBR, SECP & Trademark FAQ index <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* 11. Final Call To Action */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-slate-900 to-indigo-950 text-white rounded-3xl p-8 md:p-12 shadow-xl border border-slate-800 relative overflow-hidden">
          
          {/* Accent decoration */}
          <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none">
            <Landmark className="w-96 h-96" />
          </div>

          <div className="relative z-10 max-w-2xl space-y-6">
            <span className="bg-emerald-500/20 text-emerald-400 text-[10px] font-bold uppercase px-3 py-1 rounded-full tracking-wider inline-flex items-center gap-1">
              <Star className="w-3.5 h-3.5 fill-emerald-400" /> Start-of-the-Art Advisory
            </span>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
              Ready to Align Your Business with Pakistan’s Regulatory Laws?
            </h2>
            <p className="text-slate-300 text-xs md:text-sm leading-relaxed">
              Do not leave your FBR filings to chance or deal with unregistered clearing agents. Schedule a free 15-minute diagnostic call with a Senior Tax Advisor and secure your business operations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <button
                onClick={() => navigateTo('contact')}
                className="bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-slate-950 font-bold text-xs uppercase tracking-wider px-8 py-4 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                Book Appointment Online
              </button>
              <a
                href="https://wa.me/923001234567"
                target="_blank"
                rel="noreferrer"
                className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 hover:bg-emerald-500/20 font-semibold text-xs uppercase tracking-wider px-8 py-4 rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                Chat on WhatsApp Now
              </a>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
