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

export default function BrandToWebsiteSystem() {
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);
  const activeStep = BRAND_TO_WEBSITE_SYSTEM[activeStepIndex];
  const Icon = STEP_ICONS[activeStepIndex] || Sparkles;

  return (
    <section className="w-full my-12 py-10 sm:py-12 px-6 sm:px-8 lg:px-10 rounded-[2px] border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#181818] shadow-xs">
      
      {/* Header & Framework Intro */}
      <div className="max-w-3xl mx-auto text-center space-y-3 mb-10">
        <span className="text-xs font-semibold uppercase tracking-wider text-accent block">
          Proprietary Process
        </span>

        <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-neutral-900 dark:text-white">
          The Brand-to-Website System
        </h2>

        <p className="text-sm text-neutral-500 dark:text-neutral-400 max-w-xl mx-auto leading-relaxed">
          Five sequential phases designed to move from discovery to production-grade deployment with zero fluff.
        </p>
      </div>

      {/* Process Step Tabs (Microsoft-Style Segmented Navigation) */}
      <div className="max-w-4xl mx-auto mb-8">
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 p-1.5 rounded-[2px] bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700">
          {BRAND_TO_WEBSITE_SYSTEM.map((step, idx) => {
            const StepIcon = STEP_ICONS[idx] || Sparkles;
            const isActive = activeStepIndex === idx;

            return (
              <button
                key={step.step}
                onClick={() => setActiveStepIndex(idx)}
                className={`p-3 rounded-[2px] text-left transition-all cursor-pointer ${
                  isActive
                    ? "bg-white dark:bg-[#1a1a1a] text-neutral-900 dark:text-white shadow-xs border border-neutral-200 dark:border-neutral-700"
                    : "text-neutral-500 hover:text-neutral-900 dark:hover:text-white"
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className={`text-[11px] font-semibold ${isActive ? "text-accent" : "text-neutral-400"}`}>
                    Phase {idx + 1}
                  </span>
                  <StepIcon size={14} className={isActive ? "text-accent" : "text-neutral-400"} />
                </div>
                <div className="text-xs font-semibold truncate">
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
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="p-6 sm:p-8 rounded-[2px] border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-[#1e1e1e]"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              
              {/* Left Column: Number & Description */}
              <div className="lg:col-span-7 space-y-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-[2px] bg-accent/10 flex items-center justify-center text-accent">
                    <Icon size={16} />
                  </div>
                  <div>
                    <span className="text-[11px] text-neutral-400 block font-medium">
                      Phase {activeStepIndex + 1} of 5
                    </span>
                    <h3 className="text-xl font-semibold text-neutral-900 dark:text-white">
                      {activeStep.title}
                    </h3>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                  {activeStep.description}
                </p>
              </div>

              {/* Right Column: Key Deliverables Checklist */}
              <div className="lg:col-span-5 p-4 rounded-[2px] bg-white dark:bg-[#141414] border border-neutral-200 dark:border-neutral-800">
                <span className="text-xs font-semibold text-neutral-900 dark:text-white block mb-3">
                  Phase Outputs:
                </span>
                <ul className="space-y-2">
                  {activeStep.deliverables.map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-xs text-neutral-600 dark:text-neutral-300">
                      <CheckCircle2 size={13} className="text-accent shrink-0" />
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
