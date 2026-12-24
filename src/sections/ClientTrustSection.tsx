import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Globe2, ShieldCheck } from 'lucide-react';
import { BRAND } from '../data/content';

gsap.registerPlugin(ScrollTrigger);

interface ClientTrustSectionProps {
  reducedMotion: boolean;
  onEnquire: () => void;
}

function AnimatedCounter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        observer.disconnect();
        const obj = { n: 0 };
        gsap.to(obj, {
          n: target,
          duration: 1.0,
          ease: 'power2.out',
          onUpdate: () => setVal(Math.round(obj.n)),
        });
      },
      { threshold: 0.35 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref} className="tabular-nums">
      {val}
      {suffix}
    </span>
  );
}

/**
 * Apple Keynote-grade Client Proof & 10+ Happy Customers bento showcase.
 */
export function ClientTrustSection({ reducedMotion, onEnquire }: ClientTrustSectionProps) {
  const manifestoRef = useRef<HTMLParagraphElement>(null);
  const words = BRAND.manifesto.split(' ');

  useEffect(() => {
    if (reducedMotion) return;
    const container = manifestoRef.current;
    if (!container) return;

    const wordEls = container.querySelectorAll<HTMLSpanElement>('[data-manifesto-word]');
    if (!wordEls.length) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        wordEls,
        { opacity: 0.25 },
        {
          opacity: 1,
          stagger: 0.06,
          ease: 'none',
          scrollTrigger: {
            trigger: container,
            start: 'top 84%',
            end: 'bottom 52%',
            scrub: 0.4,
          },
        }
      );
    }, container);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="customers"
      className="relative bg-[var(--bg-subtle)] py-11 sm:py-24 lg:py-28"
    >
      <div className="site-container">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-2 sm:gap-4 mb-6 sm:mb-12"
        >
          <div>
            <p className="apple-eyebrow text-[var(--accent-warm)] mb-1.5 sm:mb-2">Trusted Studio</p>
            <h2 className="apple-section-title text-[var(--text)]">
              Built for ambitious brands.
            </h2>
          </div>
          <p className="text-xs sm:text-base text-[var(--text-muted)]">
            Independent creative technology from Kanchipuram to global teams.
          </p>
        </motion.div>

        {/* Apple Flagship 12-Column Proof Bento */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-5 items-stretch">
          {/* Monumental 10+ Happy Customers Hero Tile */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={reducedMotion ? undefined : { y: -4 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 apple-pro-tile p-4 sm:p-10 lg:p-11 flex flex-col justify-between gap-5 sm:gap-10 relative overflow-hidden"
          >
            {/* Subtle ambient studio crown glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full blur-3xl opacity-25"
              style={{
                background:
                  'radial-gradient(circle, rgba(243,112,33,0.75) 0%, rgba(0,113,227,0.45) 55%, transparent 100%)',
              }}
            />

            <div className="relative z-10 flex items-center justify-between gap-3">
              <span className="text-[11px] sm:text-xs font-semibold text-[#F37021]">Client Milestone</span>
              <span className="font-mono text-[10.5px] sm:text-xs text-white/55">Est. {BRAND.founded}</span>
            </div>

            <div className="relative z-10">
              <div
                className="font-display font-semibold leading-none tracking-[-0.055em] apple-titanium-text"
                style={{ fontSize: 'clamp(3rem, 9.5vw, 7.25rem)' }}
              >
                <AnimatedCounter target={10} suffix="+" />
              </div>
              <h3 className="mt-1.5 sm:mt-3 font-display text-lg sm:text-3xl font-semibold tracking-[-0.028em] text-white">
                Happy Customers
              </h3>
              <p className="mt-1 sm:mt-2 text-xs sm:text-sm text-[#A1A1A6]">
                Retail · Apparel · Arts &amp; Education · SaaS · Growing Startups
              </p>
            </div>

            <div className="relative z-10 pt-3 sm:pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
              <span className="text-[10.5px] sm:text-xs text-[#8E8E93]">Custom quotes tailored to every brief</span>
              <button
                type="button"
                onClick={onEnquire}
                className="inline-flex items-center gap-1 text-xs sm:text-sm font-medium text-[#2997FF] hover:underline underline-offset-4 py-1 cursor-pointer"
              >
                <span>Enquire Now</span>
                <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </button>
            </div>
          </motion.div>

          {/* Right Column: Manifesto Tile + 2 Precision Proof Tiles */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-3 sm:gap-5 items-stretch">
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={reducedMotion ? undefined : { y: -3 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="col-span-2 apple-tile-elevated p-4 sm:p-9 flex flex-col justify-between gap-2.5 sm:gap-5"
            >
              <p className="text-[11px] sm:text-xs font-semibold text-[var(--text-muted)]">Studio Manifesto</p>
              <p
                ref={manifestoRef}
                className="font-display text-[17px] sm:text-[28px] font-semibold tracking-[-0.025em] leading-[1.28] sm:leading-[1.2] text-[var(--text)]"
              >
                {words.map((word, idx) => (
                  <span
                    key={`${word}-${idx}`}
                    data-manifesto-word
                    className="inline-block mr-[0.24em] last:mr-0 transition-opacity"
                    style={{ opacity: reducedMotion ? 1 : 0.25 }}
                  >
                    {word}
                  </span>
                ))}
              </p>
            </motion.div>

            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={reducedMotion ? undefined : { y: -4 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="apple-tile-elevated p-3.5 sm:p-7 flex flex-col justify-between gap-3.5 sm:gap-6"
            >
              <span className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl sm:rounded-2xl bg-[#0071E3]/10 dark:bg-[#2997FF]/15 text-[var(--accent)] flex items-center justify-center">
                <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5" />
              </span>
              <div>
                <div className="font-display text-xl sm:text-4xl font-semibold tracking-[-0.04em] apple-dark-ink-gradient tabular-nums">
                  100%
                </div>
                <h3 className="mt-0.5 sm:mt-1 font-display text-[13px] sm:text-base font-semibold text-[var(--text)]">
                  IP Handover
                </h3>
                <p className="mt-0.5 sm:mt-1 text-[10.5px] sm:text-xs text-[var(--text-muted)] leading-snug">
                  Full commercial ownership per scope
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={reducedMotion ? undefined : { y: -4 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="apple-tile-elevated p-3.5 sm:p-7 flex flex-col justify-between gap-3.5 sm:gap-6"
            >
              <span className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl sm:rounded-2xl bg-[#F37021]/10 dark:bg-[#FF7A2F]/15 text-[var(--accent-warm)] flex items-center justify-center">
                <Globe2 className="w-4 h-4 sm:w-5 sm:h-5" />
              </span>
              <div>
                <div className="font-display text-xl sm:text-4xl font-semibold tracking-[-0.04em] apple-dark-ink-gradient">
                  Global
                </div>
                <h3 className="mt-0.5 sm:mt-1 font-display text-[13px] sm:text-base font-semibold text-[var(--text)]">
                  India &amp; Worldwide
                </h3>
                <p className="mt-0.5 sm:mt-1 text-[10.5px] sm:text-xs text-[var(--text-muted)] leading-snug">
                  Kanchipuram · Remote-ready
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
