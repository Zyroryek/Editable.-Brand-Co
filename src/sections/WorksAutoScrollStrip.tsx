import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PORTFOLIO, UIUX_SHOWCASE } from '../data/content';
import { ResilientImage } from '../components/ResilientImage';
import { AutoScrollRail } from '../components/AutoScrollRail';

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
      className="relative bg-[var(--bg-subtle)] border-y border-[var(--border)] py-12 sm:py-20 overflow-hidden"
    >
      <div className="site-container">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-2.5 sm:gap-4 mb-6 sm:mb-10"
        >
          <div>
            <p className="apple-eyebrow text-[var(--accent)] mb-1">Selected Work</p>
            <h2 className="font-display text-[22px] sm:text-3xl lg:text-[2.2rem] font-semibold tracking-[-0.03em] text-[var(--text)] leading-[1.12]">
              Recent launches &amp; UI craft.
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onOpenWorks()}
            className="self-start sm:self-auto inline-flex items-center gap-1.5 text-[13px] sm:text-sm font-medium text-[var(--accent)] hover:underline underline-offset-4 whitespace-nowrap shrink-0 py-1 cursor-pointer group"
          >
            <span>Explore all works</span>
            <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </button>
        </motion.div>
      </div>

      {/* Seamless Edge-Faded Automated Tile Scroll Strip */}
      <AutoScrollRail
        direction="left"
        speed={40}
        gapPx={12}
        className="auto-scroll-mask py-1.5"
      >
        {STRIP_TILES.map((tile) => (
          <button
            key={tile.key}
            type="button"
            data-scroll-card
            onClick={() => onOpenWorks({ kind: tile.kind, id: tile.id })}
            className="group text-left w-[220px] min-[400px]:w-[240px] sm:w-[296px] lg:w-[324px] shrink-0 apple-tile-elevated p-2 sm:p-3 flex flex-col gap-2.5 sm:gap-3 cursor-pointer hover:-translate-y-1 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
          >
            <div className="relative aspect-[4/3] w-full rounded-[12px] sm:rounded-[16px] overflow-hidden bg-[#F5F4F0] dark:bg-[#1B1B1F] border border-[var(--border)]">
              <ResilientImage
                src={tile.imageSrc}
                alt={tile.imageAlt}
                fallbackGradient={tile.fallback}
                containerClassName="w-full h-full"
                className="w-full h-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                fallbackOverlay={
                  <span className="font-display text-xs sm:text-sm font-semibold text-[var(--text)] px-3 text-center">
                    {tile.title}
                  </span>
                }
              />
            </div>

            <div className="px-1 sm:px-1.5 pb-1 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="font-display text-[13px] sm:text-[15px] font-semibold text-[var(--text)] tracking-[-0.015em] truncate">
                  {tile.title}
                </p>
                <p className="text-[11px] sm:text-xs text-[var(--text-muted)] truncate mt-0.5">
                  {tile.meta}
                </p>
              </div>
              <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[var(--text-muted)] group-hover:text-[var(--accent)] shrink-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
          </button>
        ))}
      </AutoScrollRail>

      {/* Quiet Helper Caption */}
      <div className="site-container mt-4 sm:mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-[11.5px] sm:text-xs text-[var(--text-muted)]">
        <p className="sm:hidden">Tap any tile to inspect on the Works page</p>
        <p className="hidden sm:block">Hover any card to pause · Click any tile to inspect on the Works page</p>
        <p className="tabular-nums">
          {PORTFOLIO.length} shipped releases · {UIUX_SHOWCASE.length} UI/UX concept studies
        </p>
      </div>
    </section>
  );
}
