import React, { useState, useRef, useEffect, useCallback } from "react";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Globe,
  Monitor,
  Smartphone,
  RefreshCw,
  Pause,
  Play,
} from "lucide-react";
import { PORTFOLIO_PROJECTS, PortfolioProject } from "../data/studioData";
import ScrollReveal from "./ScrollReveal";

const WORK_SLIDE_MS = 6500;

interface LiveTilePreviewProps {
  project: PortfolioProject;
  viewport: "desktop" | "mobile";
  isSelfFramed: boolean;
}

const LiveTilePreview: React.FC<LiveTilePreviewProps> = ({ project, viewport, isSelfFramed }) => {
  const frameRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(viewport === "desktop" ? 0.5 : 0.48);
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);

  const logicalW = viewport === "desktop" ? 1280 : 390;
  const logicalH = viewport === "desktop" ? 800 : 844;

  const isSelfSite =
    project.id === "editable-creative-studio" &&
    (isSelfFramed ||
      (typeof window !== "undefined" &&
        window.location.hostname.includes("editablecompany.co.in")));

  useEffect(() => {
    setLoaded(false);
    setErrored(false);
  }, [project.id, viewport]);

  useEffect(() => {
    const syncScale = () => {
      if (!frameRef.current) return;
      const w = frameRef.current.clientWidth;
      if (w > 0) setScale(w / logicalW);
    };
    syncScale();
    const ro = new ResizeObserver(syncScale);
    if (frameRef.current) ro.observe(frameRef.current);
    window.addEventListener("resize", syncScale);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", syncScale);
    };
  }, [logicalW, viewport]);

  if (isSelfSite || errored || !project.allowLivePreview) {
    return (
      <div
        ref={frameRef}
        className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-white/55 dark:bg-[#111521]/70 backdrop-blur-md"
      >
        <Globe className="w-6 h-6 text-[#0071e3] dark:text-[#2997ff] mb-3" />
        <p className="font-display font-medium text-base text-ink mb-1">{project.name}</p>
        <p className="text-xs text-muted max-w-[30ch] mb-3">
          {project.id === "editable-creative-studio"
            ? "You are currently viewing the live Editable Creative Studio website."
            : project.category}
        </p>
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs font-medium text-[#0071e3] dark:text-[#2997ff] hover:underline inline-flex items-center gap-1"
        >
          <span>{project.displayUrl}</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </div>
    );
  }

  return (
    <div
      ref={frameRef}
      className="relative w-full h-full overflow-hidden bg-white/60 dark:bg-[#101420]/80"
    >
      {!loaded && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 bg-white/70 dark:bg-[#101420]/85 backdrop-blur-md text-muted">
          <RefreshCw className="w-4 h-4 animate-spin text-[#0071e3] dark:text-[#2997ff]" />
          <span className="text-[11px] font-mono">{project.displayUrl}</span>
        </div>
      )}
      <iframe
        src={project.url}
        title={`${project.name} live ${viewport} preview`}
        loading="lazy"
        sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
        referrerPolicy="no-referrer"
        onLoad={() => setLoaded(true)}
        onError={() => setErrored(true)}
        style={{
          width: `${logicalW}px`,
          height: `${logicalH}px`,
          transformOrigin: "top left",
          transform: `scale(${scale})`,
        }}
        className="border-0 bg-white pointer-events-none select-none"
      />
    </div>
  );
};

interface WorkSlideTileProps {
  project: PortfolioProject;
  isActive: boolean;
  isSelfFramed: boolean;
  onActivate: () => void;
}

const WorkSlideTile: React.FC<WorkSlideTileProps> = ({
  project,
  isActive,
  isSelfFramed,
  onActivate,
}) => {
  const [deviceMode, setDeviceMode] = useState<"desktop" | "mobile">("desktop");

  return (
    <article
      onClick={onActivate}
      className={`snap-center shrink-0 w-[86vw] sm:w-[74vw] md:w-[620px] lg:w-[720px] rounded-[28px] overflow-hidden flex flex-col justify-between xr-liquid-tile ${
        isActive
          ? "xr-liquid-tile-active opacity-100 scale-100"
          : "opacity-82 hover:opacity-98 scale-[0.985]"
      }`}
    >
      {/* Translucent Liquid Glass Preview Stage */}
      <div className="relative z-10 bg-white/25 dark:bg-white/[0.03] p-4 sm:p-6 lg:p-7 border-b border-white/50 dark:border-white/[0.1]">
        {/* Top Floating Controls Bar inside Liquid Glass Tile */}
        <div className="flex items-center justify-between gap-3 mb-4">
          <span className="text-xs font-mono text-ink/75 dark:text-ink/80 tabular-nums">
            {project.num} / 0{PORTFOLIO_PROJECTS.length}
          </span>

          {/* Interactive Desktop / Mobile Preview Switch per Tile */}
          <div
            className="inline-flex items-center p-0.5 rounded-full xr-glass-caption"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setDeviceMode("desktop")}
              aria-label={`Desktop preview for ${project.name}`}
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-medium transition-colors cursor-pointer ${
                deviceMode === "desktop"
                  ? "bg-ink text-bg"
                  : "text-muted hover:text-ink"
              }`}
            >
              <Monitor className="w-3 h-3" />
              <span>Desktop</span>
            </button>
            <button
              type="button"
              onClick={() => setDeviceMode("mobile")}
              aria-label={`Mobile preview for ${project.name}`}
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-medium transition-colors cursor-pointer ${
                deviceMode === "mobile"
                  ? "bg-ink text-bg"
                  : "text-muted hover:text-ink"
              }`}
            >
              <Smartphone className="w-3 h-3" />
              <span>Mobile</span>
            </button>
          </div>
        </div>

        {/* Device Frame Viewport (fixed height so desktop & mobile switch smoothly with zero layout jump) */}
        <div className="h-[235px] sm:h-[310px] md:h-[340px] lg:h-[375px] flex items-center justify-center">
          {deviceMode === "desktop" ? (
            <div className="w-full h-full rounded-[16px] overflow-hidden border border-white/65 dark:border-white/[0.16] bg-white/80 dark:bg-[#0f131f]/80 shadow-[0_20px_46px_-22px_rgba(15,23,42,0.28)] flex flex-col">
              {/* Frosted Glass macOS Window Bar */}
              <div className="flex items-center justify-between px-3.5 py-2 bg-white/75 dark:bg-[#171c2b]/80 backdrop-blur-md border-b border-black/[0.06] dark:border-white/[0.08] shrink-0">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-black/15 dark:bg-white/20" />
                  <span className="w-2 h-2 rounded-full bg-black/15 dark:bg-white/20" />
                  <span className="w-2 h-2 rounded-full bg-black/15 dark:bg-white/20" />
                </div>
                <span className="text-[10px] font-mono text-muted truncate max-w-[180px] sm:max-w-[260px]">
                  {project.displayUrl}
                </span>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  aria-label={`Open ${project.name} website`}
                  className="text-muted hover:text-ink transition-colors"
                >
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="flex-1 w-full overflow-hidden">
                <LiveTilePreview
                  project={project}
                  viewport="desktop"
                  isSelfFramed={isSelfFramed}
                />
              </div>
            </div>
          ) : (
            <div className="h-full aspect-[9/18.5] rounded-[24px] p-1.5 bg-[#151822]/90 border border-white/22 shadow-[0_22px_50px_-16px_rgba(0,0,0,0.55)]">
              <div className="w-full h-full rounded-[19px] overflow-hidden bg-white dark:bg-[#0f1116] relative">
                <div className="absolute top-1.5 left-1/2 -translate-x-1/2 z-20 w-10 h-2.5 rounded-full bg-black/85" />
                <LiveTilePreview
                  project={project}
                  viewport="mobile"
                  isSelfFramed={isSelfFramed}
                />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Liquid Glass Editorial Project Monograph Footer */}
      <div className="relative z-10 p-6 sm:p-7 lg:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-5">
        <div className="space-y-2 max-w-lg">
          <p className="text-xs font-medium text-[#0071e3] dark:text-[#2997ff]">
            {project.category}
          </p>
          <h3 className="font-display font-medium text-xl sm:text-2xl text-ink tracking-[-0.022em]">
            {project.name}
          </h3>
          <p className="text-sm text-muted leading-relaxed line-clamp-2 sm:line-clamp-none">
            {project.description}
          </p>
        </div>

        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="xr-btn-primary min-h-[44px] px-5 text-sm shrink-0 self-start sm:self-end"
        >
          <span>Visit Website</span>
          <ArrowUpRight className="w-4 h-4" />
        </a>
      </div>
    </article>
  );
};

