import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';

const MOTION_REEL_LANDSCAPE_SRC =
  '/assets/aistudio/editable-motion-reel-landscape.mp4';
const MOTION_REEL_LANDSCAPE_POSTER_SRC =
  '/assets/aistudio/editable-motion-reel-landscape-poster.jpg';

const MOTION_REEL_PORTRAIT_SRC =
  '/assets/aistudio/Your_brand_deserves_more_than_basic_edits.____fyp__motiondesign__motiongraphics_55c05e2f.mp4';
const MOTION_REEL_PORTRAIT_POSTER_SRC =
  '/assets/aistudio/editable-motion-reel-poster.jpg';

interface MotionReelSectionProps {
  reducedMotion: boolean;
}

/**
 * Dedicated brand-interlude video section placed directly after Core Services.
 * Uses the original 9:16 portrait video on mobile (< 640px) and the 16:9
 * landscape video on tablet and desktop (>= 640px).
 * Plays muted inline when in view and pauses automatically when scrolled away.
 */
export function MotionReelSection({ reducedMotion }: MotionReelSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const isInViewRef = useRef(false);

  const [isMobileViewport, setIsMobileViewport] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(max-width: 639px)').matches;
  });

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)');
    const sync = () => setIsMobileViewport(mq.matches);
    sync();

    if (typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', sync);
      return () => mq.removeEventListener('change', sync);
    }
    mq.addListener(sync);
    return () => mq.removeListener(sync);
  }, []);

  const videoSrc = isMobileViewport
    ? MOTION_REEL_PORTRAIT_SRC
    : MOTION_REEL_LANDSCAPE_SRC;
  const posterSrc = isMobileViewport
    ? MOTION_REEL_PORTRAIT_POSTER_SRC
    : MOTION_REEL_LANDSCAPE_POSTER_SRC;

  useEffect(() => {
    if (reducedMotion) return;
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video) return;

    video.defaultMuted = true;
    video.muted = true;
    video.playsInline = true;
    video.setAttribute('playsinline', '');
    video.setAttribute('webkit-playsinline', 'true');

    const tryPlay = () => {
      if (!video.paused) return;
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // Silently retain poster if browser power-saving blocks autoplay.
        });
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        const ratio = entry.intersectionRatio;

        if (ratio >= 0.25) {
          isInViewRef.current = true;
          tryPlay();
        } else if (ratio < 0.15) {
          isInViewRef.current = false;
          if (!video.paused) {
            video.pause();
          }
        }
      },
      {
        threshold: [0, 0.15, 0.25, 0.5],
      }
    );

    observer.observe(section);

    const onVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        if (!video.paused) video.pause();
      } else if (isInViewRef.current) {
        tryPlay();
      }
    };

    const onCanPlay = () => {
      if (isInViewRef.current) tryPlay();
    };

    document.addEventListener('visibilitychange', onVisibilityChange);
    video.addEventListener('canplay', onCanPlay);

    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      video.removeEventListener('canplay', onCanPlay);
      if (!video.paused) video.pause();
    };
  }, [reducedMotion, videoSrc]);

  return (
    <section
      ref={sectionRef}
      id="motion-reel"
      aria-label="Editable Creative Studio kinetic motion showcase"
      className="relative w-full bg-[#040404] py-14 sm:py-22 lg:py-28 border-y border-white/[0.08] overflow-hidden"
    >
      {/* Subtle ambient gallery sheen behind the reel */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_55%_at_50%_50%,rgba(255,255,255,0.045)_0%,transparent_70%)]"
      />

      <div className="relative z-10 site-container">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 22, scale: 0.985 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto w-[min(100%,calc(78svh*9/16))] max-w-[360px] aspect-[9/16] rounded-[24px] sm:w-full sm:max-w-[1120px] sm:aspect-video sm:rounded-[26px] lg:rounded-[32px] overflow-hidden bg-[#040404] border border-white/[0.10] shadow-[0_28px_80px_rgba(0,0,0,0.62)]"
        >
          {!reducedMotion ? (
            <video
              key={videoSrc}
              ref={videoRef}
              src={videoSrc}
              poster={posterSrc}
              muted
              loop
              playsInline
              preload="metadata"
              disablePictureInPicture
              disableRemotePlayback
              aria-label="Editable Creative Studio motion design reel"
              className="w-full h-full object-contain object-center bg-[#040404] pointer-events-none block"
            />
          ) : (
            <img
              src={posterSrc}
              alt="Editable Creative Studio — Just Edit"
              className="w-full h-full object-contain object-center bg-[#040404] pointer-events-none block"
            />
          )}
        </motion.div>
      </div>
    </section>
  );
}
