import { motion } from 'motion/react';
import { ShieldCheck } from 'lucide-react';
import { DIFFERENTIATORS, TARGET_AUDIENCE } from '../data/content';

const BENTO_SPAN_BY_INDEX = [
  'min-[380px]:col-span-1 lg:col-span-2', // 01
  'min-[380px]:col-span-1 lg:col-span-2', // 02
  'min-[380px]:col-span-2 lg:col-span-2', // 03
  'min-[380px]:col-span-2 lg:col-span-4', // 04 (Featured IP Handover)
  'min-[380px]:col-span-1 lg:col-span-2', // 05
  'min-[380px]:col-span-1 lg:col-span-3', // 06
  'min-[380px]:col-span-2 lg:col-span-3', // 07
];

export function WhyEditableSection() {
  return (
    <section
      id="why-editable"
      className="relative bg-[var(--bg)] py-14 sm:py-24 lg:py-28"
    >
      <div className="site-container">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-2 sm:gap-4 mb-7 sm:mb-12"
        >
          <div>
            <p className="apple-eyebrow text-[var(--text-muted)] mb-1.5 sm:mb-2">Why Editable</p>
            <h2 className="apple-section-title text-[var(--text)]">
              Clarity, ownership, speed.
            </h2>
          </div>
          <p className="text-[13.5px] sm:text-base text-[var(--text-muted)]">
            Zero bloat. Complete project handover.
          </p>
        </motion.div>

        {/* Apple Hardware-Finish Bento Grid */}
        <div className="grid grid-cols-1 min-[380px]:grid-cols-2 lg:grid-cols-6 gap-3 sm:gap-5 items-stretch">
          {DIFFERENTIATORS.map((item, idx) => {
            const isFeatured = Boolean(item.featured);
            const spanClass = BENTO_SPAN_BY_INDEX[idx] ?? 'min-[380px]:col-span-1 lg:col-span-2';
            return (
              <motion.article
                key={item.number}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -4 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.04,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`p-4 sm:p-8 flex flex-col justify-between gap-3.5 sm:gap-6 h-full transition-shadow duration-300 ${spanClass} ${
                  isFeatured ? 'apple-pro-tile text-white' : 'apple-tile-elevated'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-1.5">
                  <span
                    className={`font-mono text-[11px] sm:text-xs tabular-nums ${
                      isFeatured ? 'text-[#2997FF]' : 'text-[var(--text-muted)]'
                    }`}
                  >
                    {item.number}
                  </span>

                  {isFeatured && (
                    <span className="inline-flex items-center gap-1 text-[11px] sm:text-xs font-medium text-[#2997FF]">
                      <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                      <span>Commercial IP Ownership</span>
                    </span>
                  )}
                </div>

                <div>
                  <h3
                    className={`font-display font-semibold tracking-[-0.022em] leading-snug ${
                      isFeatured
                        ? 'apple-titanium-text text-[19px] sm:text-3xl'
                        : 'text-[15px] sm:text-xl text-[var(--text)]'
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p
                    className={`mt-1.5 sm:mt-2 text-[12px] sm:text-sm leading-relaxed sm:leading-snug ${
                      isFeatured ? 'text-[#A1A1A6]' : 'text-[var(--text-muted)]'
                    }`}
                  >
                    {item.subline}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Quiet Audience Tile */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="mt-3 sm:mt-5 apple-tile-elevated p-4 sm:px-8 sm:py-6 flex flex-col lg:flex-row lg:items-center justify-between gap-1.5 sm:gap-2.5"
        >
          <p className="text-xs font-semibold text-[var(--text)] shrink-0">Built for</p>
          <p className="text-[12.5px] sm:text-sm text-[var(--text-muted)] lg:text-right leading-relaxed">
            {TARGET_AUDIENCE.join(' · ')}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
