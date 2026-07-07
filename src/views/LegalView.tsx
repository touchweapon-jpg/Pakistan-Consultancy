import React, { useState } from 'react';
import { ShieldCheck, Scale, FileText } from 'lucide-react';

export default function LegalView() {
  const [activeTab, setActiveTab] = useState<'privacy' | 'terms'>('privacy');

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-20 pt-10 space-y-10">
      
      {/* Selector toggle */}
      <div className="text-center space-y-4">
        <div className="flex flex-col sm:inline-flex sm:flex-row p-1.5 bg-slate-100 rounded-xl border border-slate-200 gap-1 sm:gap-0 max-w-full">
          <button
            onClick={() => setActiveTab('privacy')}
            className={`py-2 px-4 sm:px-6 text-xs font-bold uppercase tracking-wider rounded-lg transition-all cursor-pointer text-center ${
              activeTab === 'privacy' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-500 hover:text-slate-950'
            }`}
          >
            Privacy Policy
          </button>
          <button
            onClick={() => setActiveTab('terms')}
            className={`py-2 px-4 sm:px-6 text-xs font-bold uppercase tracking-wider rounded-lg transition-all cursor-pointer text-center ${
              activeTab === 'terms' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-500 hover:text-slate-950'
            }`}
          >
            Terms & Conditions
          </button>
        </div>
      </div>

      {activeTab === 'privacy' ? (
        /* Privacy Policy */
        <div className="bg-white rounded-2xl border border-slate-150 p-6 md:p-8 space-y-6 text-slate-700 text-xs md:text-sm leading-relaxed animate-in fade-in duration-200">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-4">
            <ShieldCheck className="w-6 h-6 text-indigo-600" />
            <h1 className="text-lg font-bold text-slate-950 uppercase tracking-wider">Privacy & Information Safety Guidelines</h1>
          </div>
          
          <p className="font-semibold text-slate-900">Last updated: June 2026</p>

          <p>
            At Vertex Global Solutions, we prioritize the absolute security of your proprietary corporate data and tax details. This privacy policy describes our guidelines for processing information submitted on this portal.
          </p>

          <h3 className="text-sm font-bold text-slate-900 pt-2">1. Information We Collect</h3>
          <p>
            To provide FBR tax filing, SECP incorporation, and custom WeBOC setups, we collect:
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Identifiable information: Full names, CNIC/passport digits, phone listings, and business emails.</li>
            <li>Financial attributes: Tax year bank logs, income statements, asset declarations, and challan records.</li>
            <li>Authentication parameters: Iris IRIS security codes or SECP corporate login passwords (when explicitly provided for representation).</li>
          </ul>

          <h3 className="text-sm font-bold text-slate-900 pt-2">2. How We Secure Your Files</h3>
          <p>
            All submitted tax logs, withholding certs, and identity files are instantly encrypted under ISO 27001 data center rules. They are never sold or shared with any third-party marketing brokers. Access is strictly limited to your designated FCA or legal advisor.
          </p>

          <h3 className="text-sm font-bold text-slate-900 pt-2">3. Retaining Data</h3>
          <p>
            In accordance with Pakistan’s taxation guidelines, client returns and asset schedules are archived in high-security repositories for up to 6 years to assist in defending potential retroactive audit notices.
          </p>
        </div>
      ) : (
        /* Terms of Conditions */
        <div className="bg-white rounded-2xl border border-slate-150 p-6 md:p-8 space-y-6 text-slate-700 text-xs md:text-sm leading-relaxed animate-in fade-in duration-200">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-4">
            <Scale className="w-6 h-6 text-indigo-600" />
            <h1 className="text-lg font-bold text-slate-950 uppercase tracking-wider">Terms of Corporate Representation</h1>
          </div>

          <p className="font-semibold text-slate-900">Last updated: June 2026</p>

          <p>
            By booking a consultation or scheduling tax representation with Vertex Global Solutions, you agree to these corporate terms:
          </p>

          <h3 className="text-sm font-bold text-slate-900 pt-2">1. Accuracy of Client Filings</h3>
          <p>
            You are solely responsible for compiling accurate bank ledgers, wealth items, and custom receipts. We submit filings on the FBR portal based strictly on documents shared by you. Under FBR rules, any willful omission of assets can attract severe statutory audits; we hold zero liability for penalties arising from incomplete disclosures.
          </p>

          <h3 className="text-sm font-bold text-slate-900 pt-2">2. Fee Clearance & Refunds</h3>
          <p>
            Government challan fees (e.g. SECP name reservation, stamp duties, IPO trademark challans) are deposited directly to state treasuries and are non-refundable. Our consulting representation fees are fully transparently specified upfront.
          </p>

          <h3 className="text-sm font-bold text-slate-900 pt-2">3. Legal Jurisdiction</h3>
          <p>
            All consulting arrangements, digital contracts, and representation guidelines are governed exclusively by the laws of the Islamic Republic of Pakistan. Any legal arbitrations are subject to لاہور/کراچی territorial jurisdictions.
          </p>
        </div>
      )}

    </div>
  );
}
