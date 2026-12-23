import { useEffect, useState, type CSSProperties } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowUpRight,
  Eye,
  Globe,
  Maximize2,
  Pause,
  Play,
} from 'lucide-react';
import {
  PORTFOLIO,
  UIUX_SHOWCASE,
  type PortfolioProject,
  type UiUxShowcaseItem,
} from '../data/content';
import { ResilientImage } from '../components/ResilientImage';
import { InteractiveTiltCard } from '../components/InteractiveTiltCard';
import { CaseStudyModal, UiUxLightbox } from '../components/PortfolioViewers';

interface WorksPageProps {
  reducedMotion: boolean;
  isMobile: boolean;
  initialFocus?: { kind: 'project' | 'uiux'; id: string } | null;
  onClearInitialFocus: () => void;
  onBackHome: () => void;
  onStartProject: (serviceLabel: string) => void;
}

type WorksFilter = 'all' | 'shipped' | 'uiux';

const WORKS_FILTERS: { id: WorksFilter; label: string }[] = [
  { id: 'all', label: 'All Works' },
  { id: 'shipped', label: 'Websites & Software' },
  { id: 'uiux', label: 'UI/UX Concepts' },
];

function ShippedTile({
  project,
  reducedMotion,
  isMobile,
  onSelect,
}: {
  project: PortfolioProject;
  reducedMotion: boolean;
  isMobile: boolean;
  onSelect: () => void;
}) {
  return (
    <div className="w-[300px] sm:w-[390px] lg:w-[440px] shrink-0">
      <InteractiveTiltCard
        disabled={reducedMotion || isMobile}
        maxTilt={2.8}
        glareOpacity={0.12}
        className="h-full rounded-[26px]"
      >
        <article
          onClick={onSelect}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onSelect();
            }
          }}
          className="group h-full apple-tile-elevated p-3.5 sm:p-4 flex flex-col justify-between gap-4 cursor-pointer overflow-hidden"
        >
          <div className="relative aspect-[16/10] w-full rounded-[18px] overflow-hidden border border-[var(--border)] bg-[#141416]">
            <div
              aria-hidden="true"
              className="absolute top-0 inset-x-0 z-10 h-6 px-3 flex items-center justify-between bg-[#1D1D1F]/92 backdrop-blur-md border-b border-white/10"
            >
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-white/25" />
                <span className="w-2 h-2 rounded-full bg-white/18" />
                <span className="w-2 h-2 rounded-full bg-white/12" />
              </div>
              <span className="font-mono text-[10px] text-white/70 truncate max-w-[65%] px-2">
                {project.displayUrl}
              </span>
              <Globe className="w-3 h-3 text-white/45 shrink-0" />
            </div>

            <ResilientImage
              src={project.shot.url}
              alt={project.shot.alt}
              fallbackGradient={project.shot.fallback}
              containerClassName="w-full h-full pt-6"
              className="w-full h-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
              fallbackOverlay={
                <div className="text-center px-4">
                  <p className="font-display text-lg font-semibold text-white">
                    {project.name}
                  </p>
                  <p className="font-mono text-[11px] text-white/60 mt-1">
                    {project.displayUrl}
                  </p>
                </div>
              }
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/65 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-end p-3"
            >
              <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-white">
                <Eye className="w-3.5 h-3.5" />
                <span>View case study</span>
              </span>
            </div>
          </div>

          <div className="px-1.5 pb-1 flex items-end justify-between gap-4">
            <div className="min-w-0 space-y-1">
              <p className="text-xs text-[var(--text-muted)] truncate">
                <span className="font-mono tabular-nums mr-1.5">{project.index}</span>
                {project.industry} · {project.type}
              </p>
              <h3 className="font-display text-lg sm:text-xl font-semibold text-[var(--text)] tracking-[-0.022em] truncate">
                {project.name}
              </h3>
            </div>

            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              aria-label={`Visit ${project.name}`}
              className="w-9 h-9 rounded-full border border-[var(--border-strong)] text-[var(--text)] group-hover:bg-[var(--accent)] group-hover:border-[var(--accent)] group-hover:text-white flex items-center justify-center shrink-0 transition-all duration-250"
            >
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </article>
      </InteractiveTiltCard>
    </div>
  );
}

