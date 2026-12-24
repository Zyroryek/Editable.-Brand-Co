import { motion } from 'motion/react';
import { Check } from 'lucide-react';
import { INTERNSHIP, TEAM_MEMBERS } from '../data/content';
import { ASSETS } from '../data/assets';
import { ResilientImage } from '../components/ResilientImage';

interface TeamInternshipSectionProps {
  onApplyInternship: () => void;
}

const COMPACT_BENEFITS = [
  'Practical studio workflows',
  'Real-world project exposure',
  'Direct mentorship & critiques',
  'Portfolio case-study guidance',
  'Completion certificate',
  'Best-performer stipend',
] as const;

export function TeamInternshipSection({ onApplyInternship }: TeamInternshipSectionProps) {
  return (
    <section
      id="internship"
      className="relative bg-[var(--bg-subtle)] border-t border-[var(--border)] py-11 sm:py-24 lg:py-28"
    >
      <div className="site-container">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-2 sm:gap-4 mb-6 sm:mb-12"
        >
          <div>
            <p className="apple-eyebrow text-[var(--text-muted)] mb-1.5 sm:mb-2">Team &amp; Internship</p>
            <h2 className="apple-section-title text-[var(--text)]">
              The people behind Editable.
            </h2>
          </div>
          <p className="text-xs sm:text-base text-[var(--text-muted)]">
            Direct collaboration. Hands-on mentorship.
          </p>
        </motion.div>

        {/* Studio Roster Tiles */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4 items-stretch">
          {TEAM_MEMBERS.map((member, idx) => (
            <motion.article
              key={member.name}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -4 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.42, delay: idx * 0.045, ease: [0.16, 1, 0.3, 1] }}
              className="apple-tile-elevated p-3 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center gap-2.5 sm:gap-4 h-full"
            >
              <div
                aria-hidden="true"
                className="w-9 h-9 sm:w-12 sm:h-12 rounded-full bg-[#1D1D1F] dark:bg-[#F5F5F7] text-[#F5F5F7] dark:text-[#1D1D1F] flex items-center justify-center font-display font-semibold text-xs sm:text-sm tracking-[-0.02em] shrink-0"
              >
                {member.initials}
              </div>
              <div className="min-w-0 w-full">
                <h3 className="font-display text-[13px] sm:text-base font-semibold text-[var(--text)] truncate">
                  {member.name}
                </h3>
                <p className="text-[10.5px] sm:text-xs text-[var(--text-muted)] mt-0.5 truncate">
                  {member.label}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Minimal Internship Split Tile */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="mt-4 sm:mt-6 apple-tile-elevated overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch group"
        >
          <div className="lg:col-span-7 p-4 sm:p-9 lg:p-10 flex flex-col justify-between gap-5 sm:gap-7">
            <div>
              <p className="text-[11px] sm:text-xs font-semibold text-[var(--accent)]">Studio Programme</p>
              <h3 className="font-display text-[19px] sm:text-3xl font-semibold tracking-[-0.028em] text-[var(--text)] mt-1.5 sm:mt-2 leading-[1.15]">
                {INTERNSHIP.title}
              </h3>

              <ul className="mt-4 sm:mt-6 grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
                {COMPACT_BENEFITS.map((benefit) => (
                  <li
                    key={benefit}
                    className="flex items-center gap-2 text-[12px] sm:text-sm text-[var(--text)]"
                  >
                    <span className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-[#0071E3]/10 dark:bg-[#2997FF]/15 text-[var(--accent)] flex items-center justify-center shrink-0">
                      <Check className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                    </span>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 sm:pt-5 border-t border-[var(--border)] flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
              <p className="text-[11px] sm:text-xs text-[var(--text-muted)]">{INTERNSHIP.note}</p>
              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={onApplyInternship}
                className="apple-btn-primary w-full sm:w-auto cursor-pointer"
              >
                Apply Now
              </motion.button>
            </div>
          </div>

          <div className="lg:col-span-5 relative aspect-[16/10] lg:aspect-auto lg:min-h-full border-t lg:border-t-0 lg:border-l border-[var(--border)] overflow-hidden">
            <ResilientImage
              src={ASSETS.photography.internshipStudio.url}
              fallbackSrc={ASSETS.photography.internshipStudio.fallback}
              alt={ASSETS.photography.internshipStudio.alt}
              containerClassName="w-full h-full lg:absolute lg:inset-0"
              className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
