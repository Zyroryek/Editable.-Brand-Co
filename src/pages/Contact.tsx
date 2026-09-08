import React, { useState, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import PageTransition from "../components/PageTransition";
import {
  ALL_PACKAGES,
  PRODUCTIZED_SPRINTS,
  SPECIALIZED_OFFERINGS,
  EDITABLE_CARE_TIERS,
  getPackageByParam,
  PackageItem
} from "../data/studioData";
import {
  ArrowUpRight,
  ArrowRight,
  MessageCircle,
  Instagram,
  Mail,
  CheckCircle2,
  Sparkles,
  Clock,
  ShieldCheck,
  Send,
  X,
  Phone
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

  // Sync state whenever URL query changes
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
        businessName: form.businessName.trim() || "Independent Brand",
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
      alert(err?.message || "Failed to submit your project inquiry. Please try again or chat via WhatsApp.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <PageTransition>
      <div className="min-h-screen pt-12 sm:pt-16 md:pt-20 pb-24 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 flex flex-col">
        
        {/* Studio Inquiry Header */}
        <header className="mb-12 sm:mb-16 text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-ink/10 dark:border-white/10 bg-surface/60 dark:bg-zinc-900/60 backdrop-blur-xl">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            <span className="text-[11px] font-mono font-bold uppercase tracking-[0.25em] text-ink/70 dark:text-white/70">
              STUDIO INTAKE &amp; DISCOVERY
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-display font-black uppercase tracking-tight text-ink">
            Initiate Engagement.
          </h1>

          <p className="text-sm sm:text-base md:text-lg text-ink/70 dark:text-white/70 font-light max-w-xl mx-auto leading-relaxed">
            Tell us about your brand vision, product requirements, or upcoming launch sprint. We respond within 24 hours.
          </p>
        </header>

        {/* Dynamic Pre-selected Package Notification Banner */}
        {selectedPackageItem && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 max-w-4xl mx-auto w-full p-4 sm:p-5 rounded-2xl border-2 border-accent/40 bg-accent/5 backdrop-blur-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-accent text-white flex items-center justify-center shrink-0 shadow-md">
                <Sparkles size={18} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono uppercase font-bold tracking-widest text-accent">
                    PRE-SELECTED SPRINT
                  </span>
                  {selectedPackageItem.badge && (
                    <span className="text-[9px] font-mono px-2 py-0.2 rounded-full bg-accent/20 text-accent font-bold">
                      {selectedPackageItem.badge}
                    </span>
                  )}
                </div>
                <h3 className="text-lg sm:text-xl font-display font-bold text-ink dark:text-white">
                  {selectedPackageItem.name} — {selectedPackageItem.price}{selectedPackageItem.pricePeriod || ""}
                </h3>
                <p className="text-xs font-mono text-ink/60 dark:text-white/60">
                  Target Turnaround: {selectedPackageItem.turnaround} • {selectedPackageItem.target}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 self-end sm:self-auto">
              <Link
                to="/packages"
                className="text-xs font-mono text-accent hover:underline uppercase tracking-wider"
              >
                Compare Tiers
              </Link>
              <button
                onClick={handleClearPackage}
                className="p-1.5 rounded-full hover:bg-ink/10 dark:hover:bg-white/10 text-ink/50 dark:text-white/50 cursor-pointer"
                title="Clear selected package"
              >
                <X size={16} />
              </button>
            </div>
          </motion.div>
        )}

        {/* Main Grid: Form on Left (7 cols), Direct Contact & Studio SLA on Right (5 cols) */}
        <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* LEFT: INQUIRY CAPTURE FORM */}
          <section className="lg:col-span-7 p-6 sm:p-10 rounded-3xl border border-ink/10 dark:border-white/10 bg-surface/50 dark:bg-zinc-950/70 backdrop-blur-2xl shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

            {isSuccess ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-12 text-center space-y-6"
              >
                <div className="w-20 h-20 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-500 mx-auto shadow-lg">
                  <CheckCircle2 size={40} />
                </div>

                <div className="space-y-2">
                  <span className="text-xs font-mono uppercase tracking-[0.2em] text-emerald-500 font-bold">
                    INQUIRY DISPATCHED SUCCESSFULLY
                  </span>
                  <h2 className="text-3xl font-display font-extrabold uppercase text-ink dark:text-white">
                    Kickoff Brief Received.
                  </h2>
                  <p className="text-xs sm:text-sm font-light text-ink/70 dark:text-white/70 max-w-md mx-auto leading-relaxed">
                    Thank you, <strong className="text-ink dark:text-white">{form.name}</strong>! Our Creative Director is reviewing your requirements and will reach out to <span className="text-accent">{form.email}</span> within 24 business hours.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-ink/5 dark:bg-white/5 border border-ink/10 dark:border-white/10 max-w-sm mx-auto text-left text-xs font-mono space-y-1.5 text-ink/70 dark:text-white/70">
                  <div className="flex justify-between">
                    <span className="opacity-50">Reference ID:</span>
                    <span className="font-bold text-ink dark:text-white">{submissionRef}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="opacity-50">Target Sprint:</span>
                    <span className="font-bold text-accent">{form.packageId}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="opacity-50">SLA Response:</span>
                    <span className="font-bold text-emerald-500">&lt; 24 Hours</span>
                  </div>
                </div>

                <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <a
                    href={`https://wa.me/917604969891?text=${encodeURIComponent(`Hi Editable Studio! I just submitted an inquiry for ${form.packageId} (Ref: ${submissionRef}). Looking forward to discussing.`)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full sm:w-auto px-6 py-3 bg-[#25D366] text-white rounded-full text-xs font-mono uppercase tracking-wider font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-all shadow-md"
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
                    className="w-full sm:w-auto px-6 py-3 border border-ink/20 dark:border-white/20 text-ink dark:text-white rounded-full text-xs font-mono uppercase tracking-wider font-bold hover:bg-ink/5 cursor-pointer"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                <div className="border-b border-ink/10 dark:border-white/10 pb-4">
                  <h2 className="text-2xl font-display font-bold text-ink dark:text-white uppercase">
                    Project Intake Form
                  </h2>
                  <p className="text-xs font-mono text-ink/50 dark:text-white/50 mt-1">
                    Fill out the fields below. All information is held under strict confidentiality.
                  </p>
                </div>

                {/* Name & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] font-mono uppercase font-bold tracking-wider text-ink/60 dark:text-white/60 block mb-1.5">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Maya Chen"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl border border-ink/15 dark:border-white/15 bg-ink/5 dark:bg-white/5 text-sm font-mono focus:border-accent outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-mono uppercase font-bold tracking-wider text-ink/60 dark:text-white/60 block mb-1.5">
                      Work Email *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="maya@company.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl border border-ink/15 dark:border-white/15 bg-ink/5 dark:bg-white/5 text-sm font-mono focus:border-accent outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* Phone & Company */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] font-mono uppercase font-bold tracking-wider text-ink/60 dark:text-white/60 block mb-1.5">
                      Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl border border-ink/15 dark:border-white/15 bg-ink/5 dark:bg-white/5 text-sm font-mono focus:border-accent outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-mono uppercase font-bold tracking-wider text-ink/60 dark:text-white/60 block mb-1.5">
                      Company / Brand Name
                    </label>
                    <input
                      type="text"
                      placeholder="Brand or website URL"
                      value={form.businessName}
                      onChange={(e) => setForm({ ...form, businessName: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl border border-ink/15 dark:border-white/15 bg-ink/5 dark:bg-white/5 text-sm font-mono focus:border-accent outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* Selected Package Dropdown (Categorized) */}
                <div>
                  <label className="text-[10px] font-mono uppercase font-bold tracking-wider text-ink/60 dark:text-white/60 block mb-1.5">
                    Select Sprint / Engagement Model *
                  </label>
                  <div className="relative">
                    <select
                      value={form.packageId}
                      onChange={handlePackageSelect}
                      className="w-full px-4 py-3.5 rounded-2xl border border-ink/15 dark:border-white/15 bg-ink/5 dark:bg-white/5 text-sm font-mono focus:border-accent outline-none transition-colors cursor-pointer appearance-none text-ink dark:text-white"
                    >
                      <optgroup label="Launch Sprints (Project-based)" className="bg-bg dark:bg-zinc-900 text-ink dark:text-white">
                        {PRODUCTIZED_SPRINTS.map(p => (
                          <option key={p.id} value={p.ctaParam}>
                            {p.name} — Starting At {p.price} ({p.turnaround})
                          </option>
                        ))}
                      </optgroup>

                      <optgroup label="Specialized Add-ons & Audits" className="bg-bg dark:bg-zinc-900 text-ink dark:text-white">
                        {SPECIALIZED_OFFERINGS.map(p => (
                          <option key={p.id} value={p.ctaParam}>
                            {p.name} — {p.price} ({p.turnaround})
                          </option>
                        ))}
                      </optgroup>

                      <optgroup label="Editable Care (Recurring Retainers)" className="bg-bg dark:bg-zinc-900 text-ink dark:text-white">
                        {EDITABLE_CARE_TIERS.map(p => (
                          <option key={p.id} value={p.ctaParam}>
                            {p.name} — {p.price}{p.pricePeriod} ({p.turnaround})
                          </option>
                        ))}
                      </optgroup>

                      <optgroup label="Custom Solutions" className="bg-bg dark:bg-zinc-900 text-ink dark:text-white">
                        <option value="custom">Custom Enterprise Scope / Discovery Discussion</option>
                      </optgroup>
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-ink/40 dark:text-white/40">
                      <ArrowRight size={14} className="rotate-90" />
                    </div>
                  </div>
                </div>

                {/* Budget & Timeline Selectors */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] font-mono uppercase font-bold tracking-wider text-ink/60 dark:text-white/60 block mb-1.5">
                      Estimated Budget Range
                    </label>
                    <select
                      value={form.budget}
                      onChange={(e) => setForm({ ...form, budget: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl border border-ink/15 dark:border-white/15 bg-ink/5 dark:bg-white/5 text-xs font-mono focus:border-accent outline-none cursor-pointer text-ink dark:text-white"
                    >
                      <option value="Under ₹25,000" className="bg-bg dark:bg-zinc-900">Under ₹25,000</option>
                      <option value="₹25,000 – ₹50,000" className="bg-bg dark:bg-zinc-900">₹25,000 – ₹50,000</option>
                      <option value="₹50,000 – ₹1,00,000" className="bg-bg dark:bg-zinc-900">₹50,000 – ₹1,00,000</option>
                      <option value="₹1,00,000+" className="bg-bg dark:bg-zinc-900">₹1,00,000+ (Custom Scope)</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[10px] font-mono uppercase font-bold tracking-wider text-ink/60 dark:text-white/60 block mb-1.5">
                      Target Launch Window
                    </label>
                    <select
                      value={form.timeline}
                      onChange={(e) => setForm({ ...form, timeline: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl border border-ink/15 dark:border-white/15 bg-ink/5 dark:bg-white/5 text-xs font-mono focus:border-accent outline-none cursor-pointer text-ink dark:text-white"
                    >
                      <option value="Immediate (1–2 Weeks)" className="bg-bg dark:bg-zinc-900">Immediate (1–2 Weeks)</option>
                      <option value="2–4 Weeks" className="bg-bg dark:bg-zinc-900">2–4 Weeks</option>
                      <option value="1–2 Months" className="bg-bg dark:bg-zinc-900">1–2 Months</option>
                      <option value="Flexible Roadmap" className="bg-bg dark:bg-zinc-900">Flexible Roadmap</option>
                    </select>
                  </div>
                </div>

                {/* Project Brief / Details */}
                <div>
                  <label className="text-[10px] font-mono uppercase font-bold tracking-wider text-ink/60 dark:text-white/60 block mb-1.5">
                    Project Brief &amp; Goals
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Describe what you want to build, current challenges, brand references, or target audiences..."
                    value={form.details}
                    onChange={(e) => setForm({ ...form, details: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl border border-ink/15 dark:border-white/15 bg-ink/5 dark:bg-white/5 text-sm font-mono focus:border-accent outline-none transition-colors resize-none"
                  />
                </div>

                {/* Submit Action */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4.5 bg-accent hover:bg-accent/90 text-white rounded-full text-xs font-mono uppercase tracking-[0.2em] font-bold transition-all shadow-lg shadow-accent/25 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  <Send size={14} />
                  <span>{isSubmitting ? "Routing to Creative Director..." : "Submit Studio Brief"}</span>
                </button>

                <p className="text-[10px] font-mono text-center text-ink/40 dark:text-white/40">
                  By submitting, your data is securely stored in our encrypted portal. We do not spam.
                </p>
              </form>
            )}
          </section>

          {/* RIGHT: FAST-TRACK DIRECT CONTACT CHANNELS & STUDIO SLA */}
          <aside className="lg:col-span-5 space-y-6">
            
            {/* Direct Connect Box */}
            <div className="p-6 sm:p-8 rounded-3xl border border-ink/10 dark:border-white/10 bg-surface/40 dark:bg-surface/10 backdrop-blur-xl space-y-6 shadow-md">
              <div className="space-y-1 border-b border-ink/10 dark:border-white/10 pb-4">
                <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-accent block">
                  REAL-TIME CHANNELS
                </span>
                <h3 className="text-xl font-display font-bold text-ink dark:text-white">
                  Direct Line with Leads
                </h3>
                <p className="text-xs font-mono text-ink/60 dark:text-white/60">
                  Prefer a conversational kickoff? Ping us across our verified studio channels.
                </p>
              </div>

              {/* WhatsApp Card */}
              <a
                href="https://wa.me/917604969891"
                target="_blank"
                rel="noreferrer"
                className="p-4 rounded-2xl border border-emerald-500/20 bg-[#25D366]/5 hover:bg-[#25D366]/10 flex items-center justify-between transition-all group"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#25D366]/20 text-[#25D366] flex items-center justify-center">
                    <MessageCircle size={20} />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#25D366] block">
                      FASTEST RESPONSE
                    </span>
                    <h4 className="text-sm font-display font-bold text-ink dark:text-white">
                      WhatsApp Studio Chat
                    </h4>
                    <span className="text-xs font-mono text-ink/60 dark:text-white/60">
                      +91 76049 69891
                    </span>
                  </div>
                </div>
                <ArrowUpRight size={16} className="text-[#25D366] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>

              {/* Instagram Card */}
              <a
                href="https://www.instagram.com/editablecompany.co.in"
                target="_blank"
                rel="noreferrer"
                className="p-4 rounded-2xl border border-[#E4405F]/20 bg-[#E4405F]/5 hover:bg-[#E4405F]/10 flex items-center justify-between transition-all group"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#E4405F]/20 text-[#E4405F] flex items-center justify-center">
                    <Instagram size={20} />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#E4405F] block">
                      CREATIVE LOGS
                    </span>
                    <h4 className="text-sm font-display font-bold text-ink dark:text-white">
                      Instagram DM
                    </h4>
                    <span className="text-xs font-mono text-ink/60 dark:text-white/60">
                      @editablecompany.co.in
                    </span>
                  </div>
                </div>
                <ArrowUpRight size={16} className="text-[#E4405F] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>

              {/* Email Card */}
              <a
                href="mailto:editablecreativestudio@gmail.com"
                className="p-4 rounded-2xl border border-ink/10 dark:border-white/10 bg-ink/5 dark:bg-white/5 hover:bg-ink/10 flex items-center justify-between transition-all group"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-accent/10 text-accent flex items-center justify-center">
                    <Mail size={18} />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-ink/50 dark:text-white/50 block">
                      DIRECT INBOX
                    </span>
                    <h4 className="text-sm font-display font-bold text-ink dark:text-white">
                      editablecreativestudio@gmail.com
                    </h4>
                    <span className="text-xs font-mono text-ink/60 dark:text-white/60">
                      General RFPs &amp; Partnerships
                    </span>
                  </div>
                </div>
                <ArrowUpRight size={16} className="text-ink/60 dark:text-white/60 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>

            </div>

            {/* Studio Commitment & SLA Guarantee */}
            <div className="p-6 rounded-3xl border border-ink/10 dark:border-white/10 bg-surface/30 dark:bg-surface/5 backdrop-blur-xl space-y-4">
              <div className="flex items-center gap-2 text-accent">
                <ShieldCheck size={18} />
                <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-ink dark:text-white">
                  Editable Studio SLA
                </h4>
              </div>

              <ul className="space-y-3 text-xs font-mono text-ink/70 dark:text-white/70">
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                  <span><strong>24-Hour Review Gate:</strong> Inquiries receive a direct feasibility assessment from a lead within one business day.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                  <span><strong>NDA Guarantee:</strong> All initial briefs and proprietary intellectual property are strictly guarded.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                  <span><strong>Transparent Fixed Sprints:</strong> No hidden hourly surprises. Clear milestones and verified deliverables.</span>
                </li>
              </ul>
            </div>

          </aside>

        </div>

      </div>
    </PageTransition>
  );
}
