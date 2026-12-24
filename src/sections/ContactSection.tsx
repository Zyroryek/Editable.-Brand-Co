import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
} from 'lucide-react';
import { BRAND, CONTACT_SERVICES_OPTIONS, SERVICES } from '../data/content';

interface ContactSectionProps {
  prefilledService: string;
}

interface FormData {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  service?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[+\d\s()-]{7,20}$/;

/**
 * High-prominence Apple Keynote Enquiry centerpiece.
 * No prices listed — interactive 4-service selector invites customers to request custom pricing.
 */
export function ContactSection({ prefilledService }: ContactSectionProps) {
  const [form, setForm] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    service: SERVICES[0].title,
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedLinks, setSubmittedLinks] = useState<{
    whatsappUrl: string;
    mailtoUrl: string;
  } | null>(null);

  useEffect(() => {
    if (prefilledService) {
      setForm((prev) => ({ ...prev, service: prefilledService }));
      setSubmittedLinks(null);
    }
  }, [prefilledService]);

  const validate = (data: FormData): FormErrors => {
    const next: FormErrors = {};
    if (data.name.trim().length < 2) {
      next.name = 'Enter your name.';
    }
    if (!EMAIL_REGEX.test(data.email.trim())) {
      next.email = 'Enter a valid email address.';
    }
    if (data.phone.trim() && !PHONE_REGEX.test(data.phone.trim())) {
      next.phone = 'Enter a valid phone number.';
    }
    if (!data.service) {
      next.service = 'Select a service.';
    }
    if (data.message.trim().length < 8) {
      next.message = 'Share a short note about your requirement (8+ characters).';
    }
    return next;
  };

