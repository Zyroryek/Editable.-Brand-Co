import { useEffect, useRef, useState } from 'react';
import { BRAND } from '../data/content';

const HERO_VIDEO_PORTRAIT_SRC =
  '/assets/aistudio/Orange_dot_completes_logo_reveal_f25c3e2d_1080p_55d53392.mp4';
const HERO_POSTER_PORTRAIT_SRC =
  '/assets/aistudio/editable-mobile-hero-poster.jpg';

const HERO_VIDEO_LANDSCAPE_SRC =
  '/assets/aistudio/editable-hero-landscape.mp4';
const HERO_POSTER_LANDSCAPE_SRC =
  '/assets/aistudio/editable-hero-landscape-poster.jpg';

interface HeroSectionProps {
  reducedMotion: boolean;
}

/**
 * Full-viewport video-only hero showcasing the official EDITABLE logo reveal.
 * Mobile (< 640px) keeps the original portrait video unchanged; tablet and desktop
 * (>= 640px) always play the fast-start 16:9 landscape export smoothly.
 */
export function HeroSection({ reducedMotion }: HeroSectionProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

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
    ? HERO_VIDEO_PORTRAIT_SRC
    : HERO_VIDEO_LANDSCAPE_SRC;
  const posterSrc = isMobileViewport
    ? HERO_POSTER_PORTRAIT_SRC
    : HERO_POSTER_LANDSCAPE_SRC;

  // Keep mobile reduced-motion fallback intact; on desktop always render and play the video
  // so OS reduced-motion settings never freeze the hero to a still image.
  const shouldRenderVideo = !isMobileViewport || !reducedMotion;

  // Enforce muted inline autoplay across iOS Safari, Android Chrome, and desktop browsers.
  useEffect(() => {
    if (!shouldRenderVideo) return;
    const video = videoRef.current;
    if (!video) return;

    video.defaultMuted = true;
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.setAttribute('muted', '');
    video.setAttribute('playsinline', '');
    video.setAttribute('webkit-playsinline', 'true');

    const tryPlay = () => {
      if (!video.paused) return;
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // Silently retry on next ready/interaction event if autoplay was temporarily blocked.
        });
      }
    };

    tryPlay();

    const onReady = () => tryPlay();
    const onVisibilityChange = () => {
      if (document.visibilityState === 'visible') tryPlay();
    };
    const onFirstInteraction = () => tryPlay();

    video.addEventListener('loadeddata', onReady);
    video.addEventListener('canplay', onReady);
    video.addEventListener('canplaythrough', onReady);
    document.addEventListener('visibilitychange', onVisibilityChange);
    window.addEventListener('touchstart', onFirstInteraction, { passive: true, once: true });
    window.addEventListener('pointerdown', onFirstInteraction, { passive: true, once: true });
    window.addEventListener('scroll', onFirstInteraction, { passive: true, once: true });

    return () => {
      video.removeEventListener('loadeddata', onReady);
      video.removeEventListener('canplay', onReady);
      video.removeEventListener('canplaythrough', onReady);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('touchstart', onFirstInteraction);
      window.removeEventListener('pointerdown', onFirstInteraction);
      window.removeEventListener('scroll', onFirstInteraction);
    };
  }, [shouldRenderVideo, videoSrc]);

  return (
    <section
      id="hero"
      aria-label={`${BRAND.name} — ${BRAND.tagline}`}
      className="hero-video-stage relative w-full bg-[#F6F6F6] sm:bg-[#F7F5F6] overflow-hidden flex items-center justify-center border-b border-black/[0.06] select-none"
    >
      <h1 className="sr-only">
        {BRAND.name} — {BRAND.tagline}
      </h1>

      {shouldRenderVideo ? (
        <video
          key={videoSrc}
          ref={videoRef}
          src={videoSrc}
          poster={posterSrc}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          disablePictureInPicture
          disableRemotePlayback
          aria-label="Editable Creative Studio animated logo introduction"
          className="w-full h-full object-contain object-center bg-[#F6F6F6] sm:bg-[#F7F5F6] pointer-events-none block"
        />
      ) : (
        <img
          src={posterSrc}
          alt={`${BRAND.name} logo`}
          className="w-full h-full object-contain object-center bg-[#F6F6F6] pointer-events-none block"
        />
      )}
    </section>
  );
}
