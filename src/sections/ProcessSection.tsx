import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { PROCESS_STEPS } from '../data/content';
import { scrollStore } from '../lib/scrollStore';

interface ProcessSectionProps {
  reducedMotion: boolean;
  isMobile: boolean;
}

export function ProcessSection({ reducedMotion, isMobile: _im }: ProcessSectionProps) {
  const [activeStep, setActiveStep] = useState(0);

  const selectStep = (idx: number) => {
    setActiveStep(idx);
    scrollStore.activeProcessStep = idx;
  };

  const current = PROCESS_STEPS[activeStep];

  return (
    <section
      id="process"
      className="relative bg-[#000000] text-[#F5F5F7] py-14 sm:py-24 lg:py-28"
    >
      <div className="site-container">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-2 sm:gap-4 mb-7 sm:mb-12"
        >
          <div>
            <p className="apple-eyebrow text-[#8E8E93] mb-1.5 sm:mb-2">Process</p>
            <h2 className="apple-section-title apple-titanium-text">Five steps to ship.</h2>
          </div>
          <p className="text-[13.5px] sm:text-base text-[#8E8E93]">
            Enquiry to commercial handover.
          </p>
        </motion.div>

        {/* 5 Apple Hardware-Finish Interactive Step Tiles */}
        <div className="grid grid-cols-1 min-[380px]:grid-cols-2 lg:grid-cols-5 gap-2.5 sm:gap-4 items-stretch">
          {PROCESS_STEPS.map((step, idx) => {
            const isActive = idx === activeStep;
            const isLastOdd = idx === PROCESS_STEPS.length - 1;
            return (
              <motion.button
                key={step.number}
                type="button"
                initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={reducedMotion ? undefined : { y: -4 }}
                whileTap={{ scale: 0.985 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                onClick={() => selectStep(idx)}
                className={`relative text-left rounded-[18px] sm:rounded-[24px] p-4 sm:p-6 flex flex-col justify-between gap-4 sm:gap-8 h-full cursor-pointer overflow-hidden ${
                  isLastOdd ? 'min-[380px]:col-span-2 lg:col-span-1' : ''
                } ${isActive ? 'text-[#1D1D1F]' : 'apple-pro-tile text-[#F5F5F7]'}`}
              >
                {isActive && (
                  <motion.span
                    layoutId="process-active-surface"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-[18px] sm:rounded-[24px] bg-gradient-to-b from-white to-[#ECECEF] shadow-[0_14px_32px_rgba(255,255,255,0.12)]"
                  />
                )}

                <span
                  className={`relative z-10 font-display text-2xl sm:text-4xl font-semibold tabular-nums tracking-[-0.04em] transition-colors duration-300 ${
                    isActive ? 'text-[#0071E3]' : 'apple-titanium-text opacity-55'
                  }`}
                >
                  {step.number}
                </span>

                <div className="relative z-10">
                  <h3 className="font-display text-[15px] sm:text-lg font-semibold tracking-[-0.02em] leading-snug">
                    {step.title}
                  </h3>
                  <p
                    className={`mt-1 sm:mt-1.5 text-[12px] sm:text-xs leading-snug sm:leading-relaxed transition-colors duration-300 ${
                      isActive ? 'text-[#1D1D1F]/70' : 'text-[#8E8E93]'
                    }`}
                  >
                    {step.deliverable}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Smooth Animated Active Step Focus Bar */}
        <div className="mt-5 sm:mt-6 pt-4 sm:pt-5 border-t border-white/10 min-h-[42px] flex items-center justify-between gap-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.number}
              initial={reducedMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4"
            >
              <span className="font-mono text-[11px] sm:text-xs text-[#2997FF] tabular-nums">
                Step {current.number} of 0{PROCESS_STEPS.length}
              </span>
              <span className="text-[13px] sm:text-sm text-[#F5F5F7]">
                {current.title} — <span className="text-[#A1A1A6]">{current.deliverable}</span>
              </span>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
