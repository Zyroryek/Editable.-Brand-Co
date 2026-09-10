import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Link } from "react-router-dom";
import PageTransition from "../components/PageTransition";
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
  ChevronRight,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Zap,
  X
} from "lucide-react";
import {
  ScrollSection,
  ScrollTypography,
  ScrollStaggerGroup,
} from "../components/ScrollReveal";

export default function Packages() {
  const [activeTab, setActiveTab] = useState<"sprints" | "specialized" | "care">("sprints");
  const [quickBookingPackage, setQuickBookingPackage] = useState<PackageItem | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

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
      <div className="min-h-screen pt-12 sm:pt-16 pb-24 w-full max-w-[1600px] 2xl:max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 flex flex-col">
        
        {/* 1. Apple Header & Overview */}
        <header className="mb-14 text-center max-w-3xl mx-auto space-y-3">
          <span className="theme-pill-azure">
            Pricing &amp; Engagements
          </span>

          <ScrollTypography
            as="h1"
            staggerWords
            text="Productized Design &amp; Web Engagements."
            className="text-4xl sm:text-6xl font-semibold tracking-tight text-ink leading-[1.08]"
          />

          <ScrollTypography
            as="p"
            delay={0.12}
            className="text-base sm:text-lg text-muted leading-relaxed max-w-2xl mx-auto font-normal"
          >
            Fixed scope, transparent pricing, and rapid sprint timelines for founders and fast-moving teams. Zero guesswork, zero agency bloat.
          </ScrollTypography>
        </header>

        {/* 2. Process Section */}
        <BrandToWebsiteSystem />

        {/* 3. Engagements & Pricing Section */}
        <ScrollSection id="engagements" className="mt-8 space-y-10" yOffset={24}>
          
          {/* Tabs Bar */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-black/[0.06] dark:border-white/[0.08]">
            <div>
              <h2 className="text-2xl sm:text-3xl font-semibold text-ink">
                Available Sprint Packages
              </h2>
              <p className="text-xs text-muted mt-1">
                Select an engagement category to review detailed deliverables and pricing.
              </p>
            </div>

            {/* Apple Segmented Tab Switcher */}
            <div className="inline-flex p-1 rounded-full bg-black/[0.05] dark:bg-white/[0.1] self-start sm:self-auto">
              {[
                { id: "sprints", label: "Launch Sprints", count: "4" },
                { id: "specialized", label: "Specialized Add-ons", count: "3" },
                { id: "care", label: "Editable Care Retainers", count: "3" }
              ].map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`px-4 py-2 rounded-full text-xs transition-all cursor-pointer flex items-center gap-1.5 ${
                      isActive
                        ? "bg-white dark:bg-[#1d1d1f] text-ink shadow-xs font-medium"
                        : "text-muted hover:text-ink font-normal"
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full ${isActive ? "bg-[#ff5500] text-white" : "bg-black/10 dark:bg-white/10 text-muted"}`}>
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Cards Grid */}
          <ScrollStaggerGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 items-stretch" staggerDelay={0.05}>
            {(activeTab === "sprints"
              ? PRODUCTIZED_SPRINTS
              : activeTab === "specialized"
              ? SPECIALIZED_OFFERINGS
              : EDITABLE_CARE_TIERS
            ).map((item) => (
              <EngagementCard
                key={item.id}
                item={item}
                onQuickBook={(pkg) => setQuickBookingPackage(pkg)}
              />
            ))}
          </ScrollStaggerGroup>

          {/* Micro Disclaimer Banner */}
          <div className="p-6 rounded-[24px] bg-surface dark:bg-[#151924] border border-black/[0.06] dark:border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted">
            <div className="flex items-center gap-2.5">
              <ShieldCheck size={16} className="text-[#ff5500] shrink-0" />
              <span>All packages include initial consultation, production-ready code/assets, and full commercial IP transfer.</span>
            </div>
            <Link
              to="/contact"
              className="apple-link text-xs font-normal"
            >
              <span>Need custom enterprise scope?</span>
              <ChevronRight size={13} />
            </Link>
          </div>

        </ScrollSection>

        {/* 4. Labs Section */}
        <EditableLabsSection />

        {/* Quick Booking Modal */}
        <AnimatePresence>
          {quickBookingPackage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md"
            >
              <motion.div
                initial={{ scale: 0.96, y: 14 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.96, y: 14 }}
                className="w-full max-w-lg bg-white dark:bg-[#1c1c1e] border border-black/[0.08] dark:border-white/[0.1] rounded-[32px] p-8 shadow-2xl relative text-ink"
              >
                <div className="flex items-start justify-between border-b border-black/[0.06] dark:border-white/[0.08] pb-4 mb-5">
                  <div>
                    <span className="text-xs font-semibold text-[#ff5500] block">
                      Sprint Request
                    </span>
                    <h3 className="text-xl font-semibold text-ink mt-0.5">
                      {quickBookingPackage.name}
                    </h3>
                    <p className="text-xs text-muted mt-1">
                      Starting at {quickBookingPackage.price}{quickBookingPackage.pricePeriod || ""} • {quickBookingPackage.turnaround}
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setQuickBookingPackage(null);
                      setIsSuccess(false);
                    }}
                    className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 text-muted cursor-pointer transition-colors"
                  >
                    <X size={18} />
                  </button>
                </div>

                {isSuccess ? (
                  <div className="py-8 text-center space-y-3">
                    <div className="w-14 h-14 rounded-full bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
                      <CheckCircle2 size={28} />
                    </div>
                    <h4 className="text-lg font-semibold text-ink">
                      Inquiry Received
                    </h4>
                    <p className="text-xs text-muted max-w-xs mx-auto">
                      Our studio lead will review your project requirements and follow up within 12 business hours.
                    </p>
                    <button
                      onClick={() => {
                        setQuickBookingPackage(null);
                        setIsSuccess(false);
                      }}
                      className="mt-4 apple-pill-btn text-xs px-6 py-2.5 font-normal"
                    >
                      Close Window
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleQuickSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-medium text-ink mb-1.5">
                          Your Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={quickForm.name}
                          onChange={(e) => setQuickForm({ ...quickForm, name: e.target.value })}
                          placeholder="Alex Morgan"
                          className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-black/[0.03] dark:bg-white/[0.05] border border-black/[0.08] dark:border-white/[0.1] text-ink focus:outline-none focus:border-[#ff5500] transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-ink mb-1.5">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          value={quickForm.email}
                          onChange={(e) => setQuickForm({ ...quickForm, email: e.target.value })}
                          placeholder="alex@company.com"
                          className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-black/[0.03] dark:bg-white/[0.05] border border-black/[0.08] dark:border-white/[0.1] text-ink focus:outline-none focus:border-[#ff5500] transition-colors"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-medium text-ink mb-1.5">
                          Phone / WhatsApp
                        </label>
                        <input
                          type="tel"
                          value={quickForm.phone}
                          onChange={(e) => setQuickForm({ ...quickForm, phone: e.target.value })}
                          placeholder="+91 98765 43210"
                          className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-black/[0.03] dark:bg-white/[0.05] border border-black/[0.08] dark:border-white/[0.1] text-ink focus:outline-none focus:border-[#ff5500] transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-ink mb-1.5">
                          Company / Project Name
                        </label>
                        <input
                          type="text"
                          value={quickForm.businessName}
                          onChange={(e) => setQuickForm({ ...quickForm, businessName: e.target.value })}
                          placeholder="Acme Corp"
                          className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-black/[0.03] dark:bg-white/[0.05] border border-black/[0.08] dark:border-white/[0.1] text-ink focus:outline-none focus:border-[#ff5500] transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-ink mb-1.5">
                        Brief Project Overview
                      </label>
                      <textarea
                        rows={2}
                        value={quickForm.details}
                        onChange={(e) => setQuickForm({ ...quickForm, details: e.target.value })}
                        placeholder="Tell us what you are building, target timeline, and goals..."
                        className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-black/[0.03] dark:bg-white/[0.05] border border-black/[0.08] dark:border-white/[0.1] text-ink focus:outline-none focus:border-[#ff5500] transition-colors resize-none"
                      />
                    </div>

                    <div className="pt-3 flex justify-end gap-3">
                      <button
                        type="button"
                        onClick={() => setQuickBookingPackage(null)}
                        className="px-5 py-2.5 text-xs font-normal text-muted hover:text-ink rounded-full transition-colors"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="apple-pill-btn text-xs px-6 py-2.5 font-normal disabled:opacity-50"
                      >
                        {isSubmitting ? "Submitting..." : "Send Sprint Request"}
                      </button>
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

// Sub-Component: Engagement Card in Apple Design
interface EngagementCardProps {
  key?: React.Key;
  item: PackageItem;
  onQuickBook: (pkg: PackageItem) => void;
}

function EngagementCard({ item, onQuickBook }: EngagementCardProps) {
  const isFeatured = item.isFeatured;

  return (
    <article
      className={`p-7 rounded-[28px] flex flex-col justify-between transition-all duration-300 ${
        isFeatured
          ? "border-2 border-[#ff5500] shadow-md shadow-orange-500/[0.1] bg-white dark:bg-[#151924] relative"
          : "border border-black/[0.06] dark:border-white/[0.08] bg-surface dark:bg-[#151924] hover:shadow-md"
      }`}
    >
      <div className="space-y-4">
        
        {/* Header: Badge & Turnaround */}
        <div className="flex items-center justify-between gap-2">
          {item.badge ? (
            <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#ff5500] text-white shadow-xs">
              {item.badge.split("•")[0]}
            </span>
          ) : (
            <span className="text-xs text-neutral-400 font-medium">
              {item.num}
            </span>
          )}
          <span className="text-xs text-muted flex items-center gap-1">
            <Clock size={12} className="text-neutral-400" />
            <span>{item.turnaround}</span>
          </span>
        </div>

        {/* Title & Target */}
        <div>
          <h3 className="text-lg font-semibold text-ink group-hover:text-[#ff5500] transition-colors">
            {item.name}
          </h3>
          <p className="text-xs text-muted mt-0.5">
            For {item.target}
          </p>
        </div>

        {/* Price Row */}
        <div className="py-2.5 border-y border-black/[0.06] dark:border-white/[0.08] flex items-baseline gap-1.5">
          <span className="text-xs text-muted">Starting at</span>
          <span className="text-2xl font-bold text-ink font-mono">
            {item.price}
          </span>
          {item.pricePeriod && (
            <span className="text-xs text-muted">{item.pricePeriod}</span>
          )}
        </div>

        {/* Brief Narrative */}
        <p className="text-xs text-muted leading-relaxed">
          {item.desc}
        </p>

        {/* Inclusions */}
        <div className="space-y-2 pt-1">
          <span className="text-[11px] font-semibold text-ink uppercase tracking-wider block">
            What&apos;s Included
          </span>
          <ul className="space-y-2">
            {item.includes.map((inc, i) => (
              <li key={i} className="flex items-start gap-2 text-xs text-neutral-600 dark:text-neutral-300">
                <CheckCircle2 size={14} className="text-[#ff5500] shrink-0 mt-0.5" />
                <span className="leading-snug">{inc}</span>
              </li>
            ))}
          </ul>
        </div>

      </div>

      {/* Buttons */}
      <div className="pt-6 mt-6 border-t border-black/[0.06] dark:border-white/[0.08] space-y-2.5">
        <Link
          to={`/contact?package=${item.ctaParam}`}
          className={`w-full py-2.5 px-4 rounded-full text-xs font-normal transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
            isFeatured
              ? "apple-pill-btn"
              : "apple-pill-btn-secondary"
          }`}
        >
          <span>{item.ctaText}</span>
          <ChevronRight size={13} />
        </Link>

        <button
          type="button"
          onClick={() => onQuickBook(item)}
          className="w-full py-1 text-xs text-muted hover:text-[#ff5500] transition-colors flex items-center justify-center gap-1 cursor-pointer font-normal"
        >
          <span>Instant Inquire</span>
          <ChevronRight size={12} />
        </button>
      </div>

    </article>
  );
}
