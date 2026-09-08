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
      <div className="min-h-screen pt-8 sm:pt-12 md:pt-16 pb-20 max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 flex flex-col">
        
        {/* Studio Inquiry Header */}
        <header className="mb-10 text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[2px] bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            <span className="text-xs font-semibold tracking-normal text-neutral-800 dark:text-neutral-200">
              Project Discovery &amp; Intake
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight text-neutral-900 dark:text-white leading-tight">
            Start a project with Editable
          </h1>

          <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
            Tell us about your brand vision, target timeline, or desired sprint package. Our team will review and reply within 24 hours.
          </p>
        </header>

        {/* Selected Package Banner */}
        {selectedPackageItem && (
          <div className="mb-8 max-w-4xl mx-auto w-full p-4 rounded-[2px] border border-accent/40 bg-accent/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-semibold text-accent uppercase">
                  Selected Sprint:
                </span>
                <span className="text-xs font-bold text-neutral-900 dark:text-white">
                  {selectedPackageItem.name} — {selectedPackageItem.price}{selectedPackageItem.pricePeriod || ""}
                </span>
              </div>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
                Target Turnaround: {selectedPackageItem.turnaround} • {selectedPackageItem.target}
              </p>
            </div>

            <div className="flex items-center gap-3 self-end sm:self-auto">
              <Link
                to="/packages"
                className="text-xs font-semibold text-accent hover:underline"
              >
                Change tier
              </Link>
              <button
                onClick={handleClearPackage}
                className="p-1 text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200"
                title="Clear selected package"
              >
                <X size={15} />
              </button>
            </div>
          </div>
        )}

        {/* Main Grid: Form on Left, Contact info on Right */}
        <div className="max-w-5xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Form */}
          <section className="lg:col-span-7 p-6 sm:p-8 rounded-[2px] border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#1a1a1a] shadow-xs">
            {isSuccess ? (
              <div className="py-8 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
                  <CheckCircle2 size={24} />
                </div>

                <div className="space-y-1">
                  <h3 className="text-lg font-semibold text-neutral-900 dark:text-white">
                    Project Request Submitted
                  </h3>
                  <p className="text-xs text-neutral-600 dark:text-neutral-300 max-w-sm mx-auto">
                    Thank you, {form.name}. Our lead designer will review your brief and follow up via {form.email} within 24 business hours.
                  </p>
                </div>

                <div className="p-3 bg-neutral-100 dark:bg-neutral-800 rounded-[2px] text-left text-xs max-w-xs mx-auto space-y-1 text-neutral-700 dark:text-neutral-300">
                  <div className="flex justify-between">
                    <span className="text-neutral-500">Ref ID:</span>
                    <span className="font-semibold">{submissionRef}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-500">Package:</span>
                    <span className="font-semibold text-accent">{form.packageId}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-500">Response SLA:</span>
                    <span className="font-semibold text-emerald-600 dark:text-emerald-400">&lt; 24 Hours</span>
                  </div>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-2">
                  <a
                    href={`https://wa.me/917604969891?text=${encodeURIComponent(`Hi Editable Studio! I just submitted an inquiry for ${form.packageId} (Ref: ${submissionRef}).`)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full sm:w-auto px-4 py-2 bg-[#25D366] text-white rounded-[2px] text-xs font-semibold flex items-center justify-center gap-1.5 shadow-xs hover:opacity-95"
                  >
                    <MessageCircle size={14} />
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
                    className="w-full sm:w-auto px-4 py-2 border border-neutral-300 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 rounded-[2px] text-xs font-medium hover:bg-neutral-100 dark:hover:bg-neutral-800"
                  >
                    Submit another inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <h2 className="text-lg font-semibold text-neutral-900 dark:text-white">
                    Project Intake Form
                  </h2>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
                    Please provide your project context and timeline below.
                  </p>
                </div>

                {/* Name & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-medium text-neutral-700 dark:text-neutral-300 block mb-1">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Alex Morgan"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-[2px] border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#121212] focus:outline-none focus:border-accent"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-neutral-700 dark:text-neutral-300 block mb-1">
                      Work Email *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="alex@company.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-[2px] border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#121212] focus:outline-none focus:border-accent"
                    />
                  </div>
                </div>

                {/* Phone & Company */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-medium text-neutral-700 dark:text-neutral-300 block mb-1">
                      Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-[2px] border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#121212] focus:outline-none focus:border-accent"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-neutral-700 dark:text-neutral-300 block mb-1">
                      Company / Venture Name
                    </label>
                    <input
                      type="text"
                      placeholder="Acme Labs"
                      value={form.businessName}
                      onChange={(e) => setForm({ ...form, businessName: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-[2px] border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#121212] focus:outline-none focus:border-accent"
                    />
                  </div>
                </div>

                {/* Package & Timeline */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-medium text-neutral-700 dark:text-neutral-300 block mb-1">
                      Desired Package / Sprint
                    </label>
                    <select
                      value={form.packageId}
                      onChange={handlePackageSelect}
                      className="w-full px-3 py-2 text-xs rounded-[2px] border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#121212] focus:outline-none focus:border-accent"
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
                    <label className="text-xs font-medium text-neutral-700 dark:text-neutral-300 block mb-1">
                      Target Timeline
                    </label>
                    <select
                      value={form.timeline}
                      onChange={(e) => setForm({ ...form, timeline: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-[2px] border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#121212] focus:outline-none focus:border-accent"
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
                  <label className="text-xs font-medium text-neutral-700 dark:text-neutral-300 block mb-1">
                    Project Brief &amp; Goals
                  </label>
                  <textarea
                    rows={4}
                    value={form.details}
                    onChange={(e) => setForm({ ...form, details: e.target.value })}
                    placeholder="Tell us what you're building, key milestones, existing links, or brand references..."
                    className="w-full px-3 py-2 text-xs rounded-[2px] border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#121212] focus:outline-none focus:border-accent resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-2.5 px-4 bg-accent hover:bg-accent-alt text-white text-xs font-semibold rounded-[2px] transition-colors flex items-center justify-center gap-2 shadow-xs disabled:opacity-50 cursor-pointer"
                >
                  <Send size={13} />
                  <span>{isSubmitting ? "Submitting Inquiry..." : "Submit Project Inquiry"}</span>
                </button>
              </form>
            )}
          </section>

          {/* Right Column: Direct Studio Contacts & SLA */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Quick Contact Card */}
            <div className="p-6 rounded-[2px] border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#1a1a1a] shadow-xs space-y-4">
              <h3 className="text-sm font-semibold text-neutral-900 dark:text-white">
                Direct Channels
              </h3>

              <div className="space-y-3 text-xs">
                <a
                  href="mailto:editablecreativestudio@gmail.com"
                  className="flex items-start gap-2.5 text-neutral-600 dark:text-neutral-300 hover:text-accent transition-colors"
                >
                  <Mail size={15} className="text-accent shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold block text-neutral-900 dark:text-white">Email</span>
                    <span>editablecreativestudio@gmail.com</span>
                  </div>
                </a>

                <a
                  href="https://wa.me/917604969891"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-start gap-2.5 text-neutral-600 dark:text-neutral-300 hover:text-accent transition-colors"
                >
                  <Phone size={15} className="text-accent shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold block text-neutral-900 dark:text-white">WhatsApp Direct</span>
                    <span>+91 76049 69891</span>
                  </div>
                </a>

                <a
                  href="https://www.instagram.com/editablecompany.co.in"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-start gap-2.5 text-neutral-600 dark:text-neutral-300 hover:text-accent transition-colors"
                >
                  <span className="text-accent shrink-0 font-bold">@</span>
                  <div>
                    <span className="font-semibold block text-neutral-900 dark:text-white">Instagram</span>
                    <span>editablecompany.co.in</span>
                  </div>
                </a>
              </div>
            </div>

            {/* Studio Commitment Card */}
            <div className="p-6 rounded-[2px] border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-[#181818] shadow-xs space-y-3">
              <h3 className="text-xs font-semibold text-neutral-900 dark:text-white uppercase tracking-wider">
                Studio Guarantee
              </h3>
              
              <ul className="space-y-2 text-xs text-neutral-600 dark:text-neutral-300">
                <li className="flex items-start gap-2">
                  <Clock size={14} className="text-accent shrink-0 mt-0.5" />
                  <span>24-hour turnaround on project proposals &amp; scopes.</span>
                </li>
                <li className="flex items-start gap-2">
                  <ShieldCheck size={14} className="text-accent shrink-0 mt-0.5" />
                  <span>Strict NDA and client intellectual property protection.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={14} className="text-accent shrink-0 mt-0.5" />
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
