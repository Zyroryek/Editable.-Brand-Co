import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Link, useNavigate } from "react-router-dom";
import PageTransition from "../components/PageTransition";
import TextReveal from "../components/TextReveal";
import BrandToWebsiteSystem from "../components/BrandToWebsiteSystem";
import EditableLabsSection from "../components/EditableLabsSection";
import {
  PRODUCTIZED_SPRINTS,
  SPECIALIZED_OFFERINGS,
  EDITABLE_CARE_TIERS,
  PackageItem
} from "../data/studioData";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Sparkles,
  ShieldCheck,
  Zap,
  Layers,
  ChevronRight,
  X,
  HelpCircle,
  Calendar
} from "lucide-react";

export default function Packages() {
  const [activeTab, setActiveTab] = useState<"sprints" | "specialized" | "care">("sprints");
  const [quickBookingPackage, setQuickBookingPackage] = useState<PackageItem | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const navigate = useNavigate();

  const [quickForm, setQuickForm] = useState({
    name: "",
    email: "",
    phone: "",
    businessName: "",
    details: ""
  });

  const handleQuickSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickBookingPackage || !quickForm.name || !quickForm.email) return;

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: quickForm.name.trim(),
          email: quickForm.email.trim(),
          phone: quickForm.phone.trim(),
          businessName: quickForm.businessName.trim() || "N/A",
          package: quickBookingPackage.name,
          details: `[Quick Package Sprint Request: ${quickBookingPackage.name} (${quickBookingPackage.price}${quickBookingPackage.pricePeriod || ""})] Target: ${quickBookingPackage.target}. Requirements: ${quickForm.details.trim() || "Standard sprint scope requested."}`
        })
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to submit project request");
      }

      setIsSuccess(true);
    } catch (err: any) {
      console.error("Submission error:", err);
      alert(err?.message || "Failed to submit inquiry. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <PageTransition>
      <div className="min-h-screen pt-12 sm:pt-16 md:pt-20 pb-24 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 flex flex-col">
        
        {/* 1. ARCHITECTURAL OVERVIEW & POSITIONING */}
        <header className="mb-12 sm:mb-16 md:mb-20 text-center max-w-4xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-ink/10 dark:border-white/10 bg-surface/60 dark:bg-zinc-900/60 backdrop-blur-xl shadow-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-ping" />
            <span className="text-[11px] font-mono font-bold uppercase tracking-[0.25em] text-ink/70 dark:text-white/70">
              EDITABLE CREATIVE STUDIO // ENGAGEMENT ARCHITECTURE
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-[5.5vw] font-display font-black uppercase tracking-[-0.03em] leading-[0.96] text-ink">
            We build brands <span className="text-ink/30 dark:text-white/30">&amp;</span><br />
            digital experiences<br />
            that people remember.
          </h1>

          <p className="text-sm sm:text-base md:text-xl text-ink/75 dark:text-white/75 font-light leading-relaxed max-w-2xl mx-auto">
            Bridging Brand, Interface, Code, and Motion into one fluid creative system. We turn raw ideas into launch-ready digital products.
          </p>

          {/* Quick Studio Telemetry Badges */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2 text-[11px] font-mono text-ink/60 dark:text-white/60">
            <span className="px-3 py-1 rounded-full bg-ink/5 dark:bg-white/5 border border-ink/10 dark:border-white/10">
              ⚡ Zero-Downtime Releases
            </span>
            <span className="px-3 py-1 rounded-full bg-ink/5 dark:bg-white/5 border border-ink/10 dark:border-white/10">
              💎 Figma Tokens &rarr; Production Code
            </span>
            <span className="px-3 py-1 rounded-full bg-ink/5 dark:bg-white/5 border border-ink/10 dark:border-white/10">
              🛡️ Transparent Fixed Sprint Figures
            </span>
          </div>
        </header>

        {/* 2. SIGNATURE PROCESS SECTION: "THE BRAND-TO-WEBSITE SYSTEM" */}
        <BrandToWebsiteSystem />

        {/* 3. PRICING & PACKAGES SECTION: "SELECTED ENGAGEMENTS" */}
        <section id="engagements" className="mt-8 sm:mt-12 space-y-12">
          
          {/* Section Heading & Interactive Tab Nav */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-ink/10 dark:border-white/10">
            <div className="space-y-2">
              <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-accent font-bold block">
                [ PRODUCTION-GRADE TIERS ]
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold uppercase text-ink tracking-tight">
                Selected Engagements
              </h2>
              <p className="text-xs sm:text-sm text-ink/60 dark:text-white/60 font-light max-w-md">
                Transparent sprint structures tailored for modern founders, ambitious teams, and fast-scaling products.
              </p>
            </div>

            {/* Segmented Interactive Tabs */}
            <div className="inline-flex p-1.5 rounded-2xl bg-ink/5 dark:bg-white/5 border border-ink/10 dark:border-white/10 self-start md:self-auto overflow-x-auto max-w-full">
              {[
                { id: "sprints", label: "Launch Sprints", count: "04" },
                { id: "specialized", label: "Specialized Add-ons", count: "03" },
                { id: "care", label: "Editable Care", count: "03" }
              ].map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`px-4 sm:px-5 py-2.5 rounded-xl text-xs font-mono uppercase tracking-wider font-bold transition-all relative flex items-center gap-2 cursor-pointer whitespace-nowrap ${
                      isActive
                        ? "text-ink dark:text-white bg-bg dark:bg-zinc-900 shadow-md border border-ink/10 dark:border-white/15"
                        : "text-ink/60 dark:text-white/60 hover:text-ink dark:hover:text-white"
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${isActive ? "bg-accent text-white" : "bg-ink/10 dark:bg-white/10 text-ink/50 dark:text-white/50"}`}>
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* TAB 1: PRODUCTIZED LAUNCH SPRINTS */}
          {activeTab === "sprints" && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch"
            >
              {PRODUCTIZED_SPRINTS.map((item) => (
                <EngagementCard
                  key={item.id}
                  item={item}
                  onQuickBook={(pkg) => setQuickBookingPackage(pkg)}
                />
              ))}
            </motion.div>
          )}

          {/* TAB 2: SPECIALIZED ADD-ONS & AUDITS */}
          {activeTab === "specialized" && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch"
            >
              {SPECIALIZED_OFFERINGS.map((item) => (
                <EngagementCard
                  key={item.id}
                  item={item}
                  onQuickBook={(pkg) => setQuickBookingPackage(pkg)}
                />
              ))}
            </motion.div>
          )}

          {/* TAB 3: EDITABLE CARE (RECURRING RETAINERS) */}
          {activeTab === "care" && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch"
            >
              {EDITABLE_CARE_TIERS.map((item) => (
                <EngagementCard
                  key={item.id}
                  item={item}
                  onQuickBook={(pkg) => setQuickBookingPackage(pkg)}
                />
              ))}
            </motion.div>
          )}

          {/* MICRO-DISCLAIMER */}
          <div className="pt-6 border-t border-ink/10 dark:border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-ink/60 dark:text-white/60 text-center sm:text-left">
            <p className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-accent" />
              <span>All pricing tiers represent base sprint figures. Final project scope and custom deliverables are tailored during discovery.</span>
            </p>
            <Link
              to="/contact"
              className="text-accent hover:underline font-bold uppercase tracking-widest shrink-0 flex items-center gap-1"
            >
              <span>Need a Custom Enterprise Scope?</span>
              <ArrowRight size={13} />
            </Link>
          </div>

        </section>

        {/* 4. TEASER SECTION: "EDITABLE LABS" (FUTURE ROADMAP) */}
        <EditableLabsSection />

        {/* QUICK BOOKING MODAL (For instant booking directly without leaving page) */}
        <AnimatePresence>
          {quickBookingPackage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-md"
            >
              <motion.div
                initial={{ scale: 0.95, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 20 }}
                className="w-full max-w-xl bg-bg dark:bg-zinc-900 border border-ink/10 dark:border-white/15 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden text-ink dark:text-white"
              >
                <div className="absolute top-0 right-0 w-48 h-48 bg-accent/10 rounded-full blur-3xl pointer-events-none" />

                <div className="flex items-start justify-between border-b border-ink/10 dark:border-white/10 pb-4 mb-6">
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-accent block">
                      STUDIO SPRINT KICKOFF
                    </span>
                    <h3 className="text-2xl font-display font-bold text-ink dark:text-white">
                      {quickBookingPackage.name}
                    </h3>
                    <p className="text-xs font-mono text-ink/60 dark:text-white/60 mt-0.5">
                      Starting At {quickBookingPackage.price}{quickBookingPackage.pricePeriod || ""} • {quickBookingPackage.turnaround}
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setQuickBookingPackage(null);
                      setIsSuccess(false);
                    }}
                    className="p-2 rounded-full hover:bg-ink/5 dark:hover:bg-white/10 text-ink/60 dark:text-white/60 cursor-pointer"
                  >
                    <X size={18} />
                  </button>
                </div>

                {isSuccess ? (
                  <div className="py-8 text-center space-y-4">
                    <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-500 mx-auto">
                      <CheckCircle2 size={32} />
                    </div>
                    <h4 className="text-xl font-display font-bold">Inquiry Received</h4>
                    <p className="text-xs font-light text-ink/70 dark:text-white/70 max-w-sm mx-auto">
                      Thank you! Our creative directors have received your project request for <strong className="text-accent">{quickBookingPackage.name}</strong> and will reach out within 24 hours.
                    </p>
                    <button
                      onClick={() => {
                        setQuickBookingPackage(null);
                        setIsSuccess(false);
                      }}
                      className="mt-4 px-6 py-2.5 bg-ink dark:bg-white text-bg dark:text-ink rounded-full text-xs font-mono font-bold uppercase tracking-widest cursor-pointer"
                    >
                      Done
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleQuickSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] font-mono uppercase font-bold text-ink/60 dark:text-white/60 block mb-1">
                          Your Name *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Alex Morgan"
                          value={quickForm.name}
                          onChange={(e) => setQuickForm({ ...quickForm, name: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-ink/15 dark:border-white/15 bg-ink/5 dark:bg-white/5 text-xs font-mono focus:border-accent outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-mono uppercase font-bold text-ink/60 dark:text-white/60 block mb-1">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          placeholder="alex@company.com"
                          value={quickForm.email}
                          onChange={(e) => setQuickForm({ ...quickForm, email: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-ink/15 dark:border-white/15 bg-ink/5 dark:bg-white/5 text-xs font-mono focus:border-accent outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] font-mono uppercase font-bold text-ink/60 dark:text-white/60 block mb-1">
                          Phone / WhatsApp
                        </label>
                        <input
                          type="tel"
                          placeholder="+91 98765 43210"
                          value={quickForm.phone}
                          onChange={(e) => setQuickForm({ ...quickForm, phone: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-ink/15 dark:border-white/15 bg-ink/5 dark:bg-white/5 text-xs font-mono focus:border-accent outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-mono uppercase font-bold text-ink/60 dark:text-white/60 block mb-1">
                          Company / Brand
                        </label>
                        <input
                          type="text"
                          placeholder="Brand name or URL"
                          value={quickForm.businessName}
                          onChange={(e) => setQuickForm({ ...quickForm, businessName: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-ink/15 dark:border-white/15 bg-ink/5 dark:bg-white/5 text-xs font-mono focus:border-accent outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-[10px] font-mono uppercase font-bold text-ink/60 dark:text-white/60 block mb-1">
                        Project Brief or Specific Objectives
                      </label>
                      <textarea
                        rows={3}
                        placeholder="Tell us about your brand goals, preferred timeline, or existing digital assets..."
                        value={quickForm.details}
                        onChange={(e) => setQuickForm({ ...quickForm, details: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-ink/15 dark:border-white/15 bg-ink/5 dark:bg-white/5 text-xs font-mono focus:border-accent outline-none resize-none"
                      />
                    </div>

                    <div className="pt-2 flex items-center justify-between gap-3">
                      <Link
                        to={`/contact?package=${quickBookingPackage.ctaParam}`}
                        className="text-[11px] font-mono text-accent hover:underline uppercase tracking-wider"
                      >
                        Open Full Contact Form &rarr;
                      </Link>

                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => setQuickBookingPackage(null)}
                          className="px-4 py-2.5 rounded-full text-xs font-mono border border-ink/10 dark:border-white/10 hover:bg-ink/5 cursor-pointer"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="px-6 py-2.5 bg-accent text-white rounded-full text-xs font-mono font-bold uppercase tracking-wider hover:opacity-90 transition-all cursor-pointer disabled:opacity-50"
                        >
                          {isSubmitting ? "Routing..." : "Confirm & Send"}
                        </button>
                      </div>
                    </div>
                  </form>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </PageTransition>
  );
}

// Sub-Component: Engagement Card with Distinctive Hierarchies
interface EngagementCardProps {
  key?: React.Key;
  item: PackageItem;
  onQuickBook: (pkg: PackageItem) => void;
}

function EngagementCard({
  item,
  onQuickBook
}: EngagementCardProps) {
  const isFeatured = item.isFeatured;

  return (
    <article
      className={`p-6 sm:p-7 rounded-3xl flex flex-col justify-between transition-all duration-300 relative overflow-hidden group shadow-lg ${
        isFeatured
          ? "border-2 border-accent bg-surface/80 dark:bg-zinc-900/90 shadow-accent/15"
          : "border border-ink/10 dark:border-white/10 bg-surface/50 dark:bg-surface/10 hover:border-accent/50"
      }`}
    >
      {/* Featured Card Ambient Highlight */}
      {isFeatured && (
        <div className="absolute -top-12 -right-12 w-48 h-48 bg-accent/20 rounded-full blur-3xl pointer-events-none" />
      )}

      <div className="space-y-5 relative z-10">
        
        {/* Card Header: Number, Turnaround, & Badges */}
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-mono font-bold text-ink/40 dark:text-white/40">
            {item.num}
          </span>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded-full bg-ink/5 dark:bg-white/5 text-ink/60 dark:text-white/60 border border-ink/5 dark:border-white/5">
              <Clock size={10} />
              <span>{item.turnaround}</span>
            </span>
          </div>
        </div>

        {/* Featured Badge Pill */}
        {item.badge && (
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-accent to-accent-alt text-white text-[10px] font-mono font-bold uppercase tracking-wider shadow-sm">
            <Sparkles size={11} />
            <span>{item.badge}</span>
          </div>
        )}

        {/* Package Title & Starting At Price */}
        <div>
          <h3 className="text-2xl font-display font-bold uppercase tracking-tight text-ink dark:text-white group-hover:text-accent transition-colors">
            {item.name}
          </h3>
          <p className="text-[11px] font-mono text-ink/50 dark:text-white/50 uppercase tracking-wider mt-1">
            Target: {item.target}
          </p>
        </div>

        {/* Pricing Segment */}
        <div className="pt-2 pb-1 border-y border-ink/5 dark:border-white/5 flex items-baseline gap-1.5">
          <span className="text-xs font-mono uppercase text-ink/40 dark:text-white/40">Starting At</span>
          <span className="text-2xl sm:text-3xl font-display font-black text-ink dark:text-white">
            {item.price}
          </span>
          {item.pricePeriod && (
            <span className="text-xs font-mono text-ink/50 dark:text-white/50">{item.pricePeriod}</span>
          )}
        </div>

        {/* Brief Narrative */}
        <p className="text-xs text-ink/70 dark:text-white/70 font-light leading-relaxed">
          {item.desc}
        </p>

        {/* Inclusions Checklist */}
        <div className="space-y-2 pt-2">
          <span className="text-[10px] font-mono uppercase tracking-widest text-ink/40 dark:text-white/40 font-bold block">
            KEY INCLUSIONS
          </span>
          <ul className="space-y-2">
            {item.includes.map((inc, i) => (
              <li key={i} className="flex items-start gap-2 text-xs text-ink/80 dark:text-white/80 font-mono">
                <CheckCircle2 size={13} className="text-accent shrink-0 mt-0.5" />
                <span className="leading-snug">{inc}</span>
              </li>
            ))}
          </ul>
        </div>

      </div>

      {/* Card Action Buttons */}
      <div className="pt-6 mt-6 border-t border-ink/10 dark:border-white/10 space-y-2 relative z-10">
        <Link
          to={`/contact?package=${item.ctaParam}`}
          className={`w-full py-3.5 px-4 rounded-2xl text-xs font-mono uppercase tracking-[0.16em] font-bold transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-sm ${
            isFeatured
              ? "bg-accent hover:bg-accent/90 text-white shadow-accent/25"
              : "bg-ink dark:bg-white text-bg dark:text-ink hover:bg-accent dark:hover:bg-accent hover:text-white dark:hover:text-white"
          }`}
        >
          <span>{item.ctaText}</span>
          <ArrowRight size={13} />
        </Link>

        <button
          type="button"
          onClick={() => onQuickBook(item)}
          className="w-full py-2 text-[10px] font-mono uppercase tracking-widest text-ink/50 dark:text-white/50 hover:text-accent dark:hover:text-accent transition-colors flex items-center justify-center gap-1 cursor-pointer"
        >
          <span>Quick Reserve / Instant Inquire</span>
          <ArrowUpRight size={11} />
        </button>
      </div>

    </article>
  );
}