function UiUxTile({
  item,
  reducedMotion,
  isMobile,
  onSelect,
}: {
  item: UiUxShowcaseItem;
  reducedMotion: boolean;
  isMobile: boolean;
  onSelect: () => void;
}) {
  return (
    <div className="w-[290px] sm:w-[370px] lg:w-[410px] shrink-0">
      <InteractiveTiltCard
        disabled={reducedMotion || isMobile}
        maxTilt={2.8}
        glareOpacity={0.14}
        className="h-full rounded-[26px]"
      >
        <article
          onClick={onSelect}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onSelect();
            }
          }}
          className="group h-full apple-tile-elevated p-3.5 flex flex-col justify-between gap-4 cursor-pointer overflow-hidden"
        >
          <div className="relative aspect-[4/3] w-full rounded-[18px] overflow-hidden bg-[#F5F4F0] dark:bg-[#1B1B1F] border border-[var(--border)]">
            <ResilientImage
              src={item.image.url}
              alt={item.image.alt}
              fallbackGradient={item.image.fallback}
              containerClassName="w-full h-full"
              className="w-full h-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-3.5"
            >
              <span className="text-[11px] font-medium text-white/95">
                {item.tools.join(' · ')}
              </span>
              <span className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white flex items-center justify-center">
                <Maximize2 className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>

          <div className="px-1.5 pb-1 flex items-end justify-between gap-3">
            <div className="min-w-0 space-y-1">
              <p className="text-xs text-[var(--text-muted)] truncate">
                <span className="font-mono tabular-nums mr-1.5">{item.index}</span>
                {item.category} · {item.studyType}
              </p>
              <h3 className="font-display text-base sm:text-lg font-semibold text-[var(--text)] tracking-[-0.02em] truncate">
                {item.title}
              </h3>
            </div>
            <span
              aria-hidden="true"
              className="w-8 h-8 rounded-full border border-[var(--border-strong)] text-[var(--text)] group-hover:bg-[var(--accent)] group-hover:border-[var(--accent)] group-hover:text-white flex items-center justify-center shrink-0 transition-all duration-250"
            >
              <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </article>
      </InteractiveTiltCard>
    </div>
  );
}

/**
 * Dedicated standalone Works page with opposing automated tile-scroll rails,
 * clean filter & pause controls, scan-friendly archive rows, and full case-study/lightbox viewers.
 */
