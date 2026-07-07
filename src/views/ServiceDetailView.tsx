import React from 'react';
import { Briefcase, Calendar, CheckCircle2, ChevronRight, FileText, Info, HelpCircle, ArrowLeft } from 'lucide-react';
import { PageType, ServiceDetail } from '../types';
import { servicesData } from '../data/services';
import ContactForm from '../components/ContactForm';

interface ServiceDetailViewProps {
  serviceId: string;
  onPageChange: (page: PageType, serviceId?: string) => void;
}

export default function ServiceDetailView({ serviceId, onPageChange }: ServiceDetailViewProps) {
  const service = servicesData.find((s) => s.id === serviceId) || servicesData[0];

  const navigateTo = (page: PageType, id?: string) => {
    onPageChange(page, id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Find other services in the same category or general related ones
  const relatedServices = servicesData.filter((s) => s.id !== service.id).slice(0, 3);

  return (
    <div className="pb-20 pt-8 space-y-16">
      
      {/* Back button and breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
          <button
            onClick={() => navigateTo('home')}
            className="hover:text-indigo-600 cursor-pointer flex items-center gap-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Home Portal
          </button>
          <span>/</span>
          <span className="text-slate-400 capitalize">{service.category}</span>
          <span>/</span>
          <span className="text-slate-800 font-semibold">{service.title}</span>
        </div>
      </div>

      {/* Main Grid: Title & Brief info */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Extensive details */}
          <div className="lg:col-span-7 space-y-10">
            
            {/* Header block */}
            <div className="space-y-4">
              <span className="bg-indigo-50 text-indigo-600 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider inline-block">
                {service.category}
              </span>
              <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                {service.title} in Pakistan
              </h1>
              <p className="text-slate-500 text-sm md:text-base leading-relaxed">
                {service.shortDescription}
              </p>
            </div>

            {/* Overview Section */}
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
                <Info className="w-4.5 h-4.5 text-indigo-600" /> Operational Overview
              </h3>
              <p className="text-slate-600 text-xs md:text-sm leading-relaxed whitespace-pre-line bg-slate-50/50 p-5 rounded-xl border border-slate-100">
                {service.overview}
              </p>
            </div>

            {/* Benefits Checklist */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
                <CheckCircle2 className="w-4.5 h-4.5 text-emerald-500" /> Key Benefits & Regulatory Advantages
              </h3>
              <div className="grid grid-cols-1 gap-3">
                {service.benefits.map((b, idx) => (
                  <div key={idx} className="flex gap-2.5 items-start">
                    <div className="w-5 h-5 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    </div>
                    <p className="text-slate-600 text-xs md:text-sm leading-relaxed">{b}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Step-by-step custom legal process */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
                <FileText className="w-4.5 h-4.5 text-indigo-600" /> Step-by-Step Filing Process
              </h3>
              <div className="space-y-3.5 relative border-l border-slate-200 ml-4 pl-6">
                {service.process.map((step, idx) => (
                  <div key={idx} className="relative space-y-1">
                    <span className="absolute -left-[31px] top-0 w-4 h-4 bg-white border-2 border-indigo-600 rounded-full flex items-center justify-center text-[8px] font-bold text-indigo-600 shrink-0 font-mono">
                      {idx + 1}
                    </span>
                    <p className="text-slate-600 text-xs md:text-sm leading-relaxed">{step}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Required Documents checklist box */}
            <div className="bg-slate-900 text-white rounded-2xl p-6 md:p-8 space-y-4 shadow-xl">
              <h3 className="text-xs font-bold text-emerald-400 uppercase tracking-widest flex items-center gap-2">
                <FileText className="w-4 h-4 text-emerald-400" /> Mandatory Statutory Documentation Checklist
              </h3>
              <p className="text-slate-300 text-xs">
                Please make sure you have scanned copies of these documents ready before submitting your request to prevent government portal rejections.
              </p>
              <div className="grid grid-cols-1 gap-3.5 pt-2">
                {service.requiredDocuments.map((doc, idx) => (
                  <div key={idx} className="flex gap-2.5 items-start">
                    <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full shrink-0 mt-2" />
                    <p className="text-slate-200 text-xs leading-normal">{doc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Timeline block */}
            <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-5 flex gap-3.5">
              <Calendar className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-indigo-950">Official Approval Timeline</h4>
                <p className="text-xs text-indigo-800 leading-normal mt-0.5">
                  {service.timeline}
                </p>
              </div>
            </div>

            {/* Service FAQ Accordion */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
                <HelpCircle className="w-4.5 h-4.5 text-indigo-600" /> Specific FAQs & Guidelines
              </h3>
              <div className="grid grid-cols-1 gap-4">
                {service.faqs.map((faq, idx) => (
                  <div key={idx} className="bg-slate-50 p-5 rounded-xl border border-slate-200">
                    <h4 className="text-xs font-extrabold text-slate-900 mb-1">{faq.question}</h4>
                    <p className="text-slate-600 text-xs leading-relaxed">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Dynamic Form Pre-selected with Service */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
            <ContactForm defaultServiceId={service.id} />
            
            {service.priceEst && (
              <div className="bg-white rounded-xl border border-slate-100 p-5 shadow-sm text-center">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Consultation Package Range</span>
                <p className="text-lg font-black text-slate-900 font-mono mt-1">{service.priceEst}</p>
                <span className="text-[9px] text-slate-400 leading-none block mt-0.5">*Includes all government fee filing structures. No hidden commissions.</span>
              </div>
            )}
          </div>

        </div>
      </section>

      {/* Related Services Segment */}
      <section className="bg-slate-50/50 py-12 border-t border-slate-100 max-w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-6">
            Related Advisory Services
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedServices.map((rs) => (
              <div
                key={rs.id}
                onClick={() => navigateTo('service-detail', rs.id)}
                className="bg-white p-5 rounded-xl border border-slate-150 hover:border-indigo-150 shadow-sm cursor-pointer hover:shadow-md transition-all flex flex-col justify-between group"
              >
                <div>
                  <span className="text-[9px] font-bold text-indigo-600 uppercase tracking-widest block mb-1">
                    {rs.category}
                  </span>
                  <h4 className="text-xs font-bold text-slate-950 group-hover:text-indigo-600 transition-all truncate">
                    {rs.title}
                  </h4>
                  <p className="text-slate-500 text-[11px] leading-relaxed line-clamp-2 mt-1">
                    {rs.shortDescription}
                  </p>
                </div>
                <div className="pt-3 mt-3 border-t border-slate-50 flex items-center justify-between text-[10px] text-indigo-600 font-semibold group-hover:translate-x-1 transition-all">
                  <span>Explore requirements</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
