import { useState, type ReactNode } from 'react';

interface ResilientImageProps {
  src: string;
  fallbackSrc?: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  fallbackGradient?: string;
  fallbackOverlay?: ReactNode;
  priority?: boolean;
}

/**
 * Resilient image loader with blur-up transition, skeleton state, automatic fallback
 * from external URL -> local generated studio image -> styled gradient frame.
 */
export function ResilientImage({
  src,
  fallbackSrc,
  alt,
  className = 'w-full h-full object-cover',
  containerClassName = '',
  fallbackGradient = 'linear-gradient(135deg, #0C0E14 0%, #1A1633 50%, #0D202A 100%)',
  fallbackOverlay,
  priority = false,
}: ResilientImageProps) {
  const [stage, setStage] = useState<'primary' | 'fallback' | 'failed'>('primary');
  const [loaded, setLoaded] = useState(false);

  const activeSrc =
    stage === 'primary' ? src : stage === 'fallback' && fallbackSrc ? fallbackSrc : null;

  const handleError = () => {
    if (stage === 'primary' && fallbackSrc && fallbackSrc.startsWith('/')) {
      setStage('fallback');
      setLoaded(false);
    } else {
      setStage('failed');
    }
  };

  return (
    <div
      className={`relative overflow-hidden ${containerClassName}`}
      style={{ background: fallbackGradient }}
    >
      {/* Loading skeleton shimmer before image resolves */}
      {activeSrc && !loaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-white/[0.04] via-white/[0.08] to-transparent animate-pulse"
        />
      )}

      {activeSrc ? (
        <img
          src={activeSrc}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : undefined}
          decoding="async"
          referrerPolicy="no-referrer"
          onLoad={() => setLoaded(true)}
          onError={handleError}
          className={`${className} transition-all duration-700 ${
            loaded ? 'opacity-100 scale-100 blur-0' : 'opacity-0 scale-[1.03] blur-md'
          }`}
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center p-6">
          {fallbackOverlay ?? (
            <div className="text-center">
              <div className="w-10 h-10 mx-auto mb-3 rounded-lg border border-white/15 bg-white/5 grid grid-cols-2 gap-1 p-2">
                <span className="rounded-[2px] bg-[#7B5CFF]" />
                <span className="rounded-[2px] bg-[#22D3EE]" />
                <span className="rounded-[2px] bg-white/70" />
                <span className="rounded-[2px] bg-white/25" />
              </div>
              <p className="font-mono-label text-white/60 text-[10px]">Preview Ready</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
