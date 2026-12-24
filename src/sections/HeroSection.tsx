import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDown, ArrowUpRight, ChevronRight, Pause, Play } from 'lucide-react';
import { BRAND, PORTFOLIO, UIUX_SHOWCASE } from '../data/content';
import { smoothScrollTo } from '../lib/scrollStore';
import { ResilientImage } from '../components/ResilientImage';
import { AutoScrollRail } from '../components/AutoScrollRail';
import { KineticHeadline } from '../components/KineticHeadline';

interface HeroSectionProps {
  reducedMotion: boolean;
  onStartProject: () => void;
  onOpenWorks: (target?: { kind: 'project' | 'uiux'; id: string }) => void;
}

interface HeroShowcaseTile {
  key: string;
  kind: 'project' | 'uiux';
  id: string;
  title: string;
  meta: string;
  imageSrc: string;
  imageAlt: string;
  fallback: string;
}

const SHOWCASE_COLUMN_A: HeroShowcaseTile[] = [
  ...PORTFOLIO.slice(0, 3).map((p) => ({
    key: `hero-p-${p.id}`,
    kind: 'project' as const,
    id: p.id,
    title: p.name,
    meta: p.industry,
    imageSrc: p.shot.url,
    imageAlt: p.shot.alt,
    fallback: p.shot.fallback,
  })),
  ...UIUX_SHOWCASE.slice(0, 3).map((u) => ({
    key: `hero-u-${u.id}`,
    kind: 'uiux' as const,
    id: u.id,
    title: u.title,
    meta: u.category,
    imageSrc: u.image.url,
    imageAlt: u.image.alt,
    fallback: u.image.fallback,
  })),
];

const SHOWCASE_COLUMN_B: HeroShowcaseTile[] = [
  ...UIUX_SHOWCASE.slice(3, 6).map((u) => ({
    key: `hero-u-${u.id}`,
    kind: 'uiux' as const,
    id: u.id,
    title: u.title,
    meta: u.category,
    imageSrc: u.image.url,
    imageAlt: u.image.alt,
    fallback: u.image.fallback,
  })),
  ...PORTFOLIO.slice(3).map((p) => ({
    key: `hero-p-${p.id}`,
    kind: 'project' as const,
    id: p.id,
    title: p.name,
    meta: p.industry,
    imageSrc: p.shot.url,
    imageAlt: p.shot.alt,
    fallback: p.shot.fallback,
  })),
  {
    key: `hero-p-lead-${PORTFOLIO[0].id}`,
    kind: 'project' as const,
    id: PORTFOLIO[0].id,
    title: PORTFOLIO[0].name,
    meta: PORTFOLIO[0].industry,
    imageSrc: PORTFOLIO[0].shot.url,
    imageAlt: PORTFOLIO[0].shot.alt,
    fallback: PORTFOLIO[0].shot.fallback,
  },
];

const MOBILE_SHOWCASE_TILES: HeroShowcaseTile[] = [
  ...PORTFOLIO.map((p) => ({
    key: `m-hero-p-${p.id}`,
    kind: 'project' as const,
    id: p.id,
    title: p.name,
    meta: p.industry,
    imageSrc: p.shot.url,
    imageAlt: p.shot.alt,
    fallback: p.shot.fallback,
  })),
  ...UIUX_SHOWCASE.slice(0, 4).map((u) => ({
    key: `m-hero-u-${u.id}`,
    kind: 'uiux' as const,
    id: u.id,
    title: u.title,
    meta: u.category,
    imageSrc: u.image.url,
    imageAlt: u.image.alt,
    fallback: u.image.fallback,
  })),
];

function HeroCoverCard({
  tile,
  onOpen,
}: {
  tile: HeroShowcaseTile;
  onOpen: () => void;
}) {
  return (
    <button
      type="button"
      data-scroll-card
      onClick={onOpen}
      className="group w-full text-left apple-tile-elevated p-1.5 sm:p-2.5 cursor-pointer transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5"
    >
      <div className="relative aspect-[4/3] w-full rounded-[12px] sm:rounded-[18px] overflow-hidden border border-[var(--border)] bg-[#F5F4F0] dark:bg-[#1B1B1F]">
        <ResilientImage
          src={tile.imageSrc}
          alt={tile.imageAlt}
          fallbackGradient={tile.fallback}
          containerClassName="w-full h-full"
          className="w-full h-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
          fallbackOverlay={
            <span className="font-display text-xs sm:text-sm font-semibold text-[var(--text)] px-2 sm:px-3 text-center">
              {tile.title}
            </span>
          }
        />
      </div>
      <div className="px-1 sm:px-1.5 pt-2 sm:pt-2.5 pb-0.5 sm:pb-1 flex items-center justify-between gap-1.5 sm:gap-2">
        <div className="min-w-0">
          <p className="font-display text-[11px] sm:text-[13px] font-semibold text-[var(--text)] tracking-[-0.015em] truncate">
            {tile.title}
          </p>
          <p className="text-[9.5px] sm:text-[11px] text-[var(--text-muted)] truncate">
            {tile.meta}
          </p>
        </div>
        <ArrowUpRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[var(--text-muted)] group-hover:text-[var(--accent)] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </div>
    </button>
  );
}

/**
 * Editorial Studio Showcase Hero featuring interactive kinetic typography on the
 * main headline and smooth GPU-driven opposing auto-scrolling project covers.
 */
