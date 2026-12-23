interface BrandLogoProps {
  className?: string;
  /** Force white lettering + orange dot when rendered over dark cinematic photography/video */
  forceDarkSurface?: boolean;
}

/**
 * Official Editable Creative Studio wordmark derived directly from the uploaded company logo,
 * with tightly cropped transparent light/dark variants preserving the signature orange dot.
 */
export function BrandLogo({
  className = 'h-6 w-auto',
  forceDarkSurface = false,
}: BrandLogoProps) {
  if (forceDarkSurface) {
    return (
      <span className="inline-flex items-center shrink-0 select-none">
        <img
          src="/assets/brand/editable-logo-dark.png"
          alt="Editable Creative Studio"
          width={769}
          height={190}
          decoding="async"
          className={`block object-contain ${className}`}
          onError={(e) => {
            const img = e.currentTarget;
            if (!img.dataset.fallbackApplied) {
              img.dataset.fallbackApplied = '1';
              img.src = '/assets/aistudio/IMG_20260911_212636_ebdb1d79.png';
            }
          }}
        />
      </span>
    );
  }

  return (
    <span className="inline-flex items-center shrink-0 select-none">
      <img
        src="/assets/brand/editable-logo-light.png"
        alt="Editable Creative Studio"
        width={769}
        height={190}
        decoding="async"
        className={`block dark:hidden object-contain ${className}`}
        onError={(e) => {
          const img = e.currentTarget;
          if (!img.dataset.fallbackApplied) {
            img.dataset.fallbackApplied = '1';
            img.src = '/assets/aistudio/IMG_20260911_212636_ebdb1d79.png';
          }
        }}
      />
      <img
        src="/assets/brand/editable-logo-dark.png"
        alt="Editable Creative Studio"
        width={769}
        height={190}
        decoding="async"
        className={`hidden dark:block object-contain ${className}`}
        onError={(e) => {
          const img = e.currentTarget;
          if (!img.dataset.fallbackApplied) {
            img.dataset.fallbackApplied = '1';
            img.src = '/assets/aistudio/IMG_20260911_212636_ebdb1d79.png';
          }
        }}
      />
    </span>
  );
}

/**
 * Official square app & favicon brand mark derived from the company logo.
 */
export function BrandIcon({ size = 20 }: { size?: number }) {
  return (
    <img
      src="/assets/brand/editable-icon.png"
      alt=""
      aria-hidden="true"
      width={size}
      height={size}
      decoding="async"
      className="shrink-0 object-contain select-none"
      style={{ width: size, height: size }}
    />
  );
}
