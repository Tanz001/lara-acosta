import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Loader2, Mail, MapPin, Send, Clock } from 'lucide-react';

const TOPICS = ['Speaking & Media', 'The Known Club', 'Partnerships', 'General'] as const;
type Topic = (typeof TOPICS)[number];

interface FormState {
  name: string;
  email: string;
  company: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export const ContactSection: React.FC = () => {
  const [topic, setTopic] = useState<Topic>('Speaking & Media');
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    company: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const updateField = (key: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const validate = (): boolean => {
    const next: FormErrors = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (form.message.trim().length < 10) {
      next.message = 'Please add a short note (at least 10 characters).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus('loading');

    // TODO: Connect real contact form endpoint / email service (e.g. Resend / Formspree / backend route)
    window.setTimeout(() => {
      setStatus('success');
    }, 750);
  };

  const handleReset = () => {
    setStatus('idle');
    setForm({ name: '', email: '', company: '', message: '' });
    setErrors({});
  };

  return (
    <section id="contact" className="relative bg-[#F3ECE1] py-24 sm:py-32">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-start gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14">
        {/* Left editorial column */}
        <div className="lg:col-span-5">
          <p className="font-mono-data text-[11px] uppercase tracking-[0.16em] text-[#FF5A2C]">
            Contact us
          </p>
          <h2 className="mt-3 font-display text-[clamp(2rem,3.8vw,3.2rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#111111]">
            Have a question? Send a message.
          </h2>
          <p className="mt-4 max-w-md text-[15.5px] leading-relaxed text-[#5C574F]">
            Whether it is speaking, media, a partnership idea, or a quick question about working together — drop a note and the team will get back to you.
          </p>

          <div className="mt-10 space-y-5 border-t border-[#D9CDB8] pt-8 text-[14.5px] text-[#2A2A2D]">
            <div className="flex items-start gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D9CDB8] bg-white text-[#FF5A2C]">
                <Mail className="h-4 w-4" strokeWidth={1.75} />
              </span>
              <div>
                <p className="font-semibold text-[#111111]">Direct email</p>
                <p className="font-mono-data text-xs text-[#5C574F]">
                  hello@theknownclub.com · update email
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D9CDB8] bg-white text-[#FF5A2C]">
                <MapPin className="h-4 w-4" strokeWidth={1.75} />
              </span>
              <div>
                <p className="font-semibold text-[#111111]">Based in</p>
                <p className="text-sm text-[#5C574F]">London, United Kingdom · Working globally</p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D9CDB8] bg-white text-[#FF5A2C]">
                <Clock className="h-4 w-4" strokeWidth={1.75} />
              </span>
              <div>
                <p className="font-semibold text-[#111111]">Typical reply</p>
                <p className="text-sm text-[#5C574F]">1–2 business days (Mon–Fri, GMT)</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right white message form card */}
        <div className="surface-card-light p-7 sm:p-10 lg:col-span-7">
          {status === 'success' ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="flex min-h-[380px] flex-col items-center justify-center text-center"
              role="status"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#FF5A2C] text-white shadow-[0_14px_30px_-8px_rgba(255,90,44,0.45)]">
                <Check className="h-8 w-8" strokeWidth={2.5} />
              </div>
              <h3 className="mt-6 font-display text-3xl font-bold tracking-[-0.03em] text-[#111111]">
                Message sent.
              </h3>
              <p className="mt-2.5 max-w-md text-[15px] leading-relaxed text-[#5C574F]">
                Thanks, <strong className="text-[#111111]">{form.name}</strong>. We logged your{' '}
                <strong className="text-[#111111]">{topic}</strong> enquiry and this demo confirmation is ready to connect to your real inbox provider.
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="mt-7 rounded-full border border-[#D9CDB8] bg-[#FBF8F3] px-6 py-3 text-sm font-semibold text-[#111111] transition-colors hover:border-[#111111]"
              >
                Send another message
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              {/* Interactive enquiry topic selector */}
              <div>
                <p className="font-mono-data text-[10.5px] uppercase tracking-[0.12em] text-[#5C574F]">
                  What is this about?
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {TOPICS.map((item) => {
                    const active = topic === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setTopic(item)}
                        className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                          active
                            ? 'bg-[#111111] text-white shadow-sm'
                            : 'bg-[#F3ECE1] text-[#2A2A2D] hover:bg-[#E8DCC8]'
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Name & Email row */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-semibold text-[#111111]"
                  >
                    Full name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => updateField('name', e.target.value)}
                    placeholder="Alex Morgan"
                    autoComplete="name"
                    aria-invalid={Boolean(errors.name)}
                    className="w-full rounded-2xl border border-[#D9CDB8] bg-[#FBF8F3] px-4 py-3.5 text-[15px] text-[#111111] placeholder:text-[#5C574F]/60 focus:border-[#FF5A2C] focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs font-medium text-[#C83718]" role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-semibold text-[#111111]"
                  >
                    Email address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    placeholder="alex@company.com"
                    autoComplete="email"
                    aria-invalid={Boolean(errors.email)}
                    className="w-full rounded-2xl border border-[#D9CDB8] bg-[#FBF8F3] px-4 py-3.5 text-[15px] text-[#111111] placeholder:text-[#5C574F]/60 focus:border-[#FF5A2C] focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs font-medium text-[#C83718]" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              {/* Optional Company / LinkedIn URL */}
              <div>
                <label
                  htmlFor="contact-company"
                  className="mb-1.5 block text-xs font-semibold text-[#111111]"
                >
                  Company or LinkedIn URL{' '}
                  <span className="font-normal text-[#5C574F]">(optional)</span>
                </label>
                <input
                  id="contact-company"
                  type="text"
                  value={form.company}
                  onChange={(e) => updateField('company', e.target.value)}
                  placeholder="linkedin.com/in/yourname"
                  className="w-full rounded-2xl border border-[#D9CDB8] bg-[#FBF8F3] px-4 py-3.5 text-[15px] text-[#111111] placeholder:text-[#5C574F]/60 focus:border-[#FF5A2C] focus:outline-none"
                />
              </div>

              {/* Message */}
              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label
                    htmlFor="contact-message"
                    className="text-xs font-semibold text-[#111111]"
                  >
                    Your message
                  </label>
                  <span className="font-mono-data text-[10.5px] text-[#5C574F]">
                    {form.message.length}/1000
                  </span>
                </div>
                <textarea
                  id="contact-message"
                  rows={5}
                  maxLength={1000}
                  value={form.message}
                  onChange={(e) => updateField('message', e.target.value)}
                  placeholder="Tell us a bit about what you are building and how we can help."
                  aria-invalid={Boolean(errors.message)}
                  className="w-full resize-none rounded-2xl border border-[#D9CDB8] bg-[#FBF8F3] px-4 py-3.5 text-[15px] leading-relaxed text-[#111111] placeholder:text-[#5C574F]/60 focus:border-[#FF5A2C] focus:outline-none"
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs font-medium text-[#C83718]" role="alert">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="flex flex-col items-start justify-between gap-4 pt-1 sm:flex-row sm:items-center">
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  data-cursor="Send"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FF5A2C] px-8 py-4 text-[15px] font-semibold text-white shadow-[0_14px_30px_-10px_rgba(255,90,44,0.5)] transition-colors hover:bg-[#E4573D] disabled:opacity-70 sm:w-auto"
                >
                  {status === 'loading' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send className="h-4 w-4" strokeWidth={1.75} />
                    </>
                  )}
                </button>
                <p className="font-mono-data text-[10px] text-[#5C574F]">
                  TODO: connect email endpoint · No spam
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