export const PortfolioShowcase: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const tileRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [slideTick, setSlideTick] = useState(0);
  const [isSelfFramed, setIsSelfFramed] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [autoPlay, setAutoPlay] = useState(true);
  const [isHoverPaused, setIsHoverPaused] = useState(false);
  const [isInView, setIsInView] = useState(false);

  const dragState = useRef({
    active: false,
    startX: 0,
    scrollLeft: 0,
  });

  useEffect(() => {
    try {
      setIsSelfFramed(window.self !== window.top);
    } catch {
      setIsSelfFramed(true);
    }
  }, []);

  // Only run timed auto-sliding while the Works section is visible on screen
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Scroll smoothly to a specific work tile
  const scrollToTile = useCallback((index: number) => {
    const wrapped =
      ((index % PORTFOLIO_PROJECTS.length) + PORTFOLIO_PROJECTS.length) %
      PORTFOLIO_PROJECTS.length;
    setActiveIndex(wrapped);
    setSlideTick((t) => t + 1);
    const tileEl = tileRefs.current[wrapped];
    const trackEl = trackRef.current;
    if (tileEl && trackEl) {
      const targetLeft =
        tileEl.offsetLeft - (trackEl.clientWidth - tileEl.clientWidth) / 2;
      trackEl.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
    }
  }, []);

  const isTimerActive = autoPlay && isInView && !isHoverPaused && !isDragging;

  // Timed auto-slide across the 5 horizontal Liquid Glass tiles
  useEffect(() => {
    if (!isTimerActive) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      scrollToTile(activeIndex + 1);
    }, WORK_SLIDE_MS);

    return () => window.clearInterval(timer);
  }, [isTimerActive, activeIndex, scrollToTile]);

  // Update active index cleanly as the user swipes or scrolls horizontally
  useEffect(() => {
    const trackEl = trackRef.current;
    if (!trackEl) return;

    let rafId = 0;
    const handleScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const trackCenter = trackEl.scrollLeft + trackEl.clientWidth / 2;
        let closestIdx = 0;
        let minDistance = Infinity;
        tileRefs.current.forEach((tile, idx) => {
          if (!tile) return;
          const tileCenter = tile.offsetLeft + tile.clientWidth / 2;
          const dist = Math.abs(tileCenter - trackCenter);
          if (dist < minDistance) {
            minDistance = dist;
            closestIdx = idx;
          }
        });
        setActiveIndex(closestIdx);
      });
    };

    trackEl.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      trackEl.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Desktop mouse drag-to-slide support
  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!trackRef.current) return;
    dragState.current = {
      active: true,
      startX: e.pageX - trackRef.current.offsetLeft,
      scrollLeft: trackRef.current.scrollLeft,
    };
    setIsDragging(true);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!dragState.current.active || !trackRef.current) return;
    e.preventDefault();
    const x = e.pageX - trackRef.current.offsetLeft;
    const walk = (x - dragState.current.startX) * 1.35;
    trackRef.current.scrollLeft = dragState.current.scrollLeft - walk;
  };

  const endDrag = () => {
    dragState.current.active = false;
    setIsDragging(false);
  };

  return (
    <section
      ref={sectionRef}
      id="our-works"
      className="bg-transparent py-20 sm:py-28 lg:py-32 border-t xr-divider scroll-mt-24 overflow-hidden"
    >
      {/* Section Header + Liquid Glass Slide Controls */}
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 mb-10 sm:mb-14">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs sm:text-[13px] font-medium text-[#0071e3] dark:text-[#2997ff] tracking-[0.04em] mb-3.5">
                Our Works
              </p>
              <h2 className="font-display font-medium text-ink tracking-[-0.028em] leading-[1.08] text-[clamp(1.9rem,4.4vw,3.35rem)] mb-3">
                Selected digital products, live in the world.
              </h2>
              <p className="text-[15px] sm:text-base text-muted leading-relaxed">
                Explore each live project inside interactive Liquid Glass tiles—switch between
                desktop and mobile views or slide horizontally at your own pace.
              </p>
            </div>

            {/* Slide Navigation Arrows, Timed Auto-Play Toggle & Counter */}
            <div className="flex items-center gap-2.5 shrink-0">
              <span className="text-xs font-mono text-muted tabular-nums mr-1">
                0{activeIndex + 1} / 0{PORTFOLIO_PROJECTS.length}
              </span>
              <button
                type="button"
                onClick={() => setAutoPlay((p) => !p)}
                aria-label={autoPlay ? "Pause automatic sliding" : "Resume automatic sliding"}
                className="w-11 h-11 rounded-full xr-liquid-tile flex items-center justify-center text-ink cursor-pointer"
              >
                {autoPlay ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
              </button>
              <button
                type="button"
                onClick={() => scrollToTile(activeIndex - 1)}
                aria-label="Slide to previous project"
                className="w-11 h-11 rounded-full xr-liquid-tile flex items-center justify-center text-ink cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollToTile(activeIndex + 1)}
                aria-label="Slide to next project"
                className="w-11 h-11 rounded-full xr-liquid-tile flex items-center justify-center text-ink cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </ScrollReveal>
      </div>

      {/* Horizontal Sliding Liquid Glass Tile Track — One Work Per Tile */}
      <div
        ref={trackRef}
        onMouseEnter={() => setIsHoverPaused(true)}
        onMouseLeave={() => {
          setIsHoverPaused(false);
          endDrag();
        }}
        onTouchStart={() => setIsHoverPaused(true)}
        onTouchEnd={() => setIsHoverPaused(false)}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={endDrag}
        className={`flex items-stretch gap-5 sm:gap-7 overflow-x-auto snap-x snap-mandatory px-5 sm:px-8 lg:px-[max(3rem,calc((100vw-1280px)/2+3rem))] pb-8 pt-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden select-none ${
          isDragging ? "cursor-grabbing snap-none" : "cursor-grab"
        }`}
        aria-label="Featured works horizontal slider"
      >
        {PORTFOLIO_PROJECTS.map((project, index) => (
          <div
            key={project.id}
            ref={(el) => {
              tileRefs.current[index] = el;
            }}
            className="shrink-0"
          >
            <WorkSlideTile
              project={project}
              isActive={index === activeIndex}
              isSelfFramed={isSelfFramed}
              onActivate={() => scrollToTile(index)}
            />
          </div>
        ))}
      </div>

      {/* Interactive Project Index Bar with Live Timed Progress Underline */}
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 mt-4">
        <div
          onMouseEnter={() => setIsHoverPaused(true)}
          onMouseLeave={() => setIsHoverPaused(false)}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-5 border-t xr-divider"
        >
          <div
            className="flex flex-wrap items-center gap-x-5 gap-y-2.5"
            role="tablist"
            aria-label="Select featured work"
          >
            {PORTFOLIO_PROJECTS.map((project, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={project.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => scrollToTile(idx)}
                  className={`relative text-xs sm:text-[13px] pb-2 pt-1 transition-colors cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                    active ? "text-ink font-medium" : "text-muted hover:text-ink"
                  }`}
                >
                  <span
                    className={`font-mono tabular-nums ${
                      active ? "text-[#0071e3] dark:text-[#2997ff]" : "opacity-60"
                    }`}
                  >
                    {project.num}
                  </span>
                  <span>{project.name}</span>

                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-black/10 dark:bg-white/15 overflow-hidden"
                    >
                      <motion.span
                        key={`work-timer-${project.id}-${slideTick}-${isTimerActive ? "run" : "hold"}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: isTimerActive ? 1 : 0.35 }}
                        transition={{
                          duration: isTimerActive ? WORK_SLIDE_MS / 1000 : 0.25,
                          ease: "linear",
                        }}
                        style={{ transformOrigin: "left center" }}
                        className="block h-full w-full bg-[#0071e3] dark:bg-[#2997ff]"
                      />
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <p className="text-xs text-muted hidden md:block">
            Auto-slides when visible · Drag, swipe, or use arrows
          </p>
        </div>
      </div>
    </section>
  );
};

export default PortfolioShowcase;
