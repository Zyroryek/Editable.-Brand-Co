import type { CSSProperties } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Globe } from 'lucide-react';
import { PORTFOLIO, UIUX_SHOWCASE } from '../data/content';
import { ResilientImage } from '../components/ResilientImage';

interface WorksAutoScrollStripProps {
  reducedMotion: boolean;
  onOpenWorks: (target?: { kind: 'project' | 'uiux'; id: string }) => void;
}

type StripTile =
  | {
      key: string;
      kind: 'project';
      id: string;
      title: string;
      meta: string;
      urlLabel: string;
      imageSrc: string;
      imageAlt: string;
      fallback: string;
      isWebsite: true;
    }
  | {
      key: string;
      kind: 'uiux';
      id: string;
      title: string;
      meta: string;
      urlLabel: string;
      imageSrc: string;
      imageAlt: string;
      fallback: string;
      isWebsite: false;
    };

const STRIP_TILES: StripTile[] = [
  ...PORTFOLIO.map((p) => ({
    key: `proj-${p.id}`,
    kind: 'project' as const,
    id: p.id,
    title: p.name,
    meta: `${p.industry} · ${p.type}`,
    urlLabel: p.displayUrl,
    imageSrc: p.shot.url,
    imageAlt: p.shot.alt,
    fallback: p.shot.fallback,
    isWebsite: true as const,
  })),
  ...UIUX_SHOWCASE.slice(0, 3).map((u) => ({
    key: `uiux-${u.id}`,
    kind: 'uiux' as const,
    id: u.id,
    title: u.title,
    meta: `${u.category} · ${u.studyType}`,
    urlLabel: 'Concept Study',
    imageSrc: u.image.url,
    imageAlt: u.image.alt,
    fallback: u.image.fallback,
    isWebsite: false as const,
  })),
];

/**
 * Compact, modern, aesthetic auto-scrolling Works reference strip on the Home page.
 * Full shipped websites & UI/UX design gallery live on the dedicated Works page.
 */
export function WorksAutoScrollStrip({
  reducedMotion,
  onOpenWorks,
}: WorksAutoScrollStripProps) {
  return (
    <section
      id="work-preview"
      className="relative bg-[var(--bg-subtle)] border-y border-[var(--border)] py-14 sm:py-20 overflow-hidden"
    >
      <div className="site-container">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10"
        >
          <div>
            <p className="apple-eyebrow text-[var(--accent)] mb-1.5">Selected Work</p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-[2.2rem] font-semibold tracking-[-0.03em] text-[var(--text)] leading-[1.12]">
              Recent launches &amp; UI craft.
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onOpenWorks()}
            className="self-start sm:self-auto inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent)] hover:underline underline-offset-4 whitespace-nowrap shrink-0 py-1 cursor-pointer group"
          >
            <span>Explore all works</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </button>
        </motion.div>
      </div>

      {/* Seamless Edge-Faded Automated Tile Scroll Strip */}
      <div
        className="auto-scroll-viewport auto-scroll-mask w-full overflow-hidden py-2"
        data-paused={reducedMotion ? 'true' : 'false'}
        style={{ '--scroll-duration': '36s' } as CSSProperties}
      >
        <div className="auto-scroll-track-left gap-4 sm:gap-5 px-2.5">
          {[...STRIP_TILES, ...STRIP_TILES].map((tile, idx) => (
            <button
              key={`${tile.key}-${idx}`}
              type="button"
              onClick={() => onOpenWorks({ kind: tile.kind, id: tile.id })}
              className="group text-left w-[252px] sm:w-[300px] lg:w-[324px] shrink-0 apple-tile-elevated p-2.5 sm:p-3 flex flex-col gap-3 cursor-pointer hover:-translate-y-1 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
            >
              <div className="relative aspect-[16/10] w-full rounded-[16px] overflow-hidden bg-[#141416] border border-[var(--border)]">
                {tile.isWebsite && (
                  <div
                    aria-hidden="true"
                    className="absolute top-0 inset-x-0 z-10 h-5 px-2.5 flex items-center justify-between bg-[#1D1D1F]/90 backdrop-blur-sm border-b border-white/10"
                  >
                    <div className="flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-white/25" />
                      <span className="w-1.5 h-1.5 rounded-full bg-white/18" />
                      <span className="w-1.5 h-1.5 rounded-full bg-white/12" />
                    </div>
                    <span className="font-mono text-[9px] text-white/65 truncate max-w-[70%]">
                      {tile.urlLabel}
                    </span>
                    <Globe className="w-2.5 h-2.5 text-white/40 shrink-0" />
                  </div>
                )}

                <ResilientImage
                  src={tile.imageSrc}
                  alt={tile.imageAlt}
                  fallbackGradient={tile.fallback}
                  containerClassName={`w-full h-full ${tile.isWebsite ? 'pt-5' : ''}`}
                  className="w-full h-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                  fallbackOverlay={
                    <span className="font-display text-sm font-semibold text-white px-4 text-center">
                      {tile.title}
                    </span>
                  }
                />
              </div>

              <div className="px-1.5 pb-1 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-display text-sm sm:text-[15px] font-semibold text-[var(--text)] tracking-[-0.015em] truncate">
                    {tile.title}
                  </p>
                  <p className="text-[11px] sm:text-xs text-[var(--text-muted)] truncate mt-0.5">
                    {tile.meta}
                  </p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--accent)] shrink-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Quiet Helper Caption */}
      <div className="site-container mt-6 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
        <p>Hover to pause · Click any tile to inspect on the Works page</p>
        <p className="tabular-nums">
          {PORTFOLIO.length} shipped releases · {UIUX_SHOWCASE.length} UI/UX concept studies
        </p>
      </div>
    </section>
  );
}
