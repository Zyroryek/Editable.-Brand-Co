import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Globe,
  Monitor,
  Smartphone,
  X,
} from 'lucide-react';
import type { PortfolioProject, UiUxShowcaseItem } from '../data/content';
import { ResilientImage } from './ResilientImage';

export function CaseStudyModal({
  project,
  onClose,
  onStartSimilar,
}: {
  project: PortfolioProject;
  onClose: () => void;
  onStartSimilar?: (serviceLabel: string) => void;
}) {
  const [previewMode, setPreviewMode] = useState<'shot' | 'live'>('shot');
  const [viewport, setViewport] = useState<'desktop' | 'mobile'>('desktop');

  const isSelfSite =
    project.id === 'editable-creative-studio' &&
    typeof window !== 'undefined' &&
    window.location.hostname.includes('editablecompany.co.in');

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      className="fixed inset-0 z-[90] flex items-center justify-center p-2.5 sm:p-6 bg-black/72 backdrop-blur-lg overflow-y-auto"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: 12 }}
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl max-h-[94dvh] overflow-y-auto rounded-[18px] sm:rounded-[28px] bg-[var(--bg)] text-[var(--text)] border border-[var(--border-strong)] shadow-[0_32px_90px_rgba(0,0,0,0.55)]"
      >
        <div className="sticky top-0 z-20 flex items-center justify-between gap-3 sm:gap-4 px-4 sm:px-8 py-3 sm:py-4 bg-[var(--nav-bg)] backdrop-blur-xl border-b border-[var(--border)]">
          <div className="min-w-0">
            <p className="text-[10.5px] sm:text-xs text-[var(--text-muted)] truncate">
              {project.index} · {project.industry} · {project.type} · {project.year}
            </p>
            <h3
              id="case-study-title"
              className="font-display text-[15px] sm:text-xl font-semibold tracking-[-0.025em] truncate"
            >
              {project.name}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-black/[0.06] dark:bg-white/[0.1] hover:bg-black/[0.12] dark:hover:bg-white/[0.18] flex items-center justify-center shrink-0 transition-colors cursor-pointer"
          >
            <X className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>
        </div>

        <div className="p-3.5 sm:p-8 bg-[var(--bg-subtle)] border-b border-[var(--border)]">
          <div className="flex flex-wrap items-center justify-between gap-2.5 sm:gap-3 mb-3 sm:mb-4">
            <div className="inline-flex items-center p-0.5 sm:p-1 rounded-full bg-black/[0.06] dark:bg-white/[0.08]">
              <button
                type="button"
                onClick={() => setPreviewMode('shot')}
                className={`px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-full text-[11px] sm:text-xs font-medium transition-colors cursor-pointer ${
                  previewMode === 'shot'
                    ? 'bg-[var(--bg)] text-[var(--text)] shadow-sm'
                    : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                }`}
              >
                Snapshot
              </button>
              <button
                type="button"
                onClick={() => setPreviewMode('live')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  previewMode === 'live'
                    ? 'bg-[var(--bg)] text-[var(--text)] shadow-sm'
                    : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                }`}
              >
                Live Frame
              </button>
            </div>

            {previewMode === 'live' && (
              <div className="inline-flex items-center p-1 rounded-full bg-black/[0.06] dark:bg-white/[0.08]">
                <button
                  type="button"
                  onClick={() => setViewport('desktop')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                    viewport === 'desktop'
                      ? 'bg-[var(--bg)] text-[var(--text)] shadow-sm'
                      : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                  }`}
                >
                  <Monitor className="w-3.5 h-3.5" />
                  <span>Desktop</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewport('mobile')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                    viewport === 'mobile'
                      ? 'bg-[var(--bg)] text-[var(--text)] shadow-sm'
                      : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                  }`}
                >
                  <Smartphone className="w-3.5 h-3.5" />
                  <span>Mobile</span>
                </button>
              </div>
            )}
          </div>

          <div className="flex justify-center">
            <div
              className={`rounded-[18px] overflow-hidden border border-[var(--border-strong)] bg-[#141416] shadow-xl transition-all duration-300 ${
                previewMode === 'live' && viewport === 'mobile'
                  ? 'w-[300px] sm:w-[340px] h-[540px]'
                  : 'w-full aspect-[16/10]'
              }`}
            >
              <div className="h-7 px-3 flex items-center justify-between bg-[#1D1D1F] border-b border-white/10">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-white/25" />
                  <span className="w-2 h-2 rounded-full bg-white/20" />
                  <span className="w-2 h-2 rounded-full bg-white/15" />
                </div>
                <span className="font-mono text-[10px] text-white/70 truncate px-2">
                  {project.displayUrl}
                </span>
                <Globe className="w-3 h-3 text-white/45 shrink-0" />
              </div>

              {previewMode === 'live' && !isSelfSite ? (
                <iframe
                  src={project.url}
                  title={`${project.name} live preview`}
                  sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                  referrerPolicy="no-referrer"
                  className="w-full h-[calc(100%-28px)] bg-white border-0"
                />
              ) : (
                <ResilientImage
                  src={project.shot.url}
                  alt={project.shot.alt}
                  fallbackGradient={project.shot.fallback}
                  containerClassName="w-full h-[calc(100%-28px)]"
                  className="w-full h-full object-cover object-center"
                  fallbackOverlay={
                    <div className="text-center px-6">
                      <p className="font-display text-2xl font-semibold text-white">
                        {project.name}
                      </p>
                      <p className="font-mono text-xs text-white/65 mt-2">
                        {isSelfSite
                          ? 'You are currently exploring Editable Creative Studio live.'
                          : project.displayUrl}
                      </p>
                    </div>
                  }
                />
              )}
            </div>
          </div>
        </div>

        <div className="p-4 sm:p-8 space-y-4 sm:space-y-7">
          <p className="text-[13.5px] sm:text-lg text-[var(--text)] leading-relaxed max-w-2xl">
            {project.summary}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 pt-4 sm:pt-6 border-t border-[var(--border)]">
            <div>
              <h4 className="text-[11px] sm:text-xs font-semibold text-[var(--text-muted)] mb-1.5 sm:mb-2">The Brief</h4>
              <p className="text-[12.5px] sm:text-sm text-[var(--text)] leading-relaxed">{project.challenge}</p>
            </div>
            <div>
              <h4 className="text-[11px] sm:text-xs font-semibold text-[var(--text-muted)] mb-1.5 sm:mb-2">What We Built</h4>
              <p className="text-[12.5px] sm:text-sm text-[var(--text)] leading-relaxed">{project.solution}</p>
            </div>
          </div>

          <div className="pt-4 sm:pt-6 border-t border-[var(--border)] flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-5">
            <div>
              <p className="text-[10.5px] sm:text-xs text-[var(--text-muted)] mb-0.5 sm:mb-1">Deliverables</p>
              <p className="text-[12.5px] sm:text-sm font-medium text-[var(--text)]">
                {project.deliverables.join(' · ')}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 w-full sm:w-auto shrink-0">
              {onStartSimilar && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onStartSimilar(
                      project.group === 'software'
                        ? 'Custom Software Development'
                        : 'Website Development'
                    );
                  }}
                  className="apple-btn-secondary cursor-pointer w-full sm:w-auto"
                >
                  Build Something Similar
                </button>
              )}
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="apple-btn-primary w-full sm:w-auto"
              >
                <span>Visit Live Site</span>
                <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function UiUxLightbox({
  items,
  activeIndex,
  onChangeIndex,
  onClose,
  onEnquire,
}: {
  items: UiUxShowcaseItem[];
  activeIndex: number;
  onChangeIndex: (nextIndex: number) => void;
  onClose: () => void;
  onEnquire: (serviceTitle: string) => void;
}) {
  const item = items[activeIndex];

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChangeIndex((activeIndex + 1) % items.length);
      if (e.key === 'ArrowLeft')
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, items.length, onChangeIndex, onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="uiux-lightbox-title"
      className="fixed inset-0 z-[95] flex items-center justify-center p-2.5 sm:p-6 bg-black/82 backdrop-blur-xl overflow-y-auto"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: 12 }}
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-5xl max-h-[94dvh] overflow-y-auto rounded-[18px] sm:rounded-[28px] bg-[#0D0D10] text-[#F5F5F7] border border-white/15 shadow-[0_36px_100px_rgba(0,0,0,0.75)]"
      >
        <div className="flex items-center justify-between gap-3 sm:gap-4 px-4 sm:px-7 py-3 sm:py-4 border-b border-white/10">
          <div className="min-w-0">
            <p className="text-[10.5px] sm:text-xs text-[#8E8E93] truncate">
              {item.index} / 0{items.length} · {item.category} · {item.studyType}
            </p>
            <h3
              id="uiux-lightbox-title"
              className="font-display text-[15px] sm:text-xl font-semibold text-white truncate"
            >
              {item.title}
            </h3>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() =>
                onChangeIndex((activeIndex - 1 + items.length) % items.length)
              }
              aria-label="Previous UI/UX showcase"
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/[0.08] hover:bg-white/[0.16] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </button>
            <button
              type="button"
              onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
              aria-label="Next UI/UX showcase"
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/[0.08] hover:bg-white/[0.16] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close lightbox"
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/[0.12] hover:bg-white/[0.22] flex items-center justify-center transition-colors cursor-pointer ml-0.5 sm:ml-1"
            >
              <X className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </button>
          </div>
        </div>

        <div className="relative bg-black aspect-[4/3] sm:aspect-[16/10] w-full overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="w-full h-full"
            >
              <ResilientImage
                src={item.image.url}
                alt={item.image.alt}
                fallbackGradient={item.image.fallback}
                containerClassName="w-full h-full"
                className="w-full h-full object-cover object-center"
              />
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="p-4 sm:p-7 flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6 border-t border-white/10">
          <div className="max-w-2xl space-y-2 sm:space-y-3">
            <p className="text-[13px] sm:text-[15px] text-white/80 leading-relaxed">
              {item.summary}
            </p>
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] sm:text-xs text-[#8E8E93]">
              <span>Focus: {item.focusAreas.join(' · ')}</span>
              <span aria-hidden="true">|</span>
              <span>Craft: {item.tools.join(' · ')}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              onClose();
              onEnquire('UI/UX Design');
            }}
            className="apple-btn-primary shrink-0 w-full sm:w-auto self-stretch lg:self-end cursor-pointer"
          >
            <span>Design a UI like this</span>
            <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
