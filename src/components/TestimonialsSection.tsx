import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight, Star, User } from "lucide-react";
import { TESTIMONIAL_SLOTS } from "../data/studioData";
import ScrollReveal from "./ScrollReveal";

export const TestimonialsSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const touchStartX = useRef<number | null>(null);

  const total = TESTIMONIAL_SLOTS.length;

  const paginate = (dir: number) => {
    setDirection(dir);
    setActiveIndex((prev) => (prev + dir + total) % total);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(diff) > 45) {
      paginate(diff < 0 ? 1 : -1);
    }
    touchStartX.current = null;
  };

  const current = TESTIMONIAL_SLOTS[activeIndex];

  return (
    <section
      id="testimonials"
      className="xr-section-veil py-20 sm:py-28 lg:py-32 px-5 sm:px-8 lg:px-12 border-t xr-divider scroll-mt-24"
    >
      <div className="max-w-[1100px] mx-auto">
        {/* Editorial Heading & Carousel Arrows */}
        <ScrollReveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 sm:mb-14">
            <div>
              <p className="text-xs sm:text-[13px] font-medium text-[#0071e3] dark:text-[#2997ff] tracking-[0.04em] mb-3">
                Client Testimonials
              </p>
              <h2 className="font-display font-medium text-ink tracking-[-0.028em] leading-[1.08] text-[clamp(1.85rem,4vw,3.1rem)]">
                WHAT OUR CLIENTS SAY.
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => paginate(-1)}
                aria-label="Previous client review"
                className="w-11 h-11 rounded-full xr-liquid-tile flex items-center justify-center text-ink transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => paginate(1)}
                aria-label="Next client review"
                className="w-11 h-11 rounded-full xr-liquid-tile flex items-center justify-center text-ink transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </ScrollReveal>

        {/* Swipeable Liquid Glass Testimonial Tile */}
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="xr-liquid-tile rounded-[28px] p-7 sm:p-11 lg:p-14 overflow-hidden"
        >
          <div className="min-h-[240px] flex flex-col justify-between">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current.id}
                custom={direction}
                initial={{ opacity: 0, x: direction > 0 ? 28 : -28 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction > 0 ? -28 : 28 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <span className="text-xs text-muted">{current.slotLabel}</span>

                  {/* Rating Display — Verified Stars or Clear Unfilled Placeholder */}
                  <div
                    className="flex items-center gap-1"
                    aria-label={
                      current.rating
                        ? `${current.rating} out of 5 stars`
                        : "Rating pending verified review"
                    }
                  >
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star
                        key={n}
                        className={`w-4 h-4 ${
                          current.rating !== null && n <= current.rating
                            ? "text-[#0071e3] dark:text-[#2997ff] fill-current"
                            : "text-black/15 dark:text-white/20"
                        }`}
                      />
                    ))}
                    {current.isPlaceholder && (
                      <span className="ml-2 text-xs text-muted">Pending review</span>
                    )}
                  </div>
                </div>

                <blockquote className="font-display font-normal text-lg sm:text-2xl lg:text-[1.65rem] text-ink leading-[1.45] max-w-3xl">
                  &ldquo;{current.feedback}&rdquo;
                </blockquote>

                <div className="flex items-center gap-4 pt-6 border-t xr-divider">
                  {current.imageUrl ? (
                    <img
                      src={current.imageUrl}
                      alt={current.customerName}
                      referrerPolicy="no-referrer"
                      className="w-12 h-12 rounded-full object-cover border xr-divider"
                    />
                  ) : (
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center bg-black/[0.04] dark:bg-white/[0.06] border xr-divider text-muted"
                      aria-hidden="true"
                    >
                      <User className="w-5 h-5" />
                    </div>
                  )}

                  <div>
                    <p className="font-display font-medium text-base text-ink">
                      {current.customerName}
                    </p>
                    <p className="text-xs sm:text-sm text-muted">{current.businessName}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Pagination Dots */}
        <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2" role="tablist" aria-label="Testimonial slides">
            {TESTIMONIAL_SLOTS.map((slot, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={slot.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`View ${slot.slotLabel}`}
                  onClick={() => {
                    setDirection(idx > activeIndex ? 1 : -1);
                    setActiveIndex(idx);
                  }}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    active
                      ? "w-8 bg-ink"
                      : "w-2 bg-black/20 dark:bg-white/25 hover:bg-black/35 dark:hover:bg-white/40"
                  }`}
                />
              );
            })}
          </div>

          <p className="text-xs text-muted">
            Editable placeholder slots · Swipe or use arrows to browse
          </p>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
