interface ScrollIndicatorsProps {
  progress: number;
}

/**
 * Quiet hairline reading progress bar pinned flush beneath the global navigation bar.
 */
export function ScrollIndicators({ progress }: ScrollIndicatorsProps) {
  return (
    <div
      aria-hidden="true"
      className="fixed top-14 sm:top-12 left-0 right-0 h-[1.5px] z-50 pointer-events-none bg-transparent"
    >
      <div
        className="h-full bg-[#0071E3] dark:bg-[#2997FF] origin-left will-change-transform"
        style={{ transform: `scaleX(${Math.max(0, Math.min(1, progress))})` }}
      />
    </div>
  );
}
