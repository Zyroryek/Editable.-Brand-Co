import React, { useState, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { motion } from "motion/react";
import PageTransition from "../components/PageTransition";
import {
  getPackageByParam,
  PackageItem
} from "../data/studioData";
import {
  ArrowRight,
  MessageCircle,
  Mail,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Send,
  X,
  Phone,
  ChevronRight
} from "lucide-react";

export default function Contact() {
  const [searchParams, setSearchParams] = useSearchParams();
  const packageParam = searchParams.get("package");

  const [selectedPackageItem, setSelectedPackageItem] = useState<PackageItem | null>(() => {
    return getPackageByParam(packageParam) || null;
  });

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    businessName: "",
    packageId: selectedPackageItem ? selectedPackageItem.ctaParam : (packageParam || "startup-launch-kit"),
    budget: "₹25,000 – ₹75,000",
    timeline: "2–4 Weeks",
    details: ""
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submissionRef, setSubmissionRef] = useState<string>("");

  useEffect(() => {
    const pkg = getPackageByParam(packageParam);
    if (pkg) {
      setSelectedPackageItem(pkg);
      setForm(prev => ({ ...prev, packageId: pkg.ctaParam }));
    }
  }, [packageParam]);

  const handlePackageSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value;
    const matched = getPackageByParam(val);
    setSelectedPackageItem(matched || null);
    setForm(prev => ({ ...prev, packageId: val }));
    if (val) {
      setSearchParams({ package: val });
    } else {
      setSearchParams({});
    }
  };

  const handleClearPackage = () => {
    setSelectedPackageItem(null);
    setForm(prev => ({ ...prev, packageId: "custom" }));
    setSearchParams({});
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.phone.trim()) {
      alert("Please fill in your name, email, and phone number.");
      return;
    }

    setIsSubmitting(true);
    try {
      const selectedPkgName = selectedPackageItem
        ? `${selectedPackageItem.name} (${selectedPackageItem.price}${selectedPackageItem.pricePeriod || ""})`
        : (form.packageId === "custom" ? "Custom Studio Engagement" : form.packageId);

      const payload = {
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        businessName: form.businessName.trim() || "Independent Venture",
        package: selectedPkgName,
        details: `[Studio Inbound Inquiry] Package: ${selectedPkgName} | Budget Target: ${form.budget} | Preferred Timeline: ${form.timeline} | Project Brief: ${form.details.trim() || "Standard discovery requested."}`
      };

      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to submit inquiry");
      }

      setSubmissionRef(data.id || "EDITABLE-" + Math.floor(1000 + Math.random() * 9000));
      setIsSuccess(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err: any) {
      console.error("Inquiry error:", err);
      alert(err?.message || "Failed to submit your project inquiry. Please try again or reach out on WhatsApp.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <PageTransition>
      <div className="min-h-screen pt-12 sm:pt-16 pb-24 w-full max-w-[1600px] 2xl:max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 flex flex-col">
        
        {/* Studio Inquiry Apple Header */}
        <header className="mb-14 text-center max-w-2xl mx-auto space-y-4">
          <span className="theme-pill-azure">
            Project Discovery &amp; Intake
          </span>

          <h1 className="text-4xl sm:text-6xl font-semibold tracking-tight text-ink leading-tight">
            Start a project with Editable.
          </h1>

          <p className="text-base sm:text-lg text-muted leading-relaxed font-normal">
            Tell us about your brand vision, target timeline, or desired sprint package. Our team will review and reply within 24 hours.
          </p>
        </header>

        {/* Selected Package Banner */}
        {selectedPackageItem && (
          <div className="mb-10 max-w-6xl mx-auto w-full p-5 rounded-[20px] border border-[#ff5500]/20 bg-[#ff5500]/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-[#ff5500] uppercase tracking-wider">
                  Selected Sprint:
                </span>
                <span className="text-sm font-semibold text-ink">
                  {selectedPackageItem.name} — {selectedPackageItem.price}{selectedPackageItem.pricePeriod || ""}
                </span>
              </div>
              <p className="text-xs text-muted mt-0.5">
                Target Turnaround: {selectedPackageItem.turnaround} • {selectedPackageItem.target}
              </p>
            </div>

            <div className="flex items-center gap-3 self-end sm:self-auto">
              <Link
                to="/packages"
                className="text-xs font-medium text-[#ff5500] hover:underline"
              >
                Change tier
              </Link>
              <button
                onClick={handleClearPackage}
                className="p-1 rounded-full text-muted hover:text-ink hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
                title="Clear selected package"
              >
                <X size={16} />
              </button>
            </div>
          </div>
        )}

        {/* Main Grid: Form on Left, Contact info on Right */}
        <div className="max-w-6xl lg:max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Form */}
          <section className="lg:col-span-7 p-8 sm:p-10 rounded-[28px] border border-black/[0.06] dark:border-white/[0.08] bg-surface dark:bg-[#151924]">
            {isSuccess ? (
              <div className="py-8 text-center space-y-5">
                <div className="w-14 h-14 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center mx-auto">
                  <CheckCircle2 size={28} />
                </div>

                <div className="space-y-1.5">
                  <h3 className="text-xl font-semibold text-ink">
                    Project Request Submitted
                  </h3>
                  <p className="text-sm text-muted max-w-sm mx-auto">
                    Thank you, {form.name}. Our lead designer will review your brief and follow up via {form.email} within 24 business hours.
                  </p>
                </div>

                <div className="p-4 bg-white dark:bg-[#1f1f21] rounded-[18px] border border-black/[0.04] dark:border-white/[0.06] text-left text-xs max-w-xs mx-auto space-y-1.5 text-muted">
                  <div className="flex justify-between">
                    <span>Ref ID:</span>
                    <span className="font-semibold text-ink">{submissionRef}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Package:</span>
                    <span className="font-semibold text-[#ff5500]">{form.packageId}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Response SLA:</span>
                    <span className="font-semibold text-emerald-500">&lt; 24 Hours</span>
                  </div>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <a
                    href={`https://wa.me/917604969891?text=${encodeURIComponent(`Hi Editable Studio! I just submitted an inquiry for ${form.packageId} (Ref: ${submissionRef}).`)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full sm:w-auto px-5 py-2.5 bg-[#25D366] hover:bg-[#20ba5a] text-white rounded-full text-xs font-semibold flex items-center justify-center gap-2 shadow-xs transition-colors"
                  >
                    <MessageCircle size={15} />
                    <span>Fast-Track on WhatsApp</span>
                  </a>

                  <button
                    onClick={() => {
                      setIsSuccess(false);
                      setForm({
                        name: "",
                        email: "",
                        phone: "",
                        businessName: "",
                        packageId: "startup-launch-kit",
                        budget: "₹25,000 – ₹75,000",
                        timeline: "2–4 Weeks",
                        details: ""
                      });
                    }}
                    className="w-full sm:w-auto px-5 py-2.5 rounded-full border border-black/[0.1] dark:border-white/[0.15] text-ink text-xs font-medium hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
                  >
                    Submit another inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <h2 className="text-xl font-semibold text-ink">
                    Project Intake Form
                  </h2>
                  <p className="text-xs text-muted mt-1">
                    Please provide your project context and timeline below.
                  </p>
                </div>

                {/* Name & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-medium text-ink block mb-1.5">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Alex Morgan"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-[12px] border border-black/[0.08] dark:border-white/[0.12] bg-white dark:bg-[#1f1f21] text-ink focus:outline-none focus:border-[#ff5500] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-ink block mb-1.5">
                      Work Email *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="alex@company.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-[12px] border border-black/[0.08] dark:border-white/[0.12] bg-white dark:bg-[#1f1f21] text-ink focus:outline-none focus:border-[#ff5500] transition-colors"
                    />
                  </div>
                </div>

                {/* Phone & Company */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-medium text-ink block mb-1.5">
                      Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-[12px] border border-black/[0.08] dark:border-white/[0.12] bg-white dark:bg-[#1f1f21] text-ink focus:outline-none focus:border-[#ff5500] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-ink block mb-1.5">
                      Company / Venture Name
                    </label>
                    <input
                      type="text"
                      placeholder="Acme Labs"
                      value={form.businessName}
                      onChange={(e) => setForm({ ...form, businessName: e.target.value })}
                      className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-[12px] border border-black/[0.08] dark:border-white/[0.12] bg-white dark:bg-[#1f1f21] text-ink focus:outline-none focus:border-[#ff5500] transition-colors"
                    />
                  </div>
                </div>

                {/* Package & Timeline */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-medium text-ink block mb-1.5">
                      Desired Package / Sprint
                    </label>
                    <select
                      value={form.packageId}
                      onChange={handlePackageSelect}
                      className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-[12px] border border-black/[0.08] dark:border-white/[0.12] bg-white dark:bg-[#1f1f21] text-ink focus:outline-none focus:border-[#ff5500] transition-colors"
                    >
                      <option value="startup-launch-kit">Startup Launch Kit (₹75,000)</option>
                      <option value="brand-starter">Brand Starter Sprint (₹15,000)</option>
                      <option value="digital-web-sprint">Digital Web Launch (₹35,000)</option>
                      <option value="saas-ui-ux-sprint">Product &amp; SaaS UI/UX (₹60,000)</option>
                      <option value="ux-audit">48-Hour UX Audit (₹12,000)</option>
                      <option value="editable-care">Editable Care Retainer (From ₹18,000/mo)</option>
                      <option value="custom">Custom Enterprise Scope</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-ink block mb-1.5">
                      Target Timeline
                    </label>
                    <select
                      value={form.timeline}
                      onChange={(e) => setForm({ ...form, timeline: e.target.value })}
                      className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-[12px] border border-black/[0.08] dark:border-white/[0.12] bg-white dark:bg-[#1f1f21] text-ink focus:outline-none focus:border-[#ff5500] transition-colors"
                    >
                      <option value="Immediate (This week)">Immediate (This week)</option>
                      <option value="2–4 Weeks">2–4 Weeks (Standard Sprint)</option>
                      <option value="1–2 Months">1–2 Months</option>
                      <option value="Flexible">Flexible / Ongoing</option>
                    </select>
                  </div>
                </div>

                {/* Project Details */}
                <div>
                  <label className="text-xs font-medium text-ink block mb-1.5">
                    Project Brief &amp; Goals
                  </label>
                  <textarea
                    rows={4}
                    value={form.details}
                    onChange={(e) => setForm({ ...form, details: e.target.value })}
                    placeholder="Tell us what you're building, key milestones, existing links, or brand references..."
                    className="w-full px-4 py-3 text-xs sm:text-sm rounded-[12px] border border-black/[0.08] dark:border-white/[0.12] bg-white dark:bg-[#1f1f21] text-ink focus:outline-none focus:border-[#ff5500] resize-none transition-colors"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="apple-pill-btn w-full py-3 text-sm font-medium flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  <Send size={15} />
                  <span>{isSubmitting ? "Submitting Inquiry..." : "Submit Project Inquiry"}</span>
                </button>
              </form>
            )}
          </section>

          {/* Right Column: Direct Studio Contacts & SLA */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Quick Contact Card */}
            <div className="p-8 rounded-[28px] border border-black/[0.06] dark:border-white/[0.08] bg-surface dark:bg-[#151924] space-y-5">
              <h3 className="text-base font-semibold text-ink">
                Direct Channels
              </h3>

              <div className="space-y-4 text-xs sm:text-sm">
                <a
                  href="mailto:editablecreativestudio@gmail.com"
                  className="flex items-start gap-3 text-muted hover:text-[#ff5500] transition-colors"
                >
                  <div className="w-8 h-8 rounded-full bg-[#ff5500]/10 text-[#ff5500] flex items-center justify-center shrink-0">
                    <Mail size={16} />
                  </div>
                  <div>
                    <span className="font-semibold block text-ink">Email</span>
                    <span>editablecreativestudio@gmail.com</span>
                  </div>
                </a>

                <a
                  href="https://wa.me/917604969891"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-start gap-3 text-muted hover:text-[#ff5500] transition-colors"
                >
                  <div className="w-8 h-8 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                    <Phone size={16} />
                  </div>
                  <div>
                    <span className="font-semibold block text-ink">WhatsApp Direct</span>
                    <span>+91 76049 69891</span>
                  </div>
                </a>

                <a
                  href="https://www.instagram.com/editablecompany.co.in"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-start gap-3 text-muted hover:text-[#ff5500] transition-colors"
                >
                  <div className="w-8 h-8 rounded-full bg-rose-500/10 text-rose-600 dark:text-rose-400 flex items-center justify-center shrink-0 font-bold text-xs">
                    @
                  </div>
                  <div>
                    <span className="font-semibold block text-ink">Instagram</span>
                    <span>editablecompany.co.in</span>
                  </div>
                </a>
              </div>
            </div>

            {/* Studio Commitment Card */}
            <div className="p-8 rounded-[28px] border border-black/[0.06] dark:border-white/[0.08] bg-surface dark:bg-[#151924] space-y-4">
              <h3 className="text-xs font-semibold text-muted uppercase tracking-wider">
                Studio Guarantee
              </h3>
              
              <ul className="space-y-3 text-xs sm:text-sm text-muted">
                <li className="flex items-start gap-3">
                  <Clock size={16} className="text-[#ff5500] shrink-0 mt-0.5" />
                  <span>24-hour turnaround on project proposals &amp; scopes.</span>
                </li>
                <li className="flex items-start gap-3">
                  <ShieldCheck size={16} className="text-indigo-500 shrink-0 mt-0.5" />
                  <span>Strict NDA and client intellectual property protection.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 size={16} className="text-emerald-500 shrink-0 mt-0.5" />
                  <span>Full source code and Figma master design handoff.</span>
                </li>
              </ul>
            </div>

          </div>

        </div>

      </div>
    </PageTransition>
  );
}
