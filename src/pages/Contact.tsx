import React, { useState, useEffect, useMemo } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import {
  Mail,
  Phone,
  MapPin,
  Instagram,
  Linkedin,
  MessageCircle,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ArrowUpRight,
} from "lucide-react";
import PageTransition from "../components/PageTransition";
import ScrollReveal from "../components/ScrollReveal";
import {
  COMPANY_INFO,
  PRICING_PLANS,
  ServiceCategoryName,
  BillingCycleOption,
  resolvePlanFromParams,
} from "../data/studioData";

interface ContactFormData {
  fullName: string;
  email: string;
  phone: string;
  companyName: string;
  service: ServiceCategoryName;
  billingCycle: BillingCycleOption;
  budget: string;
  message: string;
  website: string; // Anti-spam honeypot
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  message?: string;
}

interface SubmissionResult {
  id: string;
  emailSent: boolean;
}

const SERVICE_OPTIONS: ServiceCategoryName[] = ["Social Media", "Software", "Website", "Other"];
const BILLING_OPTIONS: BillingCycleOption[] = ["Monthly", "Yearly", "Not Decided"];

export default function Contact() {
  const [searchParams] = useSearchParams();

  const initialSelection = useMemo(() => {
    return resolvePlanFromParams(searchParams.get("service"), searchParams.get("package"));
  }, [searchParams]);

  const [formData, setFormData] = useState<ContactFormData>({
    fullName: "",
    email: "",
    phone: "",
    companyName: "",
    service: initialSelection.service,
    billingCycle: initialSelection.billing,
    budget: "",
    message: "",
    website: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [result, setResult] = useState<SubmissionResult | null>(null);

  useEffect(() => {
    const svc = searchParams.get("service");
    const pkg = searchParams.get("package");
    if (svc || pkg) {
      const resolved = resolvePlanFromParams(svc, pkg);
      setFormData((prev) => ({
        ...prev,
        service: resolved.service,
        billingCycle: resolved.billing,
      }));
    }
  }, [searchParams]);

  const matchedPlan = useMemo(
    () => PRICING_PLANS.find((p) => p.serviceName === formData.service) || null,
    [formData.service]
  );

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      next.fullName = "Please enter your full name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    const digits = formData.phone.replace(/\D/g, "");
    if (digits.length < 7 || digits.length > 15) {
      next.phone = "Please enter a valid phone number (7–15 digits).";
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      next.message = "Please describe your project (at least 10 characters).";
    }
    return next;
  };

  const updateField = <K extends keyof ContactFormData>(key: K, val: ContactFormData[K]) => {
    setFormData((prev) => ({ ...prev, [key]: val }));
    if (key in errors) setErrors((prev) => ({ ...prev, [key]: undefined }));
    if (submitError) setSubmitError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setSubmitting(true);
    setSubmitError(null);

    const formattedPackage =
      formData.billingCycle === "Not Decided"
        ? formData.service
        : `${formData.service} (${formData.billingCycle})`;

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.fullName.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          businessName: formData.companyName.trim() || "Not specified",
          service: formData.service,
          billingCycle: formData.billingCycle,
          package: formattedPackage,
          budget: formData.budget.trim() || "Not specified",
          details: formData.message.trim(),
          website: formData.website,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Unable to submit your inquiry right now. Please try again.");
      }

      setResult({
        id: data.id || "RECEIVED",
        emailSent: Boolean(data.emailSent),
      });
    } catch (err: unknown) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : "Network error while sending your inquiry. Please try again or reach out directly."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setResult(null);
    setSubmitError(null);
    setErrors({});
    setFormData((prev) => ({
      ...prev,
      fullName: "",
      email: "",
      phone: "",
      companyName: "",
      budget: "",
      message: "",
      website: "",
    }));
  };

  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Hello Editable Creative Studio, I would like to discuss ${formData.service} (${formData.billingCycle}).`
  )}`;

  const fieldClasses =
    "w-full rounded-[14px] px-4 py-3.5 min-h-[48px] text-sm text-ink placeholder:text-muted/65 bg-[var(--color-surface)] border xr-divider focus:border-[#0071e3] dark:focus:border-[#2997ff] focus:ring-2 focus:ring-[#0071e3]/15 outline-none transition-all";

  return (
    <PageTransition>
      <div className="pt-28 sm:pt-36 pb-20 sm:pb-28 px-5 sm:px-8 lg:px-12 max-w-[1280px] mx-auto">
        {/* Split-Screen Minimal Editorial Contact Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Editorial Intro, Selected Plan Summary & Direct Contact Details */}
          <div className="lg:col-span-5 space-y-10">
            <ScrollReveal>
              <p className="text-xs sm:text-[13px] font-medium text-[#0071e3] dark:text-[#2997ff] tracking-[0.04em] mb-3.5">
                Contact
              </p>
              <h1 className="font-display font-medium text-ink tracking-[-0.032em] leading-[1.06] text-[clamp(2.1rem,4.8vw,3.6rem)] mb-5">
                Start a project with us.
              </h1>
              <p className="text-[15px] sm:text-base text-muted leading-relaxed">
                Tell us about your Social Media, Software, or Website goals. We respond personally
                with clear scope, timelines, and next steps.
              </p>
            </ScrollReveal>

            {/* Live Selected Plan Summary */}
            {matchedPlan && (
              <ScrollReveal delay={0.05}>
                <div className="pt-6 border-t xr-divider space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs text-muted">Selected plan</span>
                    <Link
                      to="/#services"
                      className="text-xs font-medium text-[#0071e3] dark:text-[#2997ff] hover:underline inline-flex items-center gap-1"
                    >
                      <span>View services</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                  <p className="font-display font-medium text-xl text-ink">{matchedPlan.name}</p>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted tabular-nums">
                    <span
                      className={
                        formData.billingCycle === "Monthly" ? "text-ink font-medium" : ""
                      }
                    >
                      Monthly: {matchedPlan.monthlyPrice} / month
                    </span>
                    <span aria-hidden="true">·</span>
                    <span
                      className={
                        formData.billingCycle === "Yearly" ? "text-ink font-medium" : ""
                      }
                    >
                      Yearly: {matchedPlan.annualPrice} / year
                    </span>
                  </div>
                  {matchedPlan.note && (
                    <p className="text-xs font-medium text-ink/80">{matchedPlan.note}</p>
                  )}
                </div>
              </ScrollReveal>
            )}

            {/* Direct Studio Channels (Unboxed clean editorial list) */}
            <ScrollReveal delay={0.1}>
              <div className="pt-6 border-t xr-divider space-y-4">
                <p className="text-xs text-muted">Direct studio channels</p>

                <ul className="space-y-3.5 text-sm">
                  <li>
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="flex items-center gap-3 text-ink hover:text-[#0071e3] dark:hover:text-[#2997ff] transition-colors break-all"
                    >
                      <Mail className="w-4 h-4 text-muted shrink-0" />
                      <span>{COMPANY_INFO.email}</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, "")}`}
                      className="flex items-center gap-3 text-ink hover:text-[#0071e3] dark:hover:text-[#2997ff] transition-colors"
                    >
                      <Phone className="w-4 h-4 text-muted shrink-0" />
                      <span>{COMPANY_INFO.phone}</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 text-ink hover:text-[#0071e3] dark:hover:text-[#2997ff] transition-colors"
                    >
                      <MessageCircle className="w-4 h-4 text-muted shrink-0" />
                      <span>Message on WhatsApp</span>
                    </a>
                  </li>
                  <li className="flex items-center gap-3 text-muted">
                    <MapPin className="w-4 h-4 shrink-0" />
                    <span>{COMPANY_INFO.location}</span>
                  </li>
                </ul>

                <div className="flex items-center gap-3 pt-2">
                  <a
                    href={COMPANY_INFO.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-muted hover:text-ink transition-colors"
                  >
                    <Instagram className="w-3.5 h-3.5" />
                    <span>Instagram</span>
                  </a>
                  <span aria-hidden="true" className="text-muted/40">
                    ·
                  </span>
                  <a
                    href={COMPANY_INFO.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-muted hover:text-ink transition-colors"
                  >
                    <Linkedin className="w-3.5 h-3.5" />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column: Selective Liquid Glass Inquiry Form (Exact 8 Fields) */}
          <div className="lg:col-span-7">
            <ScrollReveal delay={0.08}>
              <div className="xr-glass-surface rounded-[26px] p-6 sm:p-9 lg:p-10">
                <AnimatePresence mode="wait">
                  {result ? (
                    <motion.div
                      key="contact-success"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="py-8 text-center space-y-5"
                    >
                      <div className="w-12 h-12 rounded-full mx-auto flex items-center justify-center bg-[#0071e3]/10 text-[#0071e3] dark:text-[#2997ff]">
                        <CheckCircle2 className="w-6 h-6" />
                      </div>
                      <h2 className="font-display font-medium text-2xl sm:text-3xl text-ink">
                        Inquiry submitted
                      </h2>
                      <p className="text-sm sm:text-[15px] text-muted max-w-md mx-auto leading-relaxed">
                        Thank you, <span className="text-ink font-medium">{formData.fullName}</span>
                        . Your brief for{" "}
                        <span className="text-ink font-medium">{formData.service}</span> has been
                        recorded securely.
                      </p>

                      <p className="text-xs font-mono text-muted">
                        Reference ID: <span className="text-ink font-medium">{result.id}</span>
                      </p>

                      <p className="text-xs text-muted max-w-md mx-auto leading-relaxed pt-2">
                        {result.emailSent
                          ? `A confirmation email has been sent to ${formData.email}.`
                          : "Your inquiry is saved in our studio database. Automated email confirmation activates once server SMTP credentials are configured, or you may continue directly on WhatsApp."}
                      </p>

                      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 pt-4">
                        <button
                          type="button"
                          onClick={resetForm}
                          className="xr-btn-secondary min-h-[46px] px-6 text-sm"
                        >
                          Send another inquiry
                        </button>
                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="xr-btn-primary min-h-[46px] px-6 text-sm"
                        >
                          <span>Continue on WhatsApp</span>
                          <ArrowRight className="w-4 h-4" />
                        </a>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="contact-form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onSubmit={handleSubmit}
                      noValidate
                      className="space-y-5"
                    >
                      {/* Honeypot spam protection */}
                      <div className="sr-only" aria-hidden="true">
                        <label htmlFor="hp-website">Leave empty</label>
                        <input
                          id="hp-website"
                          type="text"
                          tabIndex={-1}
                          autoComplete="off"
                          value={formData.website}
                          onChange={(e) => updateField("website", e.target.value)}
                        />
                      </div>

                      {/* 1. Full Name & 2. Email Address */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="c-fullName"
                            className="block text-xs font-medium text-ink mb-2"
                          >
                            Full Name *
                          </label>
                          <input
                            id="c-fullName"
                            type="text"
                            required
                            autoComplete="name"
                            placeholder="Your full name"
                            value={formData.fullName}
                            onChange={(e) => updateField("fullName", e.target.value)}
                            aria-invalid={Boolean(errors.fullName)}
                            className={`${fieldClasses} ${
                              errors.fullName ? "border-red-500 dark:border-red-400" : ""
                            }`}
                          />
                          {errors.fullName && (
                            <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                              {errors.fullName}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="c-email"
                            className="block text-xs font-medium text-ink mb-2"
                          >
                            Email Address *
                          </label>
                          <input
                            id="c-email"
                            type="email"
                            required
                            autoComplete="email"
                            placeholder="name@company.com"
                            value={formData.email}
                            onChange={(e) => updateField("email", e.target.value)}
                            aria-invalid={Boolean(errors.email)}
                            className={`${fieldClasses} ${
                              errors.email ? "border-red-500 dark:border-red-400" : ""
                            }`}
                          />
                          {errors.email && (
                            <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                              {errors.email}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* 3. Phone Number & 4. Company Name (optional) */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="c-phone"
                            className="block text-xs font-medium text-ink mb-2"
                          >
                            Phone Number *
                          </label>
                          <input
                            id="c-phone"
                            type="tel"
                            required
                            autoComplete="tel"
                            placeholder="+91 98765 43210"
                            value={formData.phone}
                            onChange={(e) => updateField("phone", e.target.value)}
                            aria-invalid={Boolean(errors.phone)}
                            className={`${fieldClasses} ${
                              errors.phone ? "border-red-500 dark:border-red-400" : ""
                            }`}
                          />
                          {errors.phone && (
                            <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                              {errors.phone}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="c-company"
                            className="block text-xs font-medium text-ink mb-2"
                          >
                            Company Name <span className="text-muted font-normal">(optional)</span>
                          </label>
                          <input
                            id="c-company"
                            type="text"
                            autoComplete="organization"
                            placeholder="Company or brand name"
                            value={formData.companyName}
                            onChange={(e) => updateField("companyName", e.target.value)}
                            className={fieldClasses}
                          />
                        </div>
                      </div>

                      {/* 5. Service Selection & 6. Billing Period */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="c-service"
                            className="block text-xs font-medium text-ink mb-2"
                          >
                            Service Selection *
                          </label>
                          <select
                            id="c-service"
                            value={formData.service}
                            onChange={(e) =>
                              updateField("service", e.target.value as ServiceCategoryName)
                            }
                            className={`${fieldClasses} cursor-pointer`}
                          >
                            {SERVICE_OPTIONS.map((opt) => (
                              <option
                                key={opt}
                                value={opt}
                                className="bg-white dark:bg-[#15171e] text-ink"
                              >
                                {opt}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label
                            htmlFor="c-billing"
                            className="block text-xs font-medium text-ink mb-2"
                          >
                            Billing Period *
                          </label>
                          <select
                            id="c-billing"
                            value={formData.billingCycle}
                            onChange={(e) =>
                              updateField("billingCycle", e.target.value as BillingCycleOption)
                            }
                            className={`${fieldClasses} cursor-pointer`}
                          >
                            {BILLING_OPTIONS.map((opt) => (
                              <option
                                key={opt}
                                value={opt}
                                className="bg-white dark:bg-[#15171e] text-ink"
                              >
                                {opt}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      {/* 7. Budget (optional) */}
                      <div>
                        <label
                          htmlFor="c-budget"
                          className="block text-xs font-medium text-ink mb-2"
                        >
                          Budget <span className="text-muted font-normal">(optional)</span>
                        </label>
                        <input
                          id="c-budget"
                          type="text"
                          placeholder="Optional budget range or flexible"
                          value={formData.budget}
                          onChange={(e) => updateField("budget", e.target.value)}
                          className={fieldClasses}
                        />
                      </div>

                      {/* 8. Project Description */}
                      <div>
                        <label
                          htmlFor="c-message"
                          className="block text-xs font-medium text-ink mb-2"
                        >
                          Project Description *
                        </label>
                        <textarea
                          id="c-message"
                          rows={5}
                          required
                          placeholder="Share a brief overview of your project, goals, and preferred timeline..."
                          value={formData.message}
                          onChange={(e) => updateField("message", e.target.value)}
                          aria-invalid={Boolean(errors.message)}
                          className={`${fieldClasses} resize-y min-h-[130px] ${
                            errors.message ? "border-red-500 dark:border-red-400" : ""
                          }`}
                        />
                        {errors.message && (
                          <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                            {errors.message}
                          </p>
                        )}
                      </div>

                      {submitError && (
                        <div
                          role="alert"
                          className="flex items-start gap-2.5 rounded-[14px] p-4 bg-red-500/10 border border-red-500/25 text-red-600 dark:text-red-400 text-xs sm:text-sm"
                        >
                          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                          <span>{submitError}</span>
                        </div>
                      )}

                      <button
                        type="submit"
                        disabled={submitting}
                        className="xr-btn-primary w-full min-h-[50px] text-sm disabled:opacity-65 disabled:cursor-not-allowed"
                      >
                        {submitting ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span>Sending inquiry...</span>
                          </>
                        ) : (
                          <>
                            <span>Submit Inquiry</span>
                            <ArrowRight className="w-4 h-4" />
                          </>
                        )}
                      </button>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
