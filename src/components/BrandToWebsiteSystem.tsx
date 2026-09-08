import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { BRAND_TO_WEBSITE_SYSTEM, ProcessStep } from "../data/studioData";
import { CheckCircle2, ChevronRight, Sparkles, Layers, Cpu, Compass, Activity, ArrowUpRight } from "lucide-react";

const STEP_ICONS = [
  Compass,     // 01 Discover & Identity
  Layers,      // 02 Digital Architecture
  Cpu,         // 03 Engineering & Web
  Activity,    // 04 Kinetic Layer
  Sparkles     // 05 Launch & Care
];

export default function BrandToWebsiteSystem() {
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);

  return (
    <section className="w-full my-16 sm:my-24 py-12 sm:py-16 px-6 sm:px-8 lg:px-12 rounded-3xl border border-ink/10 dark:border-white/10 bg-surface/40 dark:bg-surface/10 backdrop-blur-xl relative overflow-hidden shadow-2xl">
      {/* Ambient background glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-accent-alt/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header & Framework Intro */}
      <div className="relative z-10 max-w-4xl mx-auto text-center space-y-4 mb-12 sm:mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-ink/10 dark:border-white/10 bg-ink/5 dark:bg-white/5 backdrop-blur-md">
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
          <span className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-ink/70 dark:text-white/70">
            PROPRIETARY CREATIVE FRAMEWORK
          </span>
        </div>

        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-extrabold tracking-tight text-ink uppercase">
          The Brand-to-Website System
        </h2>

        <p className="text-sm sm:text-base md:text-lg text-ink/70 dark:text-white/70 font-light max-w-2xl mx-auto leading-relaxed">
          Five orchestrated phases engineered to convert fragmented concepts into launch-ready, high-velocity digital experiences.
        </p>
      </div>

      {/* Process Tabs / Progression Rail */}
      <div className="relative z-10 max-w-5xl mx-auto mb-10">
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 sm:gap-3 p-1.5 rounded-2xl bg-ink/5 dark:bg-white/5 border border-ink/10 dark:border-white/10">
          {BRAND_TO_WEBSITE_SYSTEM.map((step, idx) => {
            const Icon = STEP_ICONS[idx] || Sparkles;
            const isActive = activeStepIndex === idx;

            return (
              <button
                key={step.step}
                onClick={() => setActiveStepIndex(idx)}
                className={`p-3 sm:p-4 rounded-xl text-left transition-all duration-300 relative cursor-pointer group ${
                  isActive
                    ? "bg-bg dark:bg-zinc-900 text-ink dark:text-white shadow-lg border border-ink/10 dark:border-white/20"
                    : "text-ink/60 dark:text-white/60 hover:text-ink dark:hover:text-white hover:bg-ink/5 dark:hover:bg-white/5"
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className={`text-[10px] font-mono font-bold uppercase tracking-wider ${isActive ? "text-accent" : "opacity-50"}`}>
                    {step.step}
                  </span>
                  <Icon size={14} className={isActive ? "text-accent" : "opacity-40 group-hover:opacity-80"} />
                </div>
                <div className="text-xs sm:text-xs md:text-sm font-display font-bold leading-snug line-clamp-1">
                  {step.title}
                </div>
                {isActive && (
                  <motion.div
                    layoutId="activeProcessPill"
                    className="absolute bottom-0 left-3 right-3 h-[2px] bg-accent"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Phase Deep Dive Card */}
      <div className="relative z-10 max-w-5xl mx-auto">
        <AnimatePresence mode="wait">
          {(() => {
            const activeStep = BRAND_TO_WEBSITE_SYSTEM[activeStepIndex];
            const Icon = STEP_ICONS[activeStepIndex] || Sparkles;

            return (
              <motion.div
                key={activeStep.step}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="p-6 sm:p-10 rounded-2xl border border-ink/10 dark:border-white/10 bg-bg/80 dark:bg-zinc-950/80 backdrop-blur-2xl shadow-xl"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  {/* Left Column: Number & Description */}
                  <div className="lg:col-span-7 space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent">
                        <Icon size={20} />
                      </div>
                      <div>
                        <span className="text-[10px] font-mono font-bold uppercase tracking-[0.25em] text-accent block">
                          PHASE {activeStep.step} // {activeStep.subtitle}
                        </span>
                        <h3 className="text-2xl sm:text-3xl font-display font-bold text-ink dark:text-white">
                          {activeStep.title}
                        </h3>
                      </div>
                    </div>

                    <p className="text-sm sm:text-base text-ink/75 dark:text-white/75 font-light leading-relaxed pt-2">
                      {activeStep.description}
                    </p>

                    <div className="pt-4 flex items-center gap-4 text-xs font-mono text-ink/50 dark:text-white/50">
                      <span>Standard Phase Velocity: 3–7 Days</span>
                      <span>•</span>
                      <span>Review Gate: 100% Sign-off</span>
                    </div>
                  </div>

                  {/* Right Column: Key Deliverables Checklist */}
                  <div className="lg:col-span-5 p-5 sm:p-6 rounded-xl border border-ink/10 dark:border-white/10 bg-surface/70 dark:bg-zinc-900/60 space-y-3">
                    <div className="flex items-center justify-between border-b border-ink/10 dark:border-white/10 pb-2.5">
                      <span className="text-[10px] font-mono uppercase font-bold tracking-widest text-ink/60 dark:text-white/60">
                        PHASE DELIVERABLES
                      </span>
                      <span className="text-[9px] font-mono px-2 py-0.5 rounded-full bg-accent/10 text-accent font-bold uppercase">
                        Rigorous Standards
                      </span>
                    </div>

                    <ul className="space-y-2.5">
                      {activeStep.deliverables.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-xs text-ink/80 dark:text-white/80 font-mono">
                          <CheckCircle2 size={15} className="text-emerald-500 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            );
          })()}
        </AnimatePresence>
      </div>

      {/* Process Flow Footer / Quick Indicator */}
      <div className="relative z-10 max-w-5xl mx-auto mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono text-ink/50 dark:text-white/50 pt-4 border-t border-ink/10 dark:border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
          <span>Continuous Integration: Figma &rarr; Code &rarr; Production</span>
        </div>
        <div className="flex items-center gap-2">
          <span>Explore Sprints Below</span>
          <ChevronRight size={12} />
        </div>
      </div>
    </section>
  );
}
