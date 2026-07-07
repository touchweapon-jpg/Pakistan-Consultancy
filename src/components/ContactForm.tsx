import React, { useState } from 'react';
import { Calendar, CheckCircle2, Clock, Mail, MessageSquare, Phone, Send, Sparkles, User } from 'lucide-react';
import { servicesData } from '../data/services';

interface ContactFormProps {
  defaultServiceId?: string;
  onSuccess?: () => void;
}

export default function ContactForm({ defaultServiceId = '', onSuccess }: ContactFormProps) {
  const [formType, setFormType] = useState<'consultation' | 'appointment'>('consultation');
  
  // States for general inquiry
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryEmail, setInquiryEmail] = useState('');
  const [inquiryPhone, setInquiryPhone] = useState('');
  const [inquirySubject, setInquirySubject] = useState('');
  const [inquiryService, setInquiryService] = useState(defaultServiceId || 'income-tax');
  const [inquiryMessage, setInquiryMessage] = useState('');
  
  // States for appointment booking
  const [apptName, setApptName] = useState('');
  const [apptEmail, setApptEmail] = useState('');
  const [apptPhone, setApptPhone] = useState('');
  const [apptCompany, setApptCompany] = useState('');
  const [apptService, setApptService] = useState(defaultServiceId || 'income-tax');
  const [apptDate, setApptDate] = useState('2026-06-30');
  const [apptTime, setApptTime] = useState('11:00');
  const [apptMessage, setApptMessage] = useState('');

  // Statuses
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const validatePhone = (phone: string) => {
    // Basic validation for Pakistani numbers e.g. +923001234567 or 03001234567
    return /^((\+92)|(0092)|(0))?3\d{9}$/.test(phone.replace(/[-\s]/g, ''));
  };

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!inquiryName.trim()) newErrors.inquiryName = 'Full name is required';
    if (!inquiryEmail.trim() || !validateEmail(inquiryEmail)) newErrors.inquiryEmail = 'Valid email is required';
    if (!inquiryPhone.trim() || !validatePhone(inquiryPhone)) newErrors.inquiryPhone = 'Provide a valid Pakistani mobile number (e.g. 03001234567)';
    if (!inquiryMessage.trim()) newErrors.inquiryMessage = 'Please enter a message';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    // Simulate server request
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      if (onSuccess) onSuccess();
      // Reset
      setInquiryName('');
      setInquiryEmail('');
      setInquiryPhone('');
      setInquirySubject('');
      setInquiryMessage('');
    }, 1500);
  };

  const handleApptSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!apptName.trim()) newErrors.apptName = 'Full name is required';
    if (!apptEmail.trim() || !validateEmail(apptEmail)) newErrors.apptEmail = 'Valid email is required';
    if (!apptPhone.trim() || !validatePhone(apptPhone)) newErrors.apptPhone = 'Provide a valid mobile number (e.g. 03001234567)';
    if (!apptDate) newErrors.apptDate = 'Please select a preferred date';
    if (!apptTime) newErrors.apptTime = 'Please select a preferred time';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    // Simulate server request
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      if (onSuccess) onSuccess();
      // Reset
      setApptName('');
      setApptEmail('');
      setApptPhone('');
      setApptCompany('');
      setApptMessage('');
    }, 1500);
  };

  return (
    <div id="booking-section" className="bg-white rounded-2xl border border-slate-100 shadow-xl overflow-hidden max-w-lg mx-auto">
      {/* Tab Selectors */}
      <div className="flex border-b border-slate-100 bg-slate-50 p-1.5">
        <button
          type="button"
          onClick={() => {
            setFormType('consultation');
            setSubmitSuccess(false);
          }}
          className={`flex-1 py-3 text-xs font-semibold uppercase tracking-wider rounded-lg transition-all flex items-center justify-center gap-1.5 ${
            formType === 'consultation'
              ? 'bg-white text-slate-900 shadow-sm'
              : 'text-slate-500 hover:text-slate-900'
          }`}
        >
          <MessageSquare className="w-4 h-4" /> Quick Inquiry
        </button>
        <button
          type="button"
          onClick={() => {
            setFormType('appointment');
            setSubmitSuccess(false);
          }}
          className={`flex-1 py-3 text-xs font-semibold uppercase tracking-wider rounded-lg transition-all flex items-center justify-center gap-1.5 ${
            formType === 'appointment'
              ? 'bg-white text-slate-900 shadow-sm'
              : 'text-slate-500 hover:text-slate-900'
          }`}
        >
          <Calendar className="w-4 h-4" /> Book Appointment
        </button>
      </div>

      {submitSuccess ? (
        <div className="p-8 text-center space-y-4">
          <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto text-emerald-600 mb-2">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h4 className="text-xl font-bold text-slate-900">Request Submitted Successfully</h4>
          <p className="text-slate-600 text-sm max-w-sm mx-auto leading-relaxed">
            Thank you for reaching out to us. A senior partner has been assigned to your case and will call or message you on WhatsApp within <span className="font-semibold text-slate-950">2 business hours</span>.
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => setSubmitSuccess(false)}
              className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 transition-all underline"
            >
              Submit another request
            </button>
          </div>
        </div>
      ) : (
        <div className="p-6 md:p-8">
          <div className="mb-6">
            <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" /> No Consultation Fee
            </span>
            <h4 className="text-lg font-bold text-slate-900 mt-1">
              {formType === 'consultation' ? 'Describe Your Business Goal' : 'Schedule a Video/Voice Call'}
            </h4>
            <p className="text-slate-500 text-xs mt-0.5">
              {formType === 'consultation'
                ? 'Fill out this quick form and our corporate legal team will audit your requirements.'
                : 'Select an available date and time slot to secure a private virtual meeting with our experts.'}
            </p>
          </div>

          {formType === 'consultation' ? (
            /* Inquiry Form */
            <form onSubmit={handleInquirySubmit} className="space-y-4">
              {/* Name */}
              <div>
                <label htmlFor="inq-name" className="block text-xs font-semibold text-slate-500 mb-1">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    id="inq-name"
                    type="text"
                    value={inquiryName}
                    onChange={(e) => setInquiryName(e.target.value)}
                    placeholder="e.g. Kamran Khan"
                    className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:bg-white transition-all"
                  />
                </div>
                {errors.inquiryName && (
                  <p className="text-[10px] text-red-500 mt-0.5">{errors.inquiryName}</p>
                )}
              </div>

              {/* Contact Fields Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="inq-email" className="block text-xs font-semibold text-slate-500 mb-1">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      id="inq-email"
                      type="email"
                      value={inquiryEmail}
                      onChange={(e) => setInquiryEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:bg-white transition-all"
                    />
                  </div>
                  {errors.inquiryEmail && (
                    <p className="text-[10px] text-red-500 mt-0.5">{errors.inquiryEmail}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="inq-phone" className="block text-xs font-semibold text-slate-500 mb-1">
                    Mobile/WhatsApp <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      id="inq-phone"
                      type="tel"
                      value={inquiryPhone}
                      onChange={(e) => setInquiryPhone(e.target.value)}
                      placeholder="e.g. 03001234567"
                      className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:bg-white transition-all"
                    />
                  </div>
                  {errors.inquiryPhone && (
                    <p className="text-[10px] text-red-500 mt-0.5">{errors.inquiryPhone}</p>
                  )}
                </div>
              </div>

              {/* Service Selection */}
              <div>
                <label htmlFor="inq-service" className="block text-xs font-semibold text-slate-500 mb-1">
                  Service Interested In
                </label>
                <select
                  id="inq-service"
                  value={inquiryService}
                  onChange={(e) => setInquiryService(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:bg-white transition-all"
                >
                  {servicesData.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.title}
                    </option>
                  ))}
                </select>
              </div>

              {/* Message */}
              <div>
                <label htmlFor="inq-message" className="block text-xs font-semibold text-slate-500 mb-1">
                  Your Requirements / Case Brief <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="inq-message"
                  value={inquiryMessage}
                  onChange={(e) => setInquiryMessage(e.target.value)}
                  rows={3}
                  placeholder="Tell us about your business, income slabs, or SECP objectives..."
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:bg-white transition-all"
                />
                {errors.inquiryMessage && (
                  <p className="text-[10px] text-red-500 mt-0.5">{errors.inquiryMessage}</p>
                )}
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-slate-900 to-indigo-950 hover:from-slate-800 hover:to-indigo-900 text-white font-semibold text-xs uppercase tracking-wider py-3 rounded-lg shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75"
              >
                {isSubmitting ? 'Processing Request...' : 'Send Free Consultation Request'} <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          ) : (
            /* Appointment Booking Form */
            <form onSubmit={handleApptSubmit} className="space-y-4">
              {/* Name */}
              <div>
                <label htmlFor="app-name" className="block text-xs font-semibold text-slate-500 mb-1">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    id="app-name"
                    type="text"
                    value={apptName}
                    onChange={(e) => setApptName(e.target.value)}
                    placeholder="e.g. Kamran Khan"
                    className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:bg-white transition-all"
                  />
                </div>
                {errors.apptName && (
                  <p className="text-[10px] text-red-500 mt-0.5">{errors.apptName}</p>
                )}
              </div>

              {/* Contact Fields Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="app-email" className="block text-xs font-semibold text-slate-500 mb-1">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      id="app-email"
                      type="email"
                      value={apptEmail}
                      onChange={(e) => setApptEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:bg-white transition-all"
                    />
                  </div>
                  {errors.apptEmail && (
                    <p className="text-[10px] text-red-500 mt-0.5">{errors.apptEmail}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="app-phone" className="block text-xs font-semibold text-slate-500 mb-1">
                    Mobile/WhatsApp <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      id="app-phone"
                      type="tel"
                      value={apptPhone}
                      onChange={(e) => setApptPhone(e.target.value)}
                      placeholder="e.g. 03001234567"
                      className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:bg-white transition-all"
                    />
                  </div>
                  {errors.apptPhone && (
                    <p className="text-[10px] text-red-500 mt-0.5">{errors.apptPhone}</p>
                  )}
                </div>
              </div>

              {/* Date & Time Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="app-date" className="block text-xs font-semibold text-slate-500 mb-1">
                    Preferred Date
                  </label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                    <input
                      id="app-date"
                      type="date"
                      min="2026-06-29"
                      value={apptDate}
                      onChange={(e) => setApptDate(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:bg-white transition-all"
                    />
                  </div>
                  {errors.apptDate && (
                    <p className="text-[10px] text-red-500 mt-0.5">{errors.apptDate}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="app-time" className="block text-xs font-semibold text-slate-500 mb-1">
                    Time Slot
                  </label>
                  <div className="relative">
                    <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                    <select
                      id="app-time"
                      value={apptTime}
                      onChange={(e) => setApptTime(e.target.value)}
                      className="w-full pl-9 pr-2 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:bg-white transition-all"
                    >
                      <option value="09:00">09:00 AM - 10:00 AM</option>
                      <option value="11:00">11:00 AM - 12:00 PM</option>
                      <option value="14:00">02:00 PM - 03:00 PM</option>
                      <option value="16:00">04:00 PM - 05:00 PM</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Service Selection */}
              <div>
                <label htmlFor="app-service" className="block text-xs font-semibold text-slate-500 mb-1">
                  Service Required
                </label>
                <select
                  id="app-service"
                  value={apptService}
                  onChange={(e) => setApptService(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:bg-white transition-all"
                >
                  {servicesData.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.title}
                    </option>
                  ))}
                </select>
              </div>

              {/* Company (Optional) */}
              <div>
                <label htmlFor="app-company" className="block text-xs font-semibold text-slate-500 mb-1">
                  Company / Brand Name <span className="text-slate-400 text-[10px]">(Optional)</span>
                </label>
                <input
                  id="app-company"
                  type="text"
                  value={apptCompany}
                  onChange={(e) => setApptCompany(e.target.value)}
                  placeholder="e.g. Indus Tech Pvt Ltd"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:bg-white transition-all"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-500 hover:to-emerald-600 text-white font-semibold text-xs uppercase tracking-wider py-3 rounded-lg shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75"
              >
                {isSubmitting ? 'Booking Slot...' : 'Schedule Live Meeting'} <Calendar className="w-3.5 h-3.5" />
              </button>
            </form>
          )}
        </div>
      )}
    </div>
  );
}
