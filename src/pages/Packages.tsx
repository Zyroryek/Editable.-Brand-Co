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
      <div className="min-h-screen pt-8 sm:pt-12 md:pt-16 pb-20 max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 flex flex-col">
        
        {/* 1. Header & Overview */}
        <header className="mb-10 text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[2px] bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            <span className="text-xs font-semibold tracking-normal text-neutral-800 dark:text-neutral-200">
              Services &amp; Packages Pricing Guide
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight text-neutral-900 dark:text-white leading-[1.15]">
            Productized Design &amp; Web Engagements
          </h1>

          <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed max-w-2xl mx-auto">
            Fixed scope, transparent pricing, and rapid sprint timelines for founders and fast-moving teams. Zero guesswork, zero agency bloat.
          </p>
        </header>

        {/* 2. Process Section */}
        <BrandToWebsiteSystem />

        {/* 3. Engagements & Pricing Section */}
        <section id="engagements" className="mt-8 space-y-8">
          
          {/* Tabs Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-neutral-200 dark:border-neutral-800">
            <div>
              <h2 className="text-xl sm:text-2xl font-semibold text-neutral-900 dark:text-white">
                Available Sprint Packages
              </h2>
              <p className="text-xs text-neutral-500 dark:text-neutral-400">
                Select an engagement category to review detailed deliverables and pricing.
              </p>
            </div>

            {/* Microsoft Segmented Tab Switcher */}
            <div className="inline-flex p-1 rounded-[2px] bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 self-start sm:self-auto">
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
                    className={`px-3 py-1.5 rounded-[2px] text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                      isActive
                        ? "bg-white dark:bg-[#1a1a1a] text-neutral-900 dark:text-white shadow-xs"
                        : "text-neutral-600 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white"
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span className={`text-[10px] px-1.5 py-0.2 rounded-[2px] ${isActive ? "bg-accent text-white" : "bg-neutral-200 dark:bg-neutral-700 text-neutral-600 dark:text-neutral-300"}`}>
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 items-stretch">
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
          </div>

          {/* Micro Disclaimer Banner */}
          <div className="p-4 rounded-[2px] bg-neutral-50 dark:bg-[#181818] border border-neutral-200 dark:border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-neutral-600 dark:text-neutral-300">
            <div className="flex items-center gap-2">
              <ShieldCheck size={14} className="text-accent shrink-0" />
              <span>All packages include initial consultation, production-ready code/assets, and warranty support.</span>
            </div>
            <Link
              to="/contact"
              className="text-accent font-semibold hover:underline flex items-center gap-1 shrink-0"
            >
              <span>Need custom enterprise scope?</span>
              <ChevronRight size={13} />
            </Link>
          </div>

        </section>

        {/* 4. Labs Section */}
        <EditableLabsSection />

        {/* Quick Booking Modal */}
        <AnimatePresence>
          {quickBookingPackage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs"
            >
              <motion.div
                initial={{ scale: 0.98, y: 10 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.98, y: 10 }}
                className="w-full max-w-lg bg-white dark:bg-[#181818] border border-neutral-200 dark:border-neutral-700 rounded-[2px] p-6 shadow-xl relative text-neutral-900 dark:text-white"
              >
                <div className="flex items-start justify-between border-b border-neutral-200 dark:border-neutral-700 pb-3 mb-4">
                  <div>
                    <span className="text-[11px] font-semibold text-accent block">
                      Sprint Request
                    </span>
                    <h3 className="text-lg font-semibold text-neutral-900 dark:text-white">
                      {quickBookingPackage.name}
                    </h3>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
                      Starting at {quickBookingPackage.price}{quickBookingPackage.pricePeriod || ""} • {quickBookingPackage.turnaround}
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setQuickBookingPackage(null);
                      setIsSuccess(false);
                    }}
                    className="p-1.5 rounded-[2px] hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-500 cursor-pointer"
                  >
                    <X size={16} />
                  </button>
                </div>

                {isSuccess ? (
                  <div className="py-8 text-center space-y-3">
                    <div className="w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
                      <CheckCircle2 size={24} />
                    </div>
                    <h4 className="text-base font-semibold text-neutral-900 dark:text-white">
                      Inquiry Received!
                    </h4>
                    <p className="text-xs text-neutral-600 dark:text-neutral-300 max-w-xs mx-auto">
                      Our studio lead will review your project requirements and follow up within 12 business hours.
                    </p>
                    <button
                      onClick={() => {
                        setQuickBookingPackage(null);
                        setIsSuccess(false);
                      }}
                      className="mt-3 px-4 py-2 bg-accent text-white text-xs font-semibold rounded-[2px]"
                    >
                      Close Window
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleQuickSubmit} className="space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1">
                          Your Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={quickForm.name}
                          onChange={(e) => setQuickForm({ ...quickForm, name: e.target.value })}
                          placeholder="Alex Morgan"
                          className="w-full px-3 py-2 text-xs border border-neutral-300 dark:border-neutral-700 rounded-[2px] bg-white dark:bg-[#121212] focus:outline-none focus:border-accent"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          value={quickForm.email}
                          onChange={(e) => setQuickForm({ ...quickForm, email: e.target.value })}
                          placeholder="alex@company.com"
                          className="w-full px-3 py-2 text-xs border border-neutral-300 dark:border-neutral-700 rounded-[2px] bg-white dark:bg-[#121212] focus:outline-none focus:border-accent"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1">
                          Phone / WhatsApp
                        </label>
                        <input
                          type="tel"
                          value={quickForm.phone}
                          onChange={(e) => setQuickForm({ ...quickForm, phone: e.target.value })}
                          placeholder="+91 98765 43210"
                          className="w-full px-3 py-2 text-xs border border-neutral-300 dark:border-neutral-700 rounded-[2px] bg-white dark:bg-[#121212] focus:outline-none focus:border-accent"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1">
                          Company / Project Name
                        </label>
                        <input
                          type="text"
                          value={quickForm.businessName}
                          onChange={(e) => setQuickForm({ ...quickForm, businessName: e.target.value })}
                          placeholder="Acme Corp"
                          className="w-full px-3 py-2 text-xs border border-neutral-300 dark:border-neutral-700 rounded-[2px] bg-white dark:bg-[#121212] focus:outline-none focus:border-accent"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1">
                        Brief Project Overview
                      </label>
                      <textarea
                        rows={2}
                        value={quickForm.details}
                        onChange={(e) => setQuickForm({ ...quickForm, details: e.target.value })}
                        placeholder="Tell us what you are building, target timeline, and goals..."
                        className="w-full px-3 py-2 text-xs border border-neutral-300 dark:border-neutral-700 rounded-[2px] bg-white dark:bg-[#121212] focus:outline-none focus:border-accent resize-none"
                      />
                    </div>

                    <div className="pt-2 flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setQuickBookingPackage(null)}
                        className="px-4 py-2 text-xs font-medium text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-[2px] transition-colors"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="px-5 py-2 bg-accent hover:bg-accent-alt text-white text-xs font-semibold rounded-[2px] transition-colors disabled:opacity-50"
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

// Sub-Component: Engagement Card in Microsoft Fluent Design
interface EngagementCardProps {
  key?: React.Key;
  item: PackageItem;
  onQuickBook: (pkg: PackageItem) => void;
}

function EngagementCard({ item, onQuickBook }: EngagementCardProps) {
  const isFeatured = item.isFeatured;

  return (
    <article
      className={`p-6 rounded-[2px] flex flex-col justify-between transition-all bg-white dark:bg-[#1a1a1a] ${
        isFeatured
          ? "border-2 border-accent shadow-sm relative"
          : "border border-neutral-200 dark:border-neutral-800 hover:border-neutral-300 dark:hover:border-neutral-700 hover:shadow-sm"
      }`}
    >
      <div className="space-y-4">
        
        {/* Header: Badge & Turnaround */}
        <div className="flex items-center justify-between gap-2">
          {item.badge ? (
            <span className="text-[11px] font-semibold px-2 py-0.5 rounded-[2px] bg-accent text-white">
              {item.badge.split("•")[0]}
            </span>
          ) : (
            <span className="text-[11px] text-neutral-400 font-semibold">
              {item.num}
            </span>
          )}
          <span className="text-xs text-neutral-500 dark:text-neutral-400 flex items-center gap-1">
            <Clock size={11} />
            <span>{item.turnaround}</span>
          </span>
        </div>

        {/* Title & Target */}
        <div>
          <h3 className="text-lg font-semibold text-neutral-900 dark:text-white group-hover:text-accent transition-colors">
            {item.name}
          </h3>
          <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
            For {item.target}
          </p>
        </div>

        {/* Price Row */}
        <div className="py-2 border-y border-neutral-100 dark:border-neutral-800/80 flex items-baseline gap-1.5">
          <span className="text-xs text-neutral-500">Starting at</span>
          <span className="text-2xl font-bold text-neutral-900 dark:text-white">
            {item.price}
          </span>
          {item.pricePeriod && (
            <span className="text-xs text-neutral-500">{item.pricePeriod}</span>
          )}
        </div>

        {/* Brief Narrative */}
        <p className="text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed">
          {item.desc}
        </p>

        {/* Inclusions */}
        <div className="space-y-2 pt-1">
          <span className="text-[11px] font-semibold text-neutral-800 dark:text-neutral-200 uppercase tracking-wider block">
            What&apos;s Included
          </span>
          <ul className="space-y-1.5">
            {item.includes.map((inc, i) => (
              <li key={i} className="flex items-start gap-2 text-xs text-neutral-600 dark:text-neutral-300">
                <CheckCircle2 size={13} className="text-accent shrink-0 mt-0.5" />
                <span className="leading-snug">{inc}</span>
              </li>
            ))}
          </ul>
        </div>

      </div>

      {/* Buttons */}
      <div className="pt-6 mt-6 border-t border-neutral-200 dark:border-neutral-800 space-y-2">
        <Link
          to={`/contact?package=${item.ctaParam}`}
          className={`w-full py-2.5 px-4 rounded-[2px] text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 cursor-pointer ${
            isFeatured
              ? "bg-accent hover:bg-accent-alt text-white shadow-xs"
              : "bg-neutral-900 hover:bg-neutral-800 text-white dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-100"
          }`}
        >
          <span>{item.ctaText}</span>
          <ArrowRight size={13} />
        </Link>

        <button
          type="button"
          onClick={() => onQuickBook(item)}
          className="w-full py-1.5 text-xs text-neutral-500 hover:text-accent dark:hover:text-accent transition-colors flex items-center justify-center gap-1 cursor-pointer"
        >
          <span>Instant Inquire</span>
          <ChevronRight size={12} />
        </button>
      </div>

    </article>
  );
}
