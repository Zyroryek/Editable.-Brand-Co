import { useEffect, useRef } from 'react';
import { BRAND } from '../data/content';

const HERO_VIDEO_SRC =
  '/assets/aistudio/Orange_dot_completes_logo_reveal_f25c3e2d_1080p_55d53392.mp4';
const HERO_POSTER_SRC =
  '/assets/aistudio/editable-mobile-hero-poster.jpg';

interface HeroSectionProps {
  reducedMotion: boolean;
}

/**
 * Full-viewport video-only hero showcasing the official EDITABLE logo reveal
 * animation seamlessly across mobile, tablet, and desktop viewports.
 */
export function HeroSection({ reducedMotion }: HeroSectionProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // Enforce muted inline autoplay across iOS Safari, Android Chrome, and desktop browsers.
  useEffect(() => {
    if (reducedMotion) return;
    const video = videoRef.current;
    if (!video) return;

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

    tryPlay();

    const onCanPlay = () => tryPlay();
    const onVisibilityChange = () => {
      if (document.visibilityState === 'visible') tryPlay();
    };
    const onFirstInteraction = () => {
      tryPlay();
      window.removeEventListener('touchstart', onFirstInteraction);
      window.removeEventListener('pointerdown', onFirstInteraction);
      window.removeEventListener('scroll', onFirstInteraction);
    };

    video.addEventListener('canplay', onCanPlay);
    document.addEventListener('visibilitychange', onVisibilityChange);
    window.addEventListener('touchstart', onFirstInteraction, { passive: true, once: true });
    window.addEventListener('pointerdown', onFirstInteraction, { passive: true, once: true });
    window.addEventListener('scroll', onFirstInteraction, { passive: true, once: true });

    return () => {
      video.removeEventListener('canplay', onCanPlay);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('touchstart', onFirstInteraction);
      window.removeEventListener('pointerdown', onFirstInteraction);
      window.removeEventListener('scroll', onFirstInteraction);
    };
  }, [reducedMotion]);

  return (
    <section
      id="hero"
      aria-label={`${BRAND.name} — ${BRAND.tagline}`}
      className="hero-video-stage relative w-full bg-[#F6F6F6] overflow-hidden flex items-center justify-center border-b border-black/[0.06] select-none"
    >
      <h1 className="sr-only">
        {BRAND.name} — {BRAND.tagline}
      </h1>

      {!reducedMotion ? (
        <video
          ref={videoRef}
          src={HERO_VIDEO_SRC}
          poster={HERO_POSTER_SRC}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          disablePictureInPicture
          disableRemotePlayback
          aria-label="Editable Creative Studio animated logo introduction"
          className="w-full h-full object-contain object-center bg-[#F6F6F6] pointer-events-none block"
        />
      ) : (
        <img
          src={HERO_POSTER_SRC}
          alt={`${BRAND.name} logo`}
          className="w-full h-full object-contain object-center bg-[#F6F6F6] pointer-events-none block"
        />
      )}
    </section>
  );
}
