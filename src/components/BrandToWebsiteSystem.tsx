import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { BRAND_TO_WEBSITE_SYSTEM, ProcessStep } from "../data/studioData";
import {
  Sparkles,
  Layers,
  Code2,
  PlayCircle,
  Rocket,
  CheckCircle2,
  ChevronRight,
  ArrowRight
} from "lucide-react";
import { ScrollSection, ScrollTypography } from "./ScrollReveal";
import { Link } from "react-router-dom";

const STEP_ICONS: Record<string, React.ElementType> = {
  "01": Sparkles,
  "02": Layers,
  "03": Code2,
  "04": PlayCircle,
  "05": Rocket
};

export default function BrandToWebsiteSystem() {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const activeStep: ProcessStep = BRAND_TO_WEBSITE_SYSTEM[activeStepIndex];
  const StepIcon = STEP_ICONS[activeStep.step] || Sparkles;

  return (
    <ScrollSection className="my-14 p-6 sm:p-10 rounded-[28px] bg-surface/80 border border-black/[0.06] dark:border-white/[0.08] backdrop-blur-xl shadow-sm" yOffset={24}>
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="theme-pill-azure">
              Our Signature System
            </span>
            <span className="text-[11px] font-mono text-muted tracking-wide">
              5-PHASE ARCHITECTURE
            </span>
          </div>
          <ScrollTypography
            as="h2"
            text="Brand-to-Website™ Pipeline"
            className="text-2xl sm:text-4xl font-semibold tracking-tight text-ink"
          />
          <p className="text-xs sm:text-sm text-muted mt-1.5 max-w-xl font-normal">
            From strategic core identity to high-conversion responsive engineering. Every deliverable is tightly integrated with zero handoff friction.
          </p>
        </div>

        <Link
          to="/contact?pkg=startup-launch-kit"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[14px] bg-[#ff5500] hover:bg-[#ff661a] text-white text-xs font-medium shadow-sm transition-all hover:scale-[1.02] self-start md:self-auto"
        >
          <span>Request Pipeline Brief</span>
          <ArrowRight size={13} />
        </Link>
      </div>

      {/* Step Navigation Pill Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 mb-8">
        {BRAND_TO_WEBSITE_SYSTEM.map((step, idx) => {
          const Icon = STEP_ICONS[step.step] || Sparkles;
          const isActive = idx === activeStepIndex;
          return (
            <button
              key={step.step}
              onClick={() => setActiveStepIndex(idx)}
              className={`p-3.5 rounded-[18px] text-left transition-all border flex flex-col justify-between h-24 ${
                isActive
                  ? "bg-white dark:bg-[#1a1f2e] border-[#ff5500]/40 shadow-sm ring-2 ring-[#ff5500]/20"
                  : "bg-black/[0.02] dark:bg-white/[0.03] border-black/[0.05] dark:border-white/[0.06] hover:bg-black/[0.04] dark:hover:bg-white/[0.06]"
              }`}
            >
              <div className="flex items-center justify-between w-full">
                <span className={`text-[10px] font-mono font-medium ${isActive ? "text-[#ff5500]" : "text-muted"}`}>
                  PHASE {step.step}
                </span>
                <Icon size={14} className={isActive ? "text-[#ff5500]" : "text-muted"} />
              </div>
              <div>
                <p className={`text-xs font-semibold leading-tight line-clamp-1 ${isActive ? "text-ink" : "text-muted"}`}>
                  {step.title}
                </p>
                <p className="text-[10px] text-muted line-clamp-1 mt-0.5">
                  {step.subtitle}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Step Showcase Card (Apple Keynote Layout) */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeStep.step}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="p-6 sm:p-8 rounded-[22px] bg-white dark:bg-[#151924] border border-black/[0.06] dark:border-white/[0.08] shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
        >
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-full bg-[#ff5500]/10 text-[#ff5500] flex items-center justify-center">
                <StepIcon size={20} />
              </div>
              <div>
                <span className="text-[11px] font-mono text-[#ff5500] uppercase tracking-wider font-semibold">
                  Phase {activeStep.step} • {activeStep.subtitle}
                </span>
                <h3 className="text-xl sm:text-2xl font-semibold text-ink">
                  {activeStep.title}
                </h3>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-muted leading-relaxed font-normal">
              {activeStep.description}
            </p>

            <div className="pt-2">
              <span className="text-[11px] font-semibold text-ink block mb-2 uppercase tracking-wide">
                Key Deliverables & Specifications:
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {activeStep.deliverables.map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-ink/90 font-normal">
                    <CheckCircle2 size={13} className="text-[#ff5500] shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 p-5 rounded-[18px] bg-surface/90 border border-black/[0.05] dark:border-white/[0.06] space-y-3.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-mono text-muted uppercase tracking-wider">
                Production Standard
              </span>
              <span className="theme-pill-sage text-[10px]">
                100% Guaranteed
              </span>
            </div>

            <div className="space-y-2 text-xs text-muted font-normal">
              <div className="flex justify-between py-1.5 border-b border-black/[0.04] dark:border-white/[0.05]">
                <span>Asset Handover</span>
                <span className="text-ink font-medium">Native Figma + Git Repo</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-black/[0.04] dark:border-white/[0.05]">
                <span>Review Loops</span>
                <span className="text-ink font-medium">Asynchronous Video & Loom</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-black/[0.04] dark:border-white/[0.05]">
                <span>Commercial License</span>
                <span className="text-ink font-medium">Full IP Ownership Included</span>
              </div>
            </div>

            <Link
              to="/contact?pkg=startup-launch-kit"
              className="mt-2 w-full py-2 px-3 rounded-[12px] bg-black/5 dark:bg-white/10 hover:bg-black/10 dark:hover:bg-white/15 text-ink text-xs font-medium flex items-center justify-center gap-1.5 transition-colors"
            >
              <span>Book this pipeline in our next sprint</span>
              <ChevronRight size={13} />
            </Link>
          </div>
        </motion.div>
      </AnimatePresence>
    </ScrollSection>
  );
}
