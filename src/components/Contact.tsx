import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle, Sparkles, Clock } from 'lucide-react';
import { COMPANY_INFO, SERVICES_LIST } from '../data';

interface ContactProps {
  selectedServiceId?: string;
}

export const Contact: React.FC<ContactProps> = ({ selectedServiceId = '' }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: selectedServiceId || '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  React.useEffect(() => {
    if (selectedServiceId) {
      setFormData((prev) => ({ ...prev, service: selectedServiceId }));
    }
  }, [selectedServiceId]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="py-16 sm:py-20 bg-slate-50 border-t border-slate-200/60"
      aria-labelledby="contact-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Sleek Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
          <h3 className="text-xs font-bold text-sky-600 uppercase tracking-widest mb-1.5">
            Contact
          </h3>
          <h2
            id="contact-heading"
            className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight"
          >
            Ready for a Cleaner Space?
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            Contact Still Waters Cleaning Services, LLC to discuss your cleaning needs and request more information.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Business Info Column */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white p-6 sm:p-7 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between h-full">
              <div>
                <h3 className="text-xs font-bold text-sky-600 uppercase tracking-widest mb-4">
                  Business Information
                </h3>

                <div className="space-y-4 text-sm">
                  {/* Phone */}
                  <div className="flex items-start gap-3.5 p-3 rounded-xl bg-slate-50 border border-slate-100">
                    <div className="w-8 h-8 rounded-full bg-white shadow-xs flex items-center justify-center text-sky-600 shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-400">
                        Phone
                      </span>
                      <span className="font-semibold text-slate-800 text-sm">
                        {COMPANY_INFO.phonePlaceholder}
                      </span>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-start gap-3.5 p-3 rounded-xl bg-slate-50 border border-slate-100">
                    <div className="w-8 h-8 rounded-full bg-white shadow-xs flex items-center justify-center text-emerald-600 shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-400">
                        Email
                      </span>
                      <span className="font-semibold text-slate-800 text-sm">
                        {COMPANY_INFO.emailPlaceholder}
                      </span>
                    </div>
                  </div>

                  {/* Service Location */}
                  <div className="flex items-start gap-3.5 p-3 rounded-xl bg-slate-50 border border-slate-100">
                    <div className="w-8 h-8 rounded-full bg-white shadow-xs flex items-center justify-center text-sky-600 shrink-0">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-400">
                        Service Location
                      </span>
                      <span className="font-semibold text-slate-800 text-sm">
                        {COMPANY_INFO.locationDisplay}
                      </span>
                    </div>
                  </div>

                  {/* Operating Hours */}
                  <div className="flex items-start gap-3.5 p-3 rounded-xl bg-slate-50 border border-slate-100">
                    <div className="w-8 h-8 rounded-full bg-white shadow-xs flex items-center justify-center text-teal-600 shrink-0">
                      <Clock className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-400">
                        Hours
                      </span>
                      <span className="font-semibold text-slate-800 text-sm">
                        {COMPANY_INFO.operatingHours}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Quick Note */}
              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                <span>Phone: {COMPANY_INFO.phonePlaceholder}</span>
                <span>Email: {COMPANY_INFO.emailPlaceholder}</span>
              </div>
            </div>
          </div>

          {/* Form Column - Sleek Theme Form */}
          <div className="lg:col-span-7">
            <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-slate-100">
              {submitted ? (
                <div
                  className="py-10 text-center space-y-4"
                  role="status"
                  aria-live="polite"
                >
                  <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                    <CheckCircle className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">
                    Thank You for Reaching Out!
                  </h3>
                  <p className="text-slate-600 max-w-md mx-auto text-sm leading-relaxed">
                    Your quote request has been received. Still Waters Cleaning Services, LLC will connect with you shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: '',
                        email: '',
                        phone: '',
                        service: '',
                        message: '',
                      });
                    }}
                    className="mt-2 px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-lg uppercase tracking-wider transition-colors"
                  >
                    Submit Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" id="quote-request-form">
                  <h3 className="text-xs font-bold text-sky-600 uppercase tracking-widest mb-3">
                    Request a Quote
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1"
                      >
                        Your Name <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your Name"
                        className="w-full p-2.5 sm:p-3 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:bg-white transition-all"
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1"
                      >
                        Email Address <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Add business email"
                        className="w-full p-2.5 sm:p-3 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:bg-white transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Phone */}
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1"
                      >
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="Add phone number"
                        className="w-full p-2.5 sm:p-3 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:bg-white transition-all"
                      />
                    </div>

                    {/* Service Dropdown */}
                    <div>
                      <label
                        htmlFor="service"
                        className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1"
                      >
                        Service <span className="text-rose-500">*</span>
                      </label>
                      <select
                        id="service"
                        name="service"
                        required
                        value={formData.service}
                        onChange={handleChange}
                        className="w-full p-2.5 sm:p-3 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:bg-white transition-all"
                      >
                        <option value="">Select Service</option>
                        {SERVICES_LIST.map((svc) => (
                          <option key={svc.id} value={svc.id}>
                            {svc.title}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Message Textarea */}
                  <div>
                    <label
                      htmlFor="message"
                      className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1"
                    >
                      Message / Space Details
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={3}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Your message (number of rooms, frequency, preferred timing)..."
                      className="w-full p-2.5 sm:p-3 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:bg-white transition-all"
                    />
                  </div>

                  {/* Sleek Dark Submit Button */}
                  <button
                    type="submit"
                    id="submit-quote-btn"
                    className="w-full bg-slate-900 hover:bg-slate-800 active:bg-slate-950 text-white py-3 px-6 rounded-lg font-bold text-xs uppercase tracking-wider shadow-md transition-all flex items-center justify-center gap-2"
                  >
                    <Sparkles className="w-4 h-4 text-sky-400" />
                    <span>Request a Quote</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