export function WorksPage({
  reducedMotion,
  isMobile,
  initialFocus,
  onClearInitialFocus,
  onBackHome,
  onStartProject,
}: WorksPageProps) {
  const [filter, setFilter] = useState<WorksFilter>('all');
  const [isPaused, setIsPaused] = useState(reducedMotion);
  const [activeProject, setActiveProject] = useState<PortfolioProject | null>(null);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useEffect(() => {
    setIsPaused(reducedMotion);
  }, [reducedMotion]);

  // Open deep-linked project or UI/UX study when navigating from Home strip
  useEffect(() => {
    if (!initialFocus) return;
    if (initialFocus.kind === 'project') {
      const match = PORTFOLIO.find((p) => p.id === initialFocus.id);
      if (match) setActiveProject(match);
    } else {
      const idx = UIUX_SHOWCASE.findIndex((u) => u.id === initialFocus.id);
      if (idx >= 0) setLightboxIdx(idx);
    }
    onClearInitialFocus();
  }, [initialFocus, onClearInitialFocus]);

  const showShippedRail = filter === 'all' || filter === 'shipped';
  const showUiUxRail = filter === 'all' || filter === 'uiux';

  // Ensure smooth seamless visual density when looping
  const shippedLoop = [...PORTFOLIO, ...PORTFOLIO];
  const uiuxLoop = [...UIUX_SHOWCASE, ...UIUX_SHOWCASE];
  const shippedReverseLoop = [...PORTFOLIO].reverse().concat([...PORTFOLIO].reverse());
  const uiuxReverseLoop = [...UIUX_SHOWCASE].reverse().concat([...UIUX_SHOWCASE].reverse());

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] pt-24 sm:pt-28 pb-20">
      {/* Page Editorial Header */}
      <section className="site-container pb-10 sm:pb-14">
        <motion.button
          type="button"
          initial={reducedMotion ? false : { opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          onClick={onBackHome}
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[var(--text-muted)] hover:text-[var(--text)] transition-colors mb-7 cursor-pointer group"
        >
          <ArrowLeft className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-0.5" />
          <span>Back to Home</span>
        </motion.button>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-7">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <p className="apple-eyebrow text-[var(--accent)] mb-2.5">
              Editable Creative Studio · Archive
            </p>
            <h1 className="apple-hero-title text-[var(--text)]" style={{ fontSize: 'clamp(2.35rem, 5vw, 4.1rem)' }}>
              Works &amp; digital craft.
            </h1>
            <p className="mt-4 text-sm sm:text-base text-[var(--text-muted)] leading-relaxed max-w-xl">
              Live websites, billing software, and curated UI/UX concept studies presented in
              continuous automated motion. Hover any rail to pause, or click any tile to inspect.
            </p>
          </motion.div>

          {/* Filter Tabs + Auto-Scroll Toggle */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-3 shrink-0"
          >
            <div
              role="tablist"
              aria-label="Filter works showcase"
              className="inline-flex items-center p-1 rounded-full bg-black/[0.06] dark:bg-white/[0.08] border border-[var(--border)]"
            >
              {WORKS_FILTERS.map((tab) => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(tab.id)}
                    className={`relative px-3.5 sm:px-4 py-2 rounded-full text-xs sm:text-[13px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                      active
                        ? 'text-[var(--text)]'
                        : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="works-page-filter-pill"
                        transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                        className="absolute inset-0 rounded-full bg-[var(--bg)] shadow-sm border border-[var(--border)]"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-label={isPaused ? 'Resume automated tile scroll' : 'Pause automated tile scroll'}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[var(--border-strong)] text-xs sm:text-[13px] font-medium text-[var(--text)] hover:bg-[var(--surface)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
              <span>{isPaused ? 'Play Scroll' : 'Pause Scroll'}</span>
            </button>
          </motion.div>
        </div>
      </section>

      {/* Automated Opposing Tile Scroll Rails */}
      <section aria-label="Automated scrolling portfolio gallery" className="space-y-8 sm:space-y-12 py-4 overflow-hidden">
        {showShippedRail && (
          <div className="space-y-4">
            <div className="site-container flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5 text-xs sm:text-[13px]">
                <span className="font-semibold text-[var(--text)]">Shipped Websites &amp; Software</span>
                <span className="text-[var(--text-muted)]">·</span>
                <span className="text-[var(--text-muted)] tabular-nums">{PORTFOLIO.length} live releases</span>
              </div>
              <span className="hidden sm:inline text-xs text-[var(--text-muted)]">
                Auto-scrolling · Hover to pause
              </span>
            </div>

            <div
              className="auto-scroll-viewport auto-scroll-mask w-full overflow-hidden py-3"
              data-paused={isPaused ? 'true' : 'false'}
              style={{ '--scroll-duration': '40s' } as CSSProperties}
            >
              <div className="auto-scroll-track-left gap-5 sm:gap-6 px-3">
                {shippedLoop.map((project, idx) => (
                  <ShippedTile
                    key={`shipped-l-${project.id}-${idx}`}
                    project={project}
                    reducedMotion={reducedMotion}
                    isMobile={isMobile}
                    onSelect={() => setActiveProject(project)}
                  />
                ))}
              </div>
            </div>

            {filter === 'shipped' && (
              <div
                className="auto-scroll-viewport auto-scroll-mask w-full overflow-hidden py-3"
                data-paused={isPaused ? 'true' : 'false'}
                style={{ '--scroll-duration': '44s' } as CSSProperties}
              >
                <div className="auto-scroll-track-right gap-5 sm:gap-6 px-3">
                  {shippedReverseLoop.map((project, idx) => (
                    <ShippedTile
                      key={`shipped-r-${project.id}-${idx}`}
                      project={project}
                      reducedMotion={reducedMotion}
                      isMobile={isMobile}
                      onSelect={() => setActiveProject(project)}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {showUiUxRail && (
          <div className="space-y-4">
            <div className="site-container flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5 text-xs sm:text-[13px]">
                <span className="font-semibold text-[var(--text)]">UI/UX Design Concept Studies</span>
                <span className="text-[var(--text-muted)]">·</span>
                <span className="text-[var(--text-muted)] tabular-nums">{UIUX_SHOWCASE.length} explorations</span>
              </div>
              <span className="hidden sm:inline text-xs text-[var(--text-muted)]">
                Opposite glide · Click to view fullscreen
              </span>
            </div>

            <div
              className="auto-scroll-viewport auto-scroll-mask w-full overflow-hidden py-3"
              data-paused={isPaused ? 'true' : 'false'}
              style={{ '--scroll-duration': '46s' } as CSSProperties}
            >
              <div className="auto-scroll-track-right gap-5 sm:gap-6 px-3">
                {uiuxLoop.map((item, idx) => (
                  <UiUxTile
                    key={`uiux-r-${item.id}-${idx}`}
                    item={item}
                    reducedMotion={reducedMotion}
                    isMobile={isMobile}
                    onSelect={() => setLightboxIdx(idx % UIUX_SHOWCASE.length)}
                  />
                ))}
              </div>
            </div>

            {filter === 'uiux' && (
              <div
                className="auto-scroll-viewport auto-scroll-mask w-full overflow-hidden py-3"
                data-paused={isPaused ? 'true' : 'false'}
                style={{ '--scroll-duration': '42s' } as CSSProperties}
              >
                <div className="auto-scroll-track-left gap-5 sm:gap-6 px-3">
                  {uiuxReverseLoop.map((item, idx) => {
                    const originalIdx = UIUX_SHOWCASE.findIndex((u) => u.id === item.id);
                    return (
                      <UiUxTile
                        key={`uiux-l-${item.id}-${idx}`}
                        item={item}
                        reducedMotion={reducedMotion}
                        isMobile={isMobile}
                        onSelect={() => setLightboxIdx(originalIdx >= 0 ? originalIdx : 0)}
                      />
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}
      </section>

      {/* Clean Scan-Friendly Archive Index */}
      <section className="site-container mt-16 sm:mt-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {showShippedRail && (
            <div className={filter === 'all' ? 'lg:col-span-6' : 'lg:col-span-12'}>
              <p className="apple-eyebrow text-[var(--text-muted)] mb-4">
                Shipped Websites Index
              </p>
              <div className="border-t border-[var(--border)]">
                {PORTFOLIO.map((project) => (
                  <div
                    key={project.id}
                    className="group py-4 border-b border-[var(--border)] flex items-center justify-between gap-4 hover:bg-[var(--bg-subtle)] px-2 -mx-2 rounded-xl transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="text-left min-w-0 flex items-baseline gap-3.5 flex-1 cursor-pointer"
                    >
                      <span className="font-mono text-xs text-[var(--text-muted)] tabular-nums shrink-0">
                        {project.index}
                      </span>
                      <div className="min-w-0">
                        <p className="font-display text-base font-semibold text-[var(--text)] group-hover:text-[var(--accent)] transition-colors truncate">
                          {project.name}
                        </p>
                        <p className="text-xs text-[var(--text-muted)] truncate mt-0.5">
                          {project.industry} · {project.type} · {project.year}
                        </p>
                      </div>
                    </button>

                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent)] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
                    >
                      <span>Live Site</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                ))}
              </div>
            </div>
          )}

          {showUiUxRail && (
            <div className={filter === 'all' ? 'lg:col-span-6' : 'lg:col-span-12'}>
              <p className="apple-eyebrow text-[var(--text-muted)] mb-4">
                UI/UX Concept Index
              </p>
              <div className="border-t border-[var(--border)]">
                {UIUX_SHOWCASE.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setLightboxIdx(idx)}
                    className="w-full group py-4 border-b border-[var(--border)] flex items-center justify-between gap-4 hover:bg-[var(--bg-subtle)] px-2 -mx-2 rounded-xl transition-colors text-left cursor-pointer"
                  >
                    <div className="min-w-0 flex items-baseline gap-3.5 flex-1">
                      <span className="font-mono text-xs text-[var(--text-muted)] tabular-nums shrink-0">
                        {item.index}
                      </span>
                      <div className="min-w-0">
                        <p className="font-display text-base font-semibold text-[var(--text)] group-hover:text-[var(--accent)] transition-colors truncate">
                          {item.title}
                        </p>
                        <p className="text-xs text-[var(--text-muted)] truncate mt-0.5">
                          {item.category} · {item.studyType}
                        </p>
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[var(--text-muted)] group-hover:text-[var(--text)] whitespace-nowrap shrink-0">
                      <span>Inspect</span>
                      <Maximize2 className="w-3.5 h-3.5" />
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Quiet Closing CTA Tile */}
      <section className="site-container mt-16 sm:mt-24">
        <div className="apple-pro-tile p-8 sm:p-12 lg:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8 text-white">
          <div className="max-w-xl">
            <p className="apple-eyebrow text-[#2997FF] mb-2">Ready to build?</p>
            <h2 className="apple-section-title apple-titanium-text">
              Let&apos;s craft your next release.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#A1A1A6]">
              Share your website, app, or UI/UX brief and receive a custom quote within 1 business day.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 text-white hover:bg-white/10 text-sm font-medium px-6 min-h-[46px] transition-colors cursor-pointer"
            >
              <span>Back to Home</span>
            </button>
            <button
              type="button"
              onClick={() => onStartProject('Website Development')}
              className="apple-btn-primary cursor-pointer"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Interactive Viewers */}
      <AnimatePresence>
        {activeProject && (
          <CaseStudyModal
            project={activeProject}
            onClose={() => setActiveProject(null)}
            onStartSimilar={onStartProject}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {lightboxIdx !== null && UIUX_SHOWCASE[lightboxIdx] && (
          <UiUxLightbox
            items={UIUX_SHOWCASE}
            activeIndex={lightboxIdx}
            onChangeIndex={setLightboxIdx}
            onClose={() => setLightboxIdx(null)}
            onEnquire={onStartProject}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
