import { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ExternalLink } from 'lucide-react';
import { CREDITS_LIST } from '../data/assets';

interface CreditsModalProps {
  open: boolean;
  onClose: () => void;
}

/**
 * Accessible Credits & Open-License Attribution modal linked from the Footer.
 */
export function CreditsModal({ open, onClose }: CreditsModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[85] flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="credits-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/55 backdrop-blur-md"
          />

          {/* Apple-Style Modal Sheet */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25, ease: [0.28, 0.11, 0.32, 1] }}
            className="relative z-10 w-full max-w-2xl max-h-[85dvh] flex flex-col rounded-[20px] sm:rounded-[28px] border border-[var(--border)] bg-[var(--bg-elev)] text-[var(--text)] shadow-2xl overflow-hidden"
          >
            <div className="flex items-center justify-between gap-3 px-4 sm:px-7 py-4 sm:py-5 border-b border-[var(--border)]">
              <div className="min-w-0">
                <p className="text-xs font-medium text-[var(--text-muted)]">
                  Open Licenses &amp; Attribution
                </p>
                <h2
                  id="credits-modal-title"
                  className="font-display text-lg sm:text-2xl font-semibold tracking-[-0.025em] mt-0.5 truncate"
                >
                  Asset &amp; Library Credits
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close credits modal"
                className="w-9 h-9 rounded-full bg-black/[0.06] dark:bg-white/[0.1] hover:bg-black/[0.12] dark:hover:bg-white/[0.16] flex items-center justify-center shrink-0 text-[var(--text)] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="overflow-y-auto px-4 sm:px-7 py-4 sm:py-5 space-y-3">
              <p className="text-[13px] sm:text-sm text-[var(--text-muted)] leading-relaxed mb-3 sm:mb-4">
                Every studio photograph, typeface, and icon library referenced in{' '}
                <code className="font-mono text-xs text-[var(--text)]">src/data/assets.ts</code> is
                licensed for commercial use and paired with a reliable fallback.
              </p>

              {CREDITS_LIST.map((item) => (
                <div
                  key={item.id}
                  className="p-4 rounded-2xl bg-[var(--surface)] border border-[var(--border)] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-x-2 text-xs text-[var(--text-muted)]">
                      <span className="font-medium text-[var(--accent)]">{item.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.license}</span>
                    </div>
                    <h3 className="font-display font-semibold text-base text-[var(--text)]">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[var(--text-muted)]">By {item.author}</p>
                  </div>
                  <a
                    href={item.source}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="apple-link text-xs whitespace-nowrap shrink-0 self-start sm:self-center"
                  >
                    <span>Source</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
