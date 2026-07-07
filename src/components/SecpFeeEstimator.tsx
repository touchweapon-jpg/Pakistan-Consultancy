import React, { useState, useMemo } from 'react';
import { HelpCircle, Landmark, ShieldCheck, TrendingUp, Users } from 'lucide-react';

export default function SecpFeeEstimator() {
  const [companyType, setCompanyType] = useState<'smc' | 'pvtltd'>('pvtltd');
  const [capitalInput, setCapitalInput] = useState<string>('100000');
  const [submissionMode, setSubmissionMode] = useState<'online' | 'physical'>('online');

  const capital = useMemo(() => {
    return parseFloat(capitalInput.replace(/[^0-9]/g, '')) || 0;
  }, [capitalInput]);

  const estimation = useMemo(() => {
    const nameReservation = 200;
    
    // SECP filing fees are progressive
    let filingFee = 0;
    if (submissionMode === 'online') {
      if (capital <= 100000) {
        filingFee = 1000;
      } else if (capital <= 10000000) {
        // Base 1000 + 500 for each additional 100,000 or part thereof
        const additionalChunks = Math.ceil((capital - 100000) / 100000);
        filingFee = 1000 + additionalChunks * 500;
      } else {
        // Higher capital formulas
        const additionalChunks = Math.ceil((capital - 10000000) / 100000);
        filingFee = 50500 + additionalChunks * 250;
      }
    } else {
      // Physical submission is twice as expensive
      if (capital <= 100000) {
        filingFee = 2000;
      } else if (capital <= 10000000) {
        const additionalChunks = Math.ceil((capital - 100000) / 100000);
        filingFee = 2000 + additionalChunks * 1000;
      } else {
        const additionalChunks = Math.ceil((capital - 10000000) / 100000);
        filingFee = 101000 + additionalChunks * 500;
      }
    }

    // Digital Signatures: PKR 1,500 per director
    const directorsCount = companyType === 'smc' ? 1 : 2;
    const digitalSignatureFee = directorsCount * 1500;

    // Provincial Stamp Duty: approx 0.15% of authorized capital (minimum PKR 500)
    const stampDuty = Math.max(500, capital * 0.0015);

    // Form 1, Form 21, Form 29 filings & Miscellaneous Bank charges
    const filingFormsAndBankCharges = 1500;

    const govtTotal = nameReservation + filingFee + digitalSignatureFee + stampDuty + filingFormsAndBankCharges;

    // Professional consultancy support fee (this is how we monetize!)
    const professionalFee = companyType === 'smc' ? 8000 : 10000;
    const projectTotal = govtTotal + professionalFee;

    return {
      capital,
      nameReservation,
      filingFee,
      digitalSignatureFee,
      stampDuty,
      formsFee: filingFormsAndBankCharges,
      govtTotal,
      professionalFee,
      projectTotal,
      directorsCount
    };
  }, [capital, companyType, submissionMode]);

  const formatPKR = (val: number) => {
    return 'PKR ' + Math.round(val).toLocaleString('en-PK');
  };

  const handleCapitalChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawVal = e.target.value.replace(/[^0-9]/g, '');
    setCapitalInput(rawVal);
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-slate-100 overflow-hidden max-w-4xl mx-auto">
      {/* Upper header banner */}
      <div className="bg-slate-950 p-6 md:p-8 text-white relative">
        <div className="flex items-center gap-2 mb-2">
          <span className="bg-emerald-500 text-white text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full tracking-wider">
            SECP e-Services
          </span>
          <span className="text-slate-400 text-xs">Estimated based on Companies Act 2017</span>
        </div>
        <h4 className="text-xl font-bold tracking-tight">SECP Incorporation Fee Estimator</h4>
        <p className="text-slate-300 text-xs mt-1">
          Estimate government filing fees, stamp duties, and digital signature charges instantly by setting your company's proposed Authorized Capital.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 divide-y md:divide-y-0 md:divide-x divide-slate-100">
        {/* Left Input Section */}
        <div className="p-6 md:p-8 md:col-span-5 space-y-6">
          {/* Company Type */}
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <Users className="w-4.5 h-4.5 text-indigo-600" /> Corporate Structure
            </label>
            <div className="grid grid-cols-2 gap-2 bg-slate-50 p-1 rounded-lg border border-slate-200">
              <button
                type="button"
                onClick={() => setCompanyType('smc')}
                className={`py-2 px-3 text-xs font-medium rounded-md transition-all ${
                  companyType === 'smc'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                Single Member (SMC)
              </button>
              <button
                type="button"
                onClick={() => setCompanyType('pvtltd')}
                className={`py-2 px-3 text-xs font-medium rounded-md transition-all ${
                  companyType === 'pvtltd'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                Private Ltd (2+ Dir)
              </button>
            </div>
            <p className="text-[10px] text-slate-400 mt-1">
              {companyType === 'smc'
                ? '*Perfect for individual founders seeking limited liability.'
                : '*Standard structure for startups and co-founded enterprises.'}
            </p>
          </div>

          {/* Capital Slider & Input */}
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <TrendingUp className="w-4.5 h-4.5 text-indigo-600" /> Proposed Authorized Capital
            </label>
            <div className="relative mb-3">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm font-semibold">
                PKR
              </span>
              <input
                type="text"
                value={capital ? capital.toLocaleString('en-US') : ''}
                onChange={handleCapitalChange}
                className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-mono text-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:bg-white transition-all"
                placeholder="100,000"
              />
            </div>
            <input
              type="range"
              min="100000"
              max="5000000"
              step="100000"
              value={capital}
              onChange={(e) => setCapitalInput(e.target.value)}
              className="w-full h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
            />
            <div className="flex justify-between text-[10px] text-slate-400 font-mono mt-1">
              <span>PKR 100K</span>
              <span>PKR 2.5M</span>
              <span>PKR 5M+</span>
            </div>
          </div>

          {/* Portal Filing Mode */}
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
              SECP Submission Mode
            </label>
            <div className="grid grid-cols-2 gap-2 bg-slate-50 p-1 rounded-lg border border-slate-200">
              <button
                type="button"
                onClick={() => setSubmissionMode('online')}
                className={`py-1.5 px-2 text-[11px] font-medium rounded-md transition-all ${
                  submissionMode === 'online'
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                Online Portal (Saves 50%)
              </button>
              <button
                type="button"
                onClick={() => setSubmissionMode('physical')}
                className={`py-1.5 px-2 text-[11px] font-medium rounded-md transition-all ${
                  submissionMode === 'physical'
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                Physical / Hardcopy
              </button>
            </div>
          </div>
        </div>

        {/* Right Output Section */}
        <div className="p-6 md:p-8 md:col-span-7 bg-slate-50/50 space-y-6">
          <h5 className="text-xs font-bold text-slate-800 uppercase tracking-wider">SECP Official Fee Breakdown</h5>

          <div className="space-y-3 bg-white p-5 rounded-xl border border-slate-100 shadow-sm">
            {/* Name Reservation */}
            <div className="flex justify-between text-xs pb-2 border-b border-slate-100">
              <span className="text-slate-500 flex items-center gap-1">
                Name Reservation Fee <HelpCircle className="w-3 h-3 text-slate-400 cursor-help" title="SECP reservation challan" />
              </span>
              <span className="font-mono text-slate-800 font-medium">{formatPKR(estimation.nameReservation)}</span>
            </div>

            {/* SECP Filing fee */}
            <div className="flex justify-between text-xs py-2 border-b border-slate-100">
              <span className="text-slate-500">
                Filing & Registration Fee <span className="text-[10px] text-indigo-600">({submissionMode})</span>
              </span>
              <span className="font-mono text-slate-800 font-medium">{formatPKR(estimation.filingFee)}</span>
            </div>

            {/* Digital signature certificates */}
            <div className="flex justify-between text-xs py-2 border-b border-slate-100">
              <span className="text-slate-500">
                Digital Signatures <span className="text-[10px] text-slate-400">({estimation.directorsCount} Directors)</span>
              </span>
              <span className="font-mono text-slate-800 font-medium">{formatPKR(estimation.digitalSignatureFee)}</span>
            </div>

            {/* Stamp Duty */}
            <div className="flex justify-between text-xs py-2 border-b border-slate-100">
              <span className="text-slate-500">Provincial Capital Stamp Duty</span>
              <span className="font-mono text-slate-800 font-medium">{formatPKR(estimation.stampDuty)}</span>
            </div>

            {/* Forms Filing */}
            <div className="flex justify-between text-xs py-2 border-b border-slate-100">
              <span className="text-slate-500">Corporate Forms Filing (Form 21, 29)</span>
              <span className="font-mono text-slate-800 font-medium">{formatPKR(estimation.formsFee)}</span>
            </div>

            {/* Total Govt */}
            <div className="flex justify-between text-xs pt-3 font-bold text-slate-950 border-t border-dashed border-slate-200">
              <span>Total SECP Official Cost</span>
              <span className="font-mono text-indigo-950 text-sm">{formatPKR(estimation.govtTotal)}</span>
            </div>
          </div>

          {/* Bundle with Consultancy service */}
          <div className="bg-gradient-to-br from-indigo-900 to-slate-900 text-white rounded-xl p-5 shadow-md flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <div className="flex items-center gap-1 text-emerald-400 text-[10px] font-bold uppercase tracking-wider mb-1">
                <ShieldCheck className="w-3.5 h-3.5" /> Handled By Specialists
              </div>
              <h6 className="text-xs font-semibold text-slate-300">Complete Corporate Setup (All Fees + Professional Service)</h6>
              <p className="text-[10px] text-slate-400 mt-0.5">Includes name reservation, filing, SECP credentials, & NTN setup.</p>
            </div>
            <div className="text-right">
              <span className="text-slate-400 text-[10px] block line-through">
                {formatPKR(estimation.projectTotal * 1.15)}
              </span>
              <span className="text-lg font-bold text-white font-mono block">
                {formatPKR(estimation.projectTotal)}
              </span>
              <span className="text-[9px] text-emerald-400 font-medium">No hidden charges</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
