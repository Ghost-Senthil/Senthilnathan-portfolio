import {AlertCircle, CheckCircle2, Mail, MapPin, Phone, Send} from 'lucide-react';
import React, {useEffect, useState} from 'react';
import {CONTACT_INFO} from '../data/portfolioData';

interface ContactSectionProps {
  selectedService: string | null;
}

interface FormState {
  name: string;
  email: string;
  phone: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  selectedService,
}) => {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRecord, setSubmittedRecord] = useState<FormState | null>(null);

  useEffect(() => {
    if (selectedService) {
      setForm((prev) => ({
        ...prev,
        message: `Hi Coding Tiger, I would like to discuss ${selectedService}.`,
      }));
      setSubmittedRecord(null);
      setErrors((prev) => ({...prev, message: undefined}));
    }
  }, [selectedService]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    const digitsOnly = form.phone.replace(/\D/g, '');
    if (digitsOnly.length < 7) {
      nextErrors.phone = 'Please enter a valid phone number (at least 7 digits).';
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = 'Please enter a brief message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    const cleanSubmission: FormState = {
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      message: form.message.trim(),
    };

    try {
      const existing = JSON.parse(
        localStorage.getItem('coding_tiger_inquiries') || '[]',
      );
      const updated = [
        {...cleanSubmission, submittedAt: new Date().toISOString()},
        ...Array.isArray(existing) ? existing : [],
      ].slice(0, 10);
      localStorage.setItem('coding_tiger_inquiries', JSON.stringify(updated));
    } catch {
      // Ignore storage quota errors
    }

    setSubmittedRecord(cleanSubmission);
    setForm({name: '', email: '', phone: '', message: ''});
  };

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({...prev, [field]: value}));
    if (errors[field]) {
      setErrors((prev) => ({...prev, [field]: undefined}));
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-24 scroll-mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Let's Work Together + Contact Details */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-white tracking-tight mb-4 text-balance">
                Let&apos;s Work <span className="text-[#80F04A]">Together.</span>
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                {CONTACT_INFO.intro}
              </p>
            </div>

            <div className="space-y-5">
              <div className="flex items-center gap-4">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[#111827] border border-slate-800 text-[#80F04A] shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-medium text-[#80F04A]">
                    Phone
                  </div>
                  <a
                    href={`tel:${CONTACT_INFO.phone.replace(/\s+/g, '')}`}
                    className="text-base font-medium text-white hover:text-[#80F04A] transition-colors tabular-nums"
                  >
                    {CONTACT_INFO.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[#111827] border border-slate-800 text-[#80F04A] shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-medium text-[#80F04A]">
                    Email
                  </div>
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="text-base font-medium text-white hover:text-[#80F04A] transition-colors break-all"
                  >
                    {CONTACT_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[#111827] border border-slate-800 text-[#80F04A] shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-medium text-[#80F04A]">
                    Country
                  </div>
                  <div className="text-base font-medium text-white">
                    {CONTACT_INFO.country}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form Container */}
          <div className="lg:col-span-7 bg-[#111827] border border-slate-800/90 rounded-2xl p-6 sm:p-8 shadow-xl">
            <h3 className="font-serif-display text-2xl sm:text-3xl font-bold text-white mb-6 text-center sm:text-left">
              Contact <span className="text-[#80F04A]">Me!</span>
            </h3>

            {submittedRecord ? (
              <div
                role="status"
                className="bg-[#0F172A] border border-[#80F04A]/50 rounded-xl p-6 space-y-4"
              >
                <div className="flex items-center gap-3 text-[#80F04A]">
                  <CheckCircle2 className="w-6 h-6 shrink-0" />
                  <h4 className="font-serif-display text-xl font-bold text-white">
                    Message Received
                  </h4>
                </div>
                <p className="text-slate-300 text-sm leading-relaxed">
                  Thank you, <strong className="text-white">{submittedRecord.name}</strong>.
                  Your inquiry has been recorded and a response will be sent to{' '}
                  <strong className="text-white">{submittedRecord.email}</strong>.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmittedRecord(null)}
                  className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-[#80F04A] text-[#020817] text-sm font-semibold hover:bg-[#93f564] transition-colors cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="sr-only">
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      placeholder="Full Name"
                      value={form.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      aria-invalid={Boolean(errors.name)}
                      className={`w-full px-4 py-3 rounded-xl bg-[#020817] border text-white placeholder-slate-400 text-sm focus:outline-none transition-colors ${
                        errors.name
                          ? 'border-red-400 focus:border-red-400'
                          : 'border-slate-800 focus:border-[#80F04A]'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="sr-only">
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      placeholder="Email Address"
                      value={form.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      className={`w-full px-4 py-3 rounded-xl bg-[#020817] border text-white placeholder-slate-400 text-sm focus:outline-none transition-colors ${
                        errors.email
                          ? 'border-red-400 focus:border-red-400'
                          : 'border-slate-800 focus:border-[#80F04A]'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-phone" className="sr-only">
                    Phone Number
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    placeholder="Phone Number"
                    value={form.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    aria-invalid={Boolean(errors.phone)}
                    className={`w-full px-4 py-3 rounded-xl bg-[#020817] border text-white placeholder-slate-400 text-sm focus:outline-none transition-colors ${
                      errors.phone
                        ? 'border-red-400 focus:border-red-400'
                        : 'border-slate-800 focus:border-[#80F04A]'
                    }`}
                  />
                  {errors.phone && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.phone}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-message" className="sr-only">
                    Your Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    placeholder="Your Message"
                    value={form.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    aria-invalid={Boolean(errors.message)}
                    className={`w-full px-4 py-3 rounded-xl bg-[#020817] border text-white placeholder-slate-400 text-sm focus:outline-none transition-colors resize-y ${
                      errors.message
                        ? 'border-red-400 focus:border-red-400'
                        : 'border-slate-800 focus:border-[#80F04A]'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <div className="pt-2 flex justify-center sm:justify-start">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2.5 px-8 py-3 rounded-full bg-[#80F04A] text-[#020817] font-semibold text-sm sm:text-base hover:bg-[#93f564] transition-colors shadow-[0_0_20px_rgba(128,240,74,0.2)] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#80F04A] cursor-pointer"
                  >
                    <span>Send Message</span>
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
