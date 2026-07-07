import React, { useState, useMemo } from 'react';
import { Calculator, Info, Landmark, Percent, Receipt, Wallet } from 'lucide-react';

export default function PakistanTaxCalculator() {
  const [incomeType, setIncomeType] = useState<'salaried' | 'business'>('salaried');
  const [inputValue, setInputValue] = useState<string>('120000');
  const [period, setPeriod] = useState<'monthly' | 'yearly'>('monthly');
  const [deductions, setDeductions] = useState<string>('0');

  // Parse numerical values safely
  const grossIncome = useMemo(() => {
    const num = parseFloat(inputValue.replace(/,/g, '')) || 0;
    return period === 'monthly' ? num * 12 : num;
  }, [inputValue, period]);

  const taxWithholding = useMemo(() => {
    return parseFloat(deductions.replace(/,/g, '')) || 0;
  }, [deductions]);

  // Tax calculation under FBR Finance Act
  const calculationResult = useMemo(() => {
    const taxableIncome = Math.max(0, grossIncome);
    let annualTax = 0;
    let slabDetails = '';
    let ratePercent = 0;

    if (incomeType === 'salaried') {
      // Salaried Slabs
      if (taxableIncome <= 600000) {
        annualTax = 0;
        slabDetails = 'Income up to PKR 600,000 is tax-free.';
        ratePercent = 0;
      } else if (taxableIncome <= 1200000) {
        const excess = taxableIncome - 600000;
        annualTax = excess * 0.05;
        slabDetails = '5% of the amount exceeding PKR 600,000';
        ratePercent = 5;
      } else if (taxableIncome <= 2200000) {
        const excess = taxableIncome - 1200000;
        annualTax = 30000 + excess * 0.15;
        slabDetails = 'PKR 30,000 + 15% of the amount exceeding PKR 1,200,000';
        ratePercent = 15;
      } else if (taxableIncome <= 3200000) {
        const excess = taxableIncome - 2200000;
        annualTax = 180000 + excess * 0.25;
        slabDetails = 'PKR 180,000 + 25% of the amount exceeding PKR 2,200,000';
        ratePercent = 25;
      } else if (taxableIncome <= 4100000) {
        const excess = taxableIncome - 3200000;
        annualTax = 430000 + excess * 0.30;
        slabDetails = 'PKR 430,000 + 30% of the amount exceeding PKR 3,200,000';
        ratePercent = 30;
      } else {
        const excess = taxableIncome - 4100000;
        annualTax = 700000 + excess * 0.35;
        slabDetails = 'PKR 700,000 + 35% of the amount exceeding PKR 4,100,000';
        ratePercent = 35;
      }
    } else {
      // Business Slabs
      if (taxableIncome <= 600000) {
        annualTax = 0;
        slabDetails = 'Income up to PKR 600,000 is tax-free.';
        ratePercent = 0;
      } else if (taxableIncome <= 1200000) {
        const excess = taxableIncome - 600000;
        annualTax = excess * 0.15;
        slabDetails = '15% of the amount exceeding PKR 600,000';
        ratePercent = 15;
      } else if (taxableIncome <= 1600000) {
        const excess = taxableIncome - 1200000;
        annualTax = 90000 + excess * 0.20;
        slabDetails = 'PKR 90,000 + 20% of the amount exceeding PKR 1,200,000';
        ratePercent = 20;
      } else if (taxableIncome <= 3200000) {
        const excess = taxableIncome - 1600000;
        annualTax = 170000 + excess * 0.30;
        slabDetails = 'PKR 170,000 + 30% of the amount exceeding PKR 1,600,000';
        ratePercent = 30;
      } else if (taxableIncome <= 5600000) {
        const excess = taxableIncome - 3200000;
        annualTax = 650000 + excess * 0.40;
        slabDetails = 'PKR 650,000 + 40% of the amount exceeding PKR 3,200,000';
        ratePercent = 40;
      } else {
        const excess = taxableIncome - 5600000;
        annualTax = 1610000 + excess * 0.45;
        slabDetails = 'PKR 1,610,000 + 45% of the amount exceeding PKR 5,600,000';
        ratePercent = 45;
      }
    }

    // Deduct withholding tax credits
    const finalTaxLiability = Math.max(0, annualTax - taxWithholding);
    const netAnnualIncome = grossIncome - finalTaxLiability;

    return {
      annualGross: grossIncome,
      annualTax,
      withholdingCredit: taxWithholding,
      annualFinalTax: finalTaxLiability,
      annualNet: netAnnualIncome,

      monthlyGross: grossIncome / 12,
      monthlyTax: finalTaxLiability / 12,
      monthlyNet: netAnnualIncome / 12,

      effectiveRate: grossIncome > 0 ? (finalTaxLiability / grossIncome) * 100 : 0,
      slabDetails,
      ratePercent
    };
  }, [grossIncome, incomeType, taxWithholding]);

  const formatPKR = (val: number) => {
    return 'PKR ' + Math.round(val).toLocaleString('en-PK');
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>, setter: (s: string) => void) => {
    const rawVal = e.target.value.replace(/[^0-9.]/g, '');
    setter(rawVal);
  };

  return (
    <div id="tax-calculator" className="bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden max-w-4xl mx-auto">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 to-indigo-950 p-6 md:p-8 text-white relative">
        <div className="absolute right-6 top-6 opacity-10">
          <Calculator className="w-24 h-24" />
        </div>
        <div className="flex items-center gap-3 mb-2">
          <span className="bg-emerald-500/20 text-emerald-400 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider flex items-center gap-1">
            <Percent className="w-3.5 h-3.5" /> Latest Slabs (Tax Year 2025/2026)
          </span>
        </div>
        <h3 className="text-2xl font-bold tracking-tight">FBR Income Tax Estimator</h3>
        <p className="text-slate-300 text-sm mt-1 max-w-xl">
          Instantly calculate your monthly tax deductions, annual liability, and net take-home salary based on the Federal Board of Revenue regulations.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 divide-y md:divide-y-0 md:divide-x divide-slate-100">
        {/* Left Column: Inputs */}
        <div className="p-6 md:p-8 md:col-span-5 space-y-6">
          {/* Income Type */}
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
              Income Source Category
            </label>
            <div className="grid grid-cols-2 gap-2 bg-slate-50 p-1 rounded-lg border border-slate-200">
              <button
                type="button"
                onClick={() => setIncomeType('salaried')}
                className={`py-2 px-3 text-xs font-medium rounded-md transition-all ${
                  incomeType === 'salaried'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                Salaried Person
              </button>
              <button
                type="button"
                onClick={() => setIncomeType('business')}
                className={`py-2 px-3 text-xs font-medium rounded-md transition-all ${
                  incomeType === 'business'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                Business/Individual
              </button>
            </div>
            <p className="text-[10px] text-slate-400 mt-1">
              *Salaried requires at least 75% of income to be from employment.
            </p>
          </div>

          {/* Income Value */}
          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Base Income Amount
              </label>
              <div className="flex gap-2 bg-slate-100 p-0.5 rounded-md text-[10px]">
                <button
                  type="button"
                  onClick={() => setPeriod('monthly')}
                  className={`px-2 py-0.5 rounded ${
                    period === 'monthly' ? 'bg-white text-slate-900 shadow-sm font-semibold' : 'text-slate-500'
                  }`}
                >
                  Monthly
                </button>
                <button
                  type="button"
                  onClick={() => setPeriod('yearly')}
                  className={`px-2 py-0.5 rounded ${
                    period === 'yearly' ? 'bg-white text-slate-900 shadow-sm font-semibold' : 'text-slate-500'
                  }`}
                >
                  Yearly
                </button>
              </div>
            </div>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm font-semibold">
                PKR
              </span>
              <input
                type="text"
                value={inputValue ? parseFloat(inputValue).toLocaleString('en-US') : ''}
                onChange={(e) => handleInputChange(e, setInputValue)}
                placeholder="0"
                className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-mono text-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:bg-white transition-all"
              />
            </div>
          </div>

          {/* Deductions / Tax Paid */}
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1 flex items-center gap-1">
              Withholding Tax Paid <span className="text-[10px] text-slate-400">(Annual)</span>
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm font-semibold">
                PKR
              </span>
              <input
                type="text"
                value={deductions ? parseFloat(deductions).toLocaleString('en-US') : ''}
                onChange={(e) => handleInputChange(e, setDeductions)}
                placeholder="e.g. mobile tax, vehicle tax"
                className="w-full pl-12 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-mono text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:bg-white transition-all"
              />
            </div>
            <p className="text-[10px] text-slate-400 mt-1">
              Tax already deducted on telecom bills, cash withdrawals, or utilities can be adjusted.
            </p>
          </div>

          {/* Prompt warning */}
          <div className="p-3 bg-amber-50 rounded-lg border border-amber-100 flex gap-2">
            <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <p className="text-[10px] text-amber-800 leading-relaxed">
              This tax calculator provides estimations based on public FBR tax schedules. Actual tax filings are subject to specific credits, asset schedules, and final adjustments. Contact our consultants for a binding tax evaluation.
            </p>
          </div>
        </div>

        {/* Right Column: Calculations & Slabs */}
        <div className="p-6 md:p-8 md:col-span-7 bg-slate-50/50 space-y-6">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Calculation Breakdown</h4>
            {calculationResult.ratePercent > 0 && (
              <span className="bg-indigo-100 text-indigo-800 text-[10px] font-bold px-2 py-0.5 rounded-full">
                Slab Rate: {calculationResult.ratePercent}%
              </span>
            )}
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100">
              <div className="flex items-center gap-2 mb-1">
                <Receipt className="w-4 h-4 text-slate-400" />
                <span className="text-xs text-slate-400 font-medium">Monthly Tax</span>
              </div>
              <p className="text-xl font-bold text-slate-900 font-mono">
                {formatPKR(calculationResult.monthlyTax)}
              </p>
              <span className="text-[10px] text-slate-400">
                Effective: {calculationResult.effectiveRate.toFixed(1)}%
              </span>
            </div>

            <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100">
              <div className="flex items-center gap-2 mb-1">
                <Wallet className="w-4 h-4 text-emerald-500" />
                <span className="text-xs text-slate-400 font-medium">Monthly Net Income</span>
              </div>
              <p className="text-xl font-bold text-emerald-600 font-mono">
                {formatPKR(calculationResult.monthlyNet)}
              </p>
              <span className="text-[10px] text-slate-400">Take-Home salary</span>
            </div>
          </div>

          {/* Deep Breakdown */}
          <div className="space-y-2 bg-white p-4 rounded-xl shadow-sm border border-slate-100">
            <div className="flex justify-between items-center pb-2 border-b border-slate-100 text-xs">
              <span className="text-slate-500">Gross Monthly Salary</span>
              <span className="font-semibold text-slate-800 font-mono">{formatPKR(calculationResult.monthlyGross)}</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-slate-100 text-xs">
              <span className="text-slate-500">Annual Taxable Income</span>
              <span className="font-semibold text-slate-800 font-mono">{formatPKR(calculationResult.annualGross)}</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-slate-100 text-xs">
              <span className="text-slate-500">Annual Gross Tax</span>
              <span className="font-semibold text-slate-800 font-mono">{formatPKR(calculationResult.annualTax)}</span>
            </div>
            {calculationResult.withholdingCredit > 0 && (
              <div className="flex justify-between items-center py-2 border-b border-slate-100 text-xs text-emerald-600">
                <span>Withholding Tax Paid Credit (-)</span>
                <span className="font-semibold font-mono">{formatPKR(calculationResult.withholdingCredit)}</span>
              </div>
            )}
            <div className="flex justify-between items-center pt-2 text-xs font-bold">
              <span className="text-slate-800">Final Annual Tax Payable</span>
              <span className="text-indigo-900 font-mono">{formatPKR(calculationResult.annualFinalTax)}</span>
            </div>
          </div>

          {/* Slab Context */}
          <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-4 flex gap-3">
            <Landmark className="w-5 h-5 text-indigo-700 shrink-0 mt-0.5" />
            <div>
              <h5 className="text-xs font-bold text-indigo-950">FBR Slabs Allocation Formula</h5>
              <p className="text-xs text-indigo-800 leading-relaxed mt-0.5">
                {calculationResult.slabDetails}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