export function HeroSection({
  reducedMotion,
  onStartProject,
  onOpenWorks,
}: HeroSectionProps) {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <section
      id="hero"
      className="relative w-full min-h-[auto] lg:min-h-[92svh] flex items-center bg-[var(--bg)] text-[var(--text)] pt-16 pb-7 sm:pt-28 sm:pb-14 lg:pt-24 lg:pb-14 overflow-hidden border-b border-[var(--border)]"
    >
      {/* Subtle Architectural Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-10%] w-[640px] h-[640px] rounded-full bg-[#0071E3]/[0.06] dark:bg-[#2997FF]/[0.09] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-48 left-[-10%] w-[520px] h-[520px] rounded-full bg-[#F37021]/[0.04] dark:bg-[#2997FF]/[0.05] blur-3xl"
      />

      <div className="relative z-10 w-full">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Editorial Column with Kinetic Hover Headline */}
            <div className="lg:col-span-5 flex flex-col items-start">
              <motion.p
                initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="apple-eyebrow text-[var(--accent)] mb-2 sm:mb-4"
              >
                {BRAND.name} · {BRAND.locationShort}
              </motion.p>

              <KineticHeadline
                text={BRAND.tagline}
                accentWord="Pixels"
                reducedMotion={reducedMotion}
                className="font-display font-semibold tracking-[-0.04em] leading-[1.06] text-[var(--text)]"
              />

              <motion.p
                initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                className="mt-3 sm:mt-5 text-[13px] sm:text-lg text-[var(--text-muted)] leading-[1.52] max-w-md"
              >
                Design-led creative technology studio crafting UI/UX design, websites,
                video editing, and custom software built for real business growth.
              </motion.p>

              <motion.div
                initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="mt-4 sm:mt-8 grid grid-cols-2 sm:flex sm:flex-wrap sm:items-center gap-2 sm:gap-3 w-full sm:w-auto"
              >
                <button
                  type="button"
                  onClick={onStartProject}
                  className="apple-btn-primary cursor-pointer w-full sm:w-auto"
                >
                  <span>Enquire Now</span>
                  <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                </button>

                <a
                  href="#/works"
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenWorks();
                  }}
                  className="apple-btn-secondary w-full sm:w-auto"
                >
                  <span>Explore Works</span>
                  <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                </a>
              </motion.div>

              {/* Quiet Studio Credibility Row + Scroll Control */}
              <motion.div
                initial={reducedMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.65, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="mt-5 sm:mt-10 pt-3.5 sm:pt-6 border-t border-[var(--border)] w-full flex items-center justify-between gap-2.5"
              >
                <p className="text-[10.5px] sm:text-xs text-[var(--text-muted)] tabular-nums leading-snug">
                  10+ Happy Customers · 100% IP Handover · Est. 2025
                </p>

                <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setIsPaused((prev) => !prev)}
                    aria-label={isPaused ? 'Resume showcase auto-scroll' : 'Pause showcase auto-scroll'}
                    title={isPaused ? 'Play showcase scroll' : 'Pause showcase scroll'}
                    className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-[var(--border-strong)] text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--surface)] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    {isPaused ? (
                      <Play className="w-3 h-3 sm:w-3.5 sm:h-3.5 ml-0.5" />
                    ) : (
                      <Pause className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => smoothScrollTo('#customers')}
                    aria-label="Scroll down to explore"
                    title="Scroll down"
                    className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-[var(--border-strong)] text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--surface)] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ArrowDown className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                  </button>
                </div>
              </motion.div>
            </div>

            {/* Right Desktop Automated Dual-Column Opposing Vertical Showcase Wall */}
            <div className="hidden lg:block lg:col-span-7">
              <div className="auto-scroll-mask-vertical grid grid-cols-2 gap-4 xl:gap-5 h-[580px] xl:h-[630px] px-1">
                <div className="h-full min-h-0 overflow-hidden">
                  <AutoScrollRail
                    direction="up"
                    speed={36}
                    paused={isPaused}
                    gapPx={18}
                  >
                    {SHOWCASE_COLUMN_A.map((tile) => (
                      <HeroCoverCard
                        key={tile.key}
                        tile={tile}
                        onOpen={() => onOpenWorks({ kind: tile.kind, id: tile.id })}
                      />
                    ))}
                  </AutoScrollRail>
                </div>

                <div className="h-full min-h-0 overflow-hidden">
                  <AutoScrollRail
                    direction="down"
                    speed={30}
                    paused={isPaused}
                    gapPx={18}
                  >
                    {SHOWCASE_COLUMN_B.map((tile) => (
                      <HeroCoverCard
                        key={tile.key}
                        tile={tile}
                        onOpen={() => onOpenWorks({ kind: tile.kind, id: tile.id })}
                      />
                    ))}
                  </AutoScrollRail>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile & Tablet Horizontal Auto-Scrolling Showcase Strip */}
        <div className="lg:hidden mt-6 sm:mt-10">
          <AutoScrollRail
            direction="left"
            speed={38}
            paused={isPaused}
            gapPx={10}
            className="auto-scroll-mask py-1.5"
          >
            {MOBILE_SHOWCASE_TILES.map((tile) => (
              <div key={tile.key} className="w-[172px] sm:w-[276px] shrink-0">
                <HeroCoverCard
                  tile={tile}
                  onOpen={() => onOpenWorks({ kind: tile.kind, id: tile.id })}
                />
              </div>
            ))}
          </AutoScrollRail>
        </div>
      </div>
    </section>
  );
}
