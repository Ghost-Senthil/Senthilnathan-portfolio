import emailjs from '@emailjs/browser';
import {AlertCircle, CheckCircle2, LoaderCircle, Mail, MapPin, Phone, Send} from 'lucide-react';
import React, {useEffect, useState} from 'react';
import {CONTACT_INFO, HERO_PROFILE} from '../data/portfolioData';
import {SocialIcon} from './SkillIcons';

const RECIPIENT_EMAIL = 'chitra102000@gmail.com';

interface ContactSectionProps {
  selectedService: string | null;
}

interface FormState {
  name: string;
  email: string;
  subject: string;
  phone: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  phone?: string;
  message?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  selectedService,
}) => {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    phone: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRecord, setSubmittedRecord] = useState<FormState | null>(null);
  const [sendError, setSendError] = useState('');
  const [isSending, setIsSending] = useState(false);

  useEffect(() => {
    if (selectedService) {
      setForm((prev) => ({
        ...prev,
        message: `Hi S. Senthilnathan, I would like to discuss ${selectedService}.`,
      }));
      setSubmittedRecord(null);
      setErrors((prev) => ({...prev, message: undefined}));
    }
  }, [selectedService]);

  const validate = (values: FormState): FormErrors => {
    const nextErrors: FormErrors = {};
    if (values.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (values.subject.trim().length < 3) {
      nextErrors.subject = 'Please enter a subject (at least 3 characters).';
    }
    const digitsOnly = values.phone.replace(/\D/g, '');
    if (digitsOnly.length < 7) {
      nextErrors.phone = 'Please enter a valid phone number (at least 7 digits).';
    }
    if (values.message.trim().length < 10) {
      nextErrors.message = 'Please enter a brief message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSending) return;

    const submissionForm = new FormData(e.currentTarget);
    const values: FormState = {
      name: String(submissionForm.get('name') || ''),
      email: String(submissionForm.get('email') || ''),
      subject: String(submissionForm.get('subject') || ''),
      phone: String(submissionForm.get('phone') || ''),
      message: String(submissionForm.get('message') || ''),
    };
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSendError('');
    const cleanSubmission: FormState = {
      name: values.name.trim(),
      email: values.email.trim(),
      subject: values.subject.trim(),
      phone: values.phone.trim(),
      message: values.message.trim(),
    };

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    const isPlaceholder = (value: string | undefined) =>
      !value || /^(your_|replace|<)/i.test(value.trim());
    if (isPlaceholder(serviceId) || isPlaceholder(templateId) || isPlaceholder(publicKey)) {
      setSendError(`EmailJS setup is incomplete. Add real Service ID, Template ID, and Public Key values to ${import.meta.env.MODE === 'development' ? '.env.local' : 'your hosting provider’s environment settings'}, restart or redeploy, or email ${RECIPIENT_EMAIL} directly.`);
      return;
    }

    setIsSending(true);
    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          to_email: RECIPIENT_EMAIL,
          visitor_name: cleanSubmission.name,
          visitor_email: cleanSubmission.email,
          subject: cleanSubmission.subject,
          phone: cleanSubmission.phone,
          message: cleanSubmission.message,
          reply_to: cleanSubmission.email,
        },
        {publicKey},
      );
      setSubmittedRecord(cleanSubmission);
      setForm({name: '', email: '', subject: '', phone: '', message: ''});
    } catch (error) {
      console.error('EmailJS send failed:', error);
      setSendError(`We couldn't send your message right now. Please try again in a moment or email ${RECIPIENT_EMAIL} directly.`);
    } finally {
      setIsSending(false);
    }
  };

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({...prev, [field]: value}));
    setSendError('');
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
              <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-[#F5F5F5] tracking-tight mb-4 text-balance">
                Let&apos;s Work <span className="text-[#D4AF37]">Together.</span>
              </h2>
              <p className="text-[#B0B0B0] text-sm sm:text-base leading-relaxed">
                {CONTACT_INFO.intro}
              </p>
            </div>

            <div className="space-y-5">
              <div className="flex items-center gap-4">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[#1A1A1A] border border-[#D4AF37]/20 text-[#D4AF37] shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-medium text-[#D4AF37]">
                    Phone
                  </div>
                  <a
                    href={`tel:${CONTACT_INFO.phone.replace(/\s+/g, '')}`}
                    className="text-base font-medium text-[#F5F5F5] hover:text-[#D4AF37] transition-colors tabular-nums"
                  >
                    {CONTACT_INFO.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[#1A1A1A] border border-[#D4AF37]/20 text-[#D4AF37] shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-medium text-[#D4AF37]">
                    Email
                  </div>
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="text-base font-medium text-[#F5F5F5] hover:text-[#D4AF37] transition-colors break-all"
                  >
                    {CONTACT_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[#1A1A1A] border border-[#D4AF37]/20 text-[#D4AF37] shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-medium text-[#D4AF37]">
                    Country
                  </div>
                  <div className="text-base font-medium text-[#F5F5F5]">
                    {CONTACT_INFO.country}
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D4AF37]">Find me online</h3>
              <div className="flex flex-wrap gap-3">
                {HERO_PROFILE.socials.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${social.name} profile`}
                    title={social.name}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF37]/30 bg-[#1A1A1A] text-[#B0B0B0] transition-all hover:-translate-y-0.5 hover:border-[#D4AF37] hover:text-[#D4AF37] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
                  >
                    <SocialIcon name={social.name} className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form Container */}
          <div className="lg:col-span-7 bg-[#1A1A1A] border border-[#D4AF37]/20/90 rounded-2xl p-6 sm:p-8 shadow-xl">
            <h3 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#F5F5F5] mb-6 text-center sm:text-left">
              Contact <span className="text-[#D4AF37]">Me!</span>
            </h3>

            {submittedRecord ? (
              <div
                role="status"
                className="bg-emerald-950/40 border border-emerald-400/50 rounded-xl p-6 space-y-4"
              >
                <div className="flex items-center gap-3 text-emerald-400">
                  <CheckCircle2 className="w-6 h-6 shrink-0" />
                  <h4 className="font-serif-display text-xl font-bold text-[#F5F5F5]">
                    Message Sent Successfully!
                  </h4>
                </div>
                <p className="text-[#B0B0B0] text-sm leading-relaxed">
                  Thank you, <strong className="text-[#F5F5F5]">{submittedRecord.name}</strong>. Your message was sent successfully. I’ll reply to{' '}
                  <strong className="text-[#F5F5F5]">{submittedRecord.email}</strong> as soon as I can.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmittedRecord(null)}
                  className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-[#D4AF37] text-[#0A0A0A] text-sm font-semibold hover:bg-[#FFD700] transition-colors cursor-pointer"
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
                      name="name"
                      type="text"
                      autoComplete="name"
                      maxLength={100}
                      required
                      placeholder="Full Name"
                      value={form.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      aria-invalid={Boolean(errors.name)}
                      className={`w-full px-4 py-3 rounded-xl bg-[#0A0A0A] border text-[#F5F5F5] placeholder-[#B0B0B0] text-sm focus:outline-none transition-colors ${
                        errors.name
                          ? 'border-red-400 focus:border-red-400'
                          : 'border-[#D4AF37]/20 focus:border-[#D4AF37]'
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
                      name="email"
                      type="email"
                      autoComplete="email"
                      maxLength={254}
                      required
                      placeholder="Email Address"
                      value={form.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      className={`w-full px-4 py-3 rounded-xl bg-[#0A0A0A] border text-[#F5F5F5] placeholder-[#B0B0B0] text-sm focus:outline-none transition-colors ${
                        errors.email
                          ? 'border-red-400 focus:border-red-400'
                          : 'border-[#D4AF37]/20 focus:border-[#D4AF37]'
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
                  <label htmlFor="contact-subject" className="sr-only">
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    maxLength={150}
                    required
                    placeholder="Subject"
                    value={form.subject}
                    onChange={(e) => handleChange('subject', e.target.value)}
                    aria-invalid={Boolean(errors.subject)}
                    className={`w-full px-4 py-3 rounded-xl bg-[#0A0A0A] border text-[#F5F5F5] placeholder-[#B0B0B0] text-sm focus:outline-none transition-colors ${
                      errors.subject
                        ? 'border-red-400 focus:border-red-400'
                        : 'border-[#D4AF37]/20 focus:border-[#D4AF37]'
                    }`}
                  />
                  {errors.subject && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.subject}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-phone" className="sr-only">
                    Phone Number
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    maxLength={32}
                    required
                    placeholder="Phone Number"
                    value={form.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    aria-invalid={Boolean(errors.phone)}
                    className={`w-full px-4 py-3 rounded-xl bg-[#0A0A0A] border text-[#F5F5F5] placeholder-[#B0B0B0] text-sm focus:outline-none transition-colors ${
                      errors.phone
                        ? 'border-red-400 focus:border-red-400'
                        : 'border-[#D4AF37]/20 focus:border-[#D4AF37]'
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
                    name="message"
                    rows={5}
                    maxLength={5000}
                    required
                    placeholder="Your Message"
                    value={form.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    aria-invalid={Boolean(errors.message)}
                    className={`w-full px-4 py-3 rounded-xl bg-[#0A0A0A] border text-[#F5F5F5] placeholder-[#B0B0B0] text-sm focus:outline-none transition-colors resize-y ${
                      errors.message
                        ? 'border-red-400 focus:border-red-400'
                        : 'border-[#D4AF37]/20 focus:border-[#D4AF37]'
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
                    disabled={isSending}
                    aria-busy={isSending}
                    className="inline-flex items-center justify-center gap-2.5 px-8 py-3 rounded-full bg-[#D4AF37] text-[#0A0A0A] font-semibold text-sm sm:text-base hover:bg-[#FFD700] transition-colors shadow-[0_0_20px_rgba(212,175,55,0.2)] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] cursor-pointer"
                  >
                    {isSending ? (
                      <>
                        <LoaderCircle className="w-4 h-4 animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
                {sendError && (
                  <p role="alert" className="flex items-center gap-2 text-sm text-red-400">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{sendError} <a className="underline underline-offset-2" href={`mailto:${RECIPIENT_EMAIL}`}>Email {RECIPIENT_EMAIL}</a></span>
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
