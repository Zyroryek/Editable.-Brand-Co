import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { BRAND_TO_WEBSITE_SYSTEM } from "../data/studioData";
import { CheckCircle2, ChevronRight, Sparkles, Layers, Cpu, Compass, Activity } from "lucide-react";

const STEP_ICONS = [
  Compass,     // 01 Discover & Identity
  Layers,      // 02 Digital Architecture
  Cpu,         // 03 Engineering & Web
  Activity,    // 04 Kinetic Layer
  Sparkles     // 05 Launch & Care
];

const STEP_THEMES = [
  { text: "text-amber-600 dark:text-amber-400", bg: "bg-amber-500/10", border: "border-amber-500/20" },
  { text: "text-indigo-600 dark:text-indigo-400", bg: "bg-indigo-500/10", border: "border-indigo-500/20" },
  { text: "text-[#0071e3] dark:text-[#2997ff]", bg: "bg-[#0071e3]/10", border: "border-[#0071e3]/20" },
  { text: "text-sky-600 dark:text-sky-400", bg: "bg-sky-500/10", border: "border-sky-500/20" },
  { text: "text-emerald-600 dark:text-emerald-400", bg: "bg-emerald-500/10", border: "border-emerald-500/20" }
];

export default function BrandToWebsiteSystem() {
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);
  const activeStep = BRAND_TO_WEBSITE_SYSTEM[activeStepIndex];
  const Icon = STEP_ICONS[activeStepIndex] || Sparkles;
  const currentTheme = STEP_THEMES[activeStepIndex] || STEP_THEMES[0];

  return (
    <section className="w-full my-16 py-16 px-6 sm:px-10 rounded-[32px] border border-black/[0.06] dark:border-white/[0.08] bg-surface/70">
      
      {/* Header & Framework Intro */}
      <div className="max-w-2xl mx-auto text-center space-y-3 mb-12">
        <span className="theme-pill-azure">
          Proprietary Process
        </span>

        <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-ink">
          The Brand-to-Website System
        </h2>

        <p className="text-sm text-muted max-w-xl mx-auto leading-relaxed">
          Five sequential phases designed to move from initial discovery to high-speed, production-grade deployment.
        </p>
      </div>

      {/* Process Step Tabs (Apple-Style Segmented Navigation) */}
      <div className="max-w-4xl mx-auto mb-8">
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 p-1.5 rounded-2xl bg-black/[0.04] dark:bg-white/[0.06]">
          {BRAND_TO_WEBSITE_SYSTEM.map((step, idx) => {
            const StepIcon = STEP_ICONS[idx] || Sparkles;
            const isActive = activeStepIndex === idx;
            const stepTheme = STEP_THEMES[idx];

            return (
              <button
                key={step.step}
                onClick={() => setActiveStepIndex(idx)}
                className={`p-3.5 rounded-xl text-left transition-all cursor-pointer ${
                  isActive
                    ? "bg-white dark:bg-[#1d1d1f] text-ink shadow-sm font-medium"
                    : "text-muted hover:text-ink"
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className={`text-[11px] font-semibold ${isActive ? stepTheme.text : "text-neutral-400"}`}>
                    0{idx + 1}
                  </span>
                  <StepIcon size={14} className={isActive ? stepTheme.text : "text-neutral-400"} />
                </div>
                <div className="text-xs font-medium truncate">
                  {step.title}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Phase Details */}
      <div className="max-w-4xl mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStep.step}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="p-8 sm:p-10 rounded-[24px] border border-black/[0.06] dark:border-white/[0.08] bg-white dark:bg-[#151924] shadow-sm"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              {/* Left Column: Number & Description */}
              <div className="lg:col-span-7 space-y-4">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full ${currentTheme.bg} ${currentTheme.text} flex items-center justify-center border ${currentTheme.border}`}>
                    <Icon size={18} />
                  </div>
                  <div>
                    <span className="text-xs text-muted block">
                      Phase 0{activeStepIndex + 1} of 05
                    </span>
                    <h3 className="text-2xl font-semibold text-ink">
                      {activeStep.title}
                    </h3>
                  </div>
                </div>

                <p className="text-sm text-muted leading-relaxed">
                  {activeStep.description}
                </p>
              </div>

              {/* Right Column: Key Deliverables Checklist */}
              <div className="lg:col-span-5 p-6 rounded-[20px] bg-surface dark:bg-[#181d2a] border border-black/[0.04] dark:border-white/[0.06]">
                <span className="text-xs font-semibold text-ink block mb-3 uppercase tracking-wider">
                  Phase Outputs
                </span>
                <ul className="space-y-2.5">
                  {activeStep.deliverables.map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2.5 text-xs text-neutral-600 dark:text-neutral-300">
                      <CheckCircle2 size={14} className="text-[#0071e3] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>
          </motion.div>
        </AnimatePresence>
      </div>

    </section>
  );
}