  const buildOutboundLinks = (data: FormData) => {
    const lines = [
      `Hello Editable Creative Studio,`,
      ``,
      `I would like to enquire about pricing and timeline:`,
      `Service: ${data.service}`,
      `Name: ${data.name.trim()}`,
      `Email: ${data.email.trim()}`,
      data.phone.trim() ? `Phone: ${data.phone.trim()}` : null,
      ``,
      `Requirement:`,
      data.message.trim(),
    ]
      .filter(Boolean)
      .join('\n');

    const whatsappUrl = `https://wa.me/${BRAND.phoneRaw}?text=${encodeURIComponent(lines)}`;
    const subject = `[Pricing Enquiry] ${data.service} — ${data.name.trim()}`;
    const mailtoUrl = `mailto:${BRAND.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(lines)}`;

    return { whatsappUrl, mailtoUrl };
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    const links = buildOutboundLinks(form);

    window.setTimeout(() => {
      setSubmitting(false);
      setSubmittedLinks(links);

      const anchor = document.createElement('a');
      anchor.href = links.whatsappUrl;
      anchor.target = '_blank';
      anchor.rel = 'noopener noreferrer';
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);
    }, 350);
  };

  const inputBase =
    'w-full rounded-lg sm:rounded-xl border border-white/15 bg-white/[0.04] px-3 sm:px-4 py-2 sm:py-3 text-[13px] sm:text-[15px] text-white placeholder:text-white/35 transition-all duration-200 focus:border-[#2997FF] focus:bg-white/[0.07] focus:ring-3 focus:ring-[#2997FF]/25 focus:outline-none min-h-[40px] sm:min-h-[48px]';

  return (
    <section
      id="contact"
      className="relative bg-[#000000] text-[#F5F5F7] py-11 sm:py-28 lg:py-36 overflow-hidden border-t border-white/10"
    >
      {/* Subtle Apple Keynote Crown Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[420px] opacity-30 blur-3xl"
        style={{
          background:
            'radial-gradient(ellipse at 50% 0%, rgba(0,113,227,0.55) 0%, rgba(243,112,33,0.25) 45%, transparent 75%)',
        }}
      />

      <div className="site-container relative z-10">
        {/* Prominent Centered Enquiry Header */}
        <div className="text-center max-w-3xl mx-auto mb-7 sm:mb-16">
          <p className="apple-eyebrow text-[#F37021] mb-2 sm:mb-3">Project Enquiry &amp; Custom Pricing</p>
          <h2 className="apple-hero-title apple-titanium-text">
            Ask for a custom quote.
          </h2>
          <p className="mt-2.5 sm:mt-4 text-[13px] sm:text-xl text-[#A1A1A6] tracking-[-0.012em]">
            Select your service, share your goals, and get tailored pricing within 1 business day.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 lg:gap-6 items-stretch">
          {/* Left Flagship Direct Studio Consultation Tile */}
          <div className="lg:col-span-5 apple-pro-tile p-4 sm:p-9 flex flex-col justify-between gap-5 sm:gap-8">
            <div className="space-y-4 sm:space-y-6">
              <div>
                <p className="text-[11px] sm:text-xs font-semibold text-[#2997FF]">Direct Studio Line</p>
                <h3 className="font-display text-xl sm:text-[28px] font-semibold tracking-[-0.028em] text-white mt-1 sm:mt-1.5 leading-tight">
                  Talk directly with our team.
                </h3>
              </div>

              <div className="space-y-2.5 sm:space-y-4">
                <a
                  href={`https://wa.me/${BRAND.phoneRaw}?text=${encodeURIComponent(
                    'Hello Editable Creative Studio, I would like to enquire about your services and pricing.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-[#0071E3] hover:bg-[#0077ED] text-white transition-colors"
                >
                  <div className="flex items-center gap-2.5 sm:gap-3.5 min-w-0">
                    <span className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/15 flex items-center justify-center shrink-0">
                      <MessageSquare className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </span>
                    <div className="min-w-0">
                      <span className="block text-[10px] sm:text-[11px] text-white/80">Instant WhatsApp Enquiry</span>
                      <span className="block font-display text-[14.5px] sm:text-lg font-semibold tabular-nums truncate">
                        {BRAND.phoneDisplay}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <a
                  href={BRAND.phoneHref}
                  className="group flex items-center gap-2.5 sm:gap-3.5 p-2.5 sm:p-3.5 rounded-xl sm:rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 transition-colors"
                >
                  <span className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/10 text-white flex items-center justify-center shrink-0">
                    <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </span>
                  <div className="min-w-0">
                    <span className="block text-[10.5px] sm:text-xs text-[#8E8E93]">Primary Phone Call</span>
                    <span className="block text-[13.5px] sm:text-[15px] font-medium text-white tabular-nums">
                      {BRAND.phoneDisplay}
                    </span>
                  </div>
                </a>

                <a
                  href={BRAND.secondaryPhoneHref}
                  className="group flex items-center gap-2.5 sm:gap-3.5 p-2.5 sm:p-3.5 rounded-xl sm:rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 transition-colors"
                >
                  <span className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/10 text-white/80 flex items-center justify-center shrink-0">
                    <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </span>
                  <div className="min-w-0">
                    <span className="block text-[10.5px] sm:text-xs text-[#8E8E93]">Secondary Phone Call</span>
                    <span className="block text-[13.5px] sm:text-[15px] font-medium text-white/90 tabular-nums">
                      {BRAND.secondaryPhoneDisplay}
                    </span>
                  </div>
                </a>

                <a
                  href={`mailto:${BRAND.email}`}
                  className="group flex items-center gap-2.5 sm:gap-3.5 p-2.5 sm:p-3.5 rounded-xl sm:rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 transition-colors"
                >
                  <span className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/10 text-white/80 flex items-center justify-center shrink-0">
                    <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </span>
                  <div className="min-w-0">
                    <span className="block text-[10.5px] sm:text-xs text-[#8E8E93]">Email Enquiry</span>
                    <span className="block text-[12.5px] sm:text-[14px] font-medium text-white/90 truncate">
                      {BRAND.email}
                    </span>
                  </div>
                </a>

                <div className="flex items-center gap-2.5 sm:gap-3.5 px-2.5 sm:px-3.5 py-1.5 sm:py-2">
                  <span className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/[0.06] text-white/80 flex items-center justify-center shrink-0">
                    <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </span>
                  <div className="min-w-0">
                    <span className="block text-[10.5px] sm:text-xs text-[#8E8E93]">Studio Location</span>
                    <span className="block text-[12.5px] sm:text-sm font-medium text-white">
                      {BRAND.locationShort}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 sm:gap-3.5 px-2.5 sm:px-3.5 py-1.5 sm:py-2">
                  <span className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/[0.06] text-white/80 flex items-center justify-center shrink-0">
                    <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </span>
                  <div className="min-w-0">
                    <span className="block text-[10.5px] sm:text-xs text-[#8E8E93]">Pricing Turnaround</span>
                    <span className="block text-[12.5px] sm:text-sm font-medium text-white">
                      {BRAND.responseNote}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-3.5 sm:pt-5 border-t border-white/10 flex items-center justify-between text-[11px] sm:text-xs text-[#8E8E93]">
              <span>10+ Happy Customers</span>
              <span>India &amp; Global</span>
            </div>
          </div>

          {/* Right Flagship Interactive Enquiry Form Tile */}
          <div className="lg:col-span-7 apple-pro-tile p-4 sm:p-9 lg:p-10">
            {submittedLinks ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="h-full flex flex-col justify-center py-6 space-y-6"
                role="status"
                aria-live="polite"
              >
                <div className="w-12 h-12 rounded-full bg-[#0071E3] text-white flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6" />
                </div>

                <div>
                  <p className="text-xs font-semibold text-[#2997FF]">Enquiry Ready</p>
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-white mt-1.5">
                    Your quote request is prepared.
                  </h3>
                  <p className="mt-2 text-sm text-[#A1A1A6]">
                    Continue on WhatsApp or Email below to receive custom pricing.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                  <a
                    href={submittedLinks.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="apple-btn-primary w-full sm:w-auto"
                  >
                    <MessageSquare className="w-4 h-4 shrink-0" />
                    <span>Open WhatsApp Quote</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" />
                  </a>

                  <a
                    href={submittedLinks.mailtoUrl}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 text-white hover:bg-white/10 text-[15px] font-medium px-6 min-h-[46px] transition-colors whitespace-nowrap w-full sm:w-auto"
                  >
                    <Mail className="w-4 h-4 shrink-0" />
                    <span>Send via Email</span>
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() => setSubmittedLinks(null)}
                  className="self-start text-xs text-[#8E8E93] hover:text-white underline underline-offset-4 py-1"
                >
                  Edit enquiry
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-3.5 sm:space-y-5">
                {/* Interactive 4-Service Quick Selector Tiles */}
                <div>
                  <span className="block text-[11px] sm:text-xs font-medium text-[#A1A1A6] mb-2 sm:mb-2.5">
                    Select Service for Pricing *
                  </span>
                  <div className="grid grid-cols-2 gap-2 sm:gap-2.5">
                    {SERVICES.map((srv) => {
                      const active = form.service === srv.title;
                      return (
                        <button
                          key={srv.id}
                          type="button"
                          onClick={() => {
                            setForm({ ...form, service: srv.title });
                            if (errors.service) setErrors({ ...errors, service: undefined });
                          }}
                          className={`px-2.5 sm:px-4 py-2 sm:py-3 rounded-lg sm:rounded-xl border text-left transition-all flex items-center justify-between gap-1.5 sm:gap-2 min-h-[38px] sm:min-h-[46px] ${
                            active
                              ? 'bg-white text-[#111113] border-white font-semibold'
                              : 'bg-white/[0.03] text-white/85 border-white/12 hover:bg-white/[0.08] hover:border-white/25'
                          }`}
                        >
                          <span className="text-[11.5px] sm:text-sm leading-tight sm:leading-snug">{srv.title}</span>
                          {active && <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#0071E3] shrink-0" />}
                        </button>
                      );
                    })}
                  </div>

                  {/* Secondary Topic Selector (Internship / Multiple Services) */}
                  <div className="mt-2 sm:mt-2.5">
                    <select
                      id="contact-service"
                      name="service"
                      aria-label="Other enquiry topic"
                      value={form.service}
                      onChange={(e) => setForm({ ...form, service: e.target.value })}
                      className={`${inputBase} text-[12.5px] sm:text-sm`}
                    >
                      {CONTACT_SERVICES_OPTIONS.map((opt) => (
                        <option key={opt} value={opt} className="bg-[#141416] text-white">
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[11px] sm:text-xs font-medium text-[#A1A1A6] mb-1 sm:mb-1.5"
                    >
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Full name"
                      value={form.name}
                      onChange={(e) => {
                        setForm({ ...form, name: e.target.value });
                        if (errors.name) setErrors({ ...errors, name: undefined });
                      }}
                      aria-invalid={Boolean(errors.name)}
                      className={inputBase}
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-[#FF7A2F]">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[11px] sm:text-xs font-medium text-[#A1A1A6] mb-1 sm:mb-1.5"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="you@company.com"
                      value={form.email}
                      onChange={(e) => {
                        setForm({ ...form, email: e.target.value });
                        if (errors.email) setErrors({ ...errors, email: undefined });
                      }}
                      aria-invalid={Boolean(errors.email)}
                      className={inputBase}
                    />
                    {errors.email && (
                      <p className="mt-1 text-[11px] sm:text-xs text-[#FF7A2F]">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-[11px] sm:text-xs font-medium text-[#A1A1A6] mb-1 sm:mb-1.5"
                  >
                    Phone / WhatsApp (Optional)
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="+91 ..."
                    value={form.phone}
                    onChange={(e) => {
                      setForm({ ...form, phone: e.target.value });
                      if (errors.phone) setErrors({ ...errors, phone: undefined });
                    }}
                    aria-invalid={Boolean(errors.phone)}
                    className={inputBase}
                  />
                  {errors.phone && (
                    <p className="mt-1 text-[11px] sm:text-xs text-[#FF7A2F]">{errors.phone}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[11px] sm:text-xs font-medium text-[#A1A1A6] mb-1 sm:mb-1.5"
                  >
                    Project Requirement *
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={3}
                    required
                    placeholder="Briefly describe what you need and ask for pricing..."
                    value={form.message}
                    onChange={(e) => {
                      setForm({ ...form, message: e.target.value });
                      if (errors.message) setErrors({ ...errors, message: undefined });
                    }}
                    aria-invalid={Boolean(errors.message)}
                    className={`${inputBase} resize-y min-h-[84px] sm:min-h-[104px]`}
                  />
                  {errors.message && (
                    <p className="mt-1 text-[11px] sm:text-xs text-[#FF7A2F]">{errors.message}</p>
                  )}
                </div>

                <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="apple-btn-primary w-full sm:w-auto disabled:opacity-60"
                  >
                    <span>{submitting ? 'Preparing quote...' : 'Request Pricing via WhatsApp'}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                  </button>
                  <p className="text-[11px] sm:text-xs text-[#8E8E93] text-center sm:text-left">
                    Includes instant Email fallback
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
