import React from 'react';
import { Clock, Mail, MapPin, Phone, ShieldCheck, Star } from 'lucide-react';
import ContactForm from '../components/ContactForm';

export default function ContactView() {
  const offices = [
    {
      city: 'Lahore (Principal Office)',
      address: '3rd Floor, Executive Heights, Block H-3, Gulberg III, Lahore, Punjab, Pakistan',
      phone: '+92 (42) 3577-1234',
      email: 'lahore@apexcompliance.pk'
    },
    {
      city: 'Karachi (Sindh Operations)',
      address: 'Suite 412, Marine Faisal Building, Shahrah-e-Faisal, Block 6, PECHS, Karachi, Pakistan',
      phone: '+92 (21) 3455-6789',
      email: 'karachi@apexcompliance.pk'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 pt-10 space-y-16">
      
      {/* Title */}
      <div className="text-center space-y-3">
        <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest block">
          Establish Contact
        </span>
        <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight font-sans">
          Schedule Your Free Consultation Call
        </h1>
        <p className="text-slate-500 text-xs md:text-sm max-w-xl mx-auto leading-relaxed">
          Submit your query below or schedule a precise date/time slot. Our senior partners are physically available across Lahore and Karachi for in-person evaluations.
        </p>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Column: Office details, Hours, Map */}
        <div className="lg:col-span-6 space-y-10">
          
          {/* Offices List */}
          <div className="space-y-6">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
              Our Corporate Locations
            </h3>
            
            <div className="grid grid-cols-1 gap-6">
              {offices.map((office, idx) => (
                <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-150 shadow-sm space-y-3 hover:shadow-md transition-all">
                  <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider block">
                    {office.city}
                  </span>
                  
                  <div className="space-y-2 text-xs text-slate-600">
                    <div className="flex gap-2.5">
                      <MapPin className="w-4.5 h-4.5 text-indigo-600 shrink-0 mt-0.5" />
                      <p className="leading-relaxed">{office.address}</p>
                    </div>

                    <div className="flex gap-2.5">
                      <Phone className="w-4.5 h-4.5 text-indigo-600 shrink-0 mt-0.5" />
                      <span className="font-mono font-semibold">{office.phone}</span>
                    </div>

                    <div className="flex gap-2.5">
                      <Mail className="w-4.5 h-4.5 text-indigo-600 shrink-0 mt-0.5" />
                      <span className="font-mono">{office.email}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Business Hours */}
          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-150 space-y-4">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
              <Clock className="w-4.5 h-4.5 text-indigo-600" /> Operational Hours
            </h3>
            <div className="grid grid-cols-2 gap-4 text-xs">
              <div>
                <p className="font-semibold text-slate-700">Monday - Friday</p>
                <p className="text-slate-500">09:00 AM - 06:00 PM</p>
              </div>
              <div>
                <p className="font-semibold text-slate-700">Saturday</p>
                <p className="text-slate-500">10:00 AM - 04:00 PM</p>
              </div>
            </div>
            <div className="pt-2 border-t border-slate-200">
              <p className="text-[10px] text-slate-400">
                *Support portals remain online 24/7 for filing critical emergency FBR ATL notices on Sundays.
              </p>
            </div>
          </div>

          {/* Google Map Mockup */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              Google Maps Location Directory
            </h3>
            <div className="bg-slate-100 rounded-2xl h-60 w-full relative overflow-hidden border border-slate-250 flex flex-col justify-center items-center p-6 text-center">
              {/* Decorative map elements */}
              <div className="absolute inset-0 bg-gradient-to-tr from-slate-100 to-indigo-50/30 opacity-60 pointer-events-none" />
              <MapPin className="w-8 h-8 text-red-500 mb-2 relative z-10 animate-bounce" />
              <h4 className="text-xs font-bold text-slate-800 relative z-10">Google Maps Navigation Offline in Iframe</h4>
              <p className="text-[10px] text-slate-400 max-w-xs mt-1 relative z-10 leading-normal">
                To respect browser sandbox policies, direct live maps are loaded on physical terminals. Navigate via Gulberg III orPECHS Faisal directions comfortably.
              </p>
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noreferrer"
                className="mt-3.5 bg-slate-900 text-white font-bold text-[10px] uppercase tracking-wider px-4 py-2 rounded-lg relative z-10 hover:bg-slate-800 transition-all cursor-pointer"
              >
                Open Google Maps App
              </a>
            </div>
          </div>

        </div>

        {/* Right Column: Embedded Interactive Booking Forms */}
        <div className="lg:col-span-6 lg:sticky lg:top-24">
          <ContactForm />
        </div>

      </div>

    </div>
  );
}
