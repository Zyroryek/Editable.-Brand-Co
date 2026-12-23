import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDown, ArrowUpRight, ChevronRight, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { BRAND } from '../data/content';
import { smoothScrollTo } from '../lib/scrollStore';

interface HeroSectionProps {
  reducedMotion: boolean;
  onStartProject: () => void;
  onViewWork: () => void;
}

const HERO_VIDEO_SRC =
  '/assets/aistudio/vidssave.com_iPhone_15_Pro_Max_Cinematic_Video___4k_Apple_Log_720P_3dbcfe4e.mp4';

/**
 * Full-screen cinematic video homepage — services removed from the hero so the
 * full-bleed film is featured vividly behind minimal foreground typography and Enquiry CTA.
 */
export function HeroSection({
  reducedMotion,
  onStartProject,
  onViewWork,
}: HeroSectionProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(!reducedMotion);
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (reducedMotion) {
      video.pause();
      setIsPlaying(false);
      return;
    }

    video.muted = true;
    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  }, [reducedMotion]);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !isMuted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
    if (!nextMuted && video.paused) {
      video
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    }
  };

  return (
    <section
      id="hero"
      className="relative h-[100svh] min-h-[600px] w-full flex flex-col justify-between bg-[#050607] text-white overflow-hidden"
    >
      {/* Unobstructed Full-Screen Edge-to-Edge Background Video */}
      <div className="absolute inset-0 z-0 overflow-hidden bg-[#050607]">
        <video
          ref={videoRef}
          src={HERO_VIDEO_SRC}
          autoPlay={!reducedMotion}
          loop
          muted={isMuted}
          playsInline
          preload="auto"
          aria-hidden="true"
          className="w-full h-full object-cover object-center"
        />

        {/* Refined Editorial Scrim — Keeps the Cinema Video Vivid While Maintaining Crisp Text Contrast */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/50 via-black/15 to-black/75"
        />
      </div>

      {/* Foreground Minimal Typography + Controls */}
      <div className="relative z-10 flex-1 flex flex-col justify-between site-container pt-24 sm:pt-28 pb-8 sm:pb-12">
        {/* Top Quiet Studio Signature + Media Controls */}
        <div className="flex items-center justify-between gap-4">
          <p className="text-xs sm:text-[13px] font-medium text-white/80 tracking-[-0.005em] drop-shadow-[0_1px_8px_rgba(0,0,0,0.6)]">
            {BRAND.name} · {BRAND.locationShort}
          </p>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={togglePlayback}
              aria-label={isPlaying ? 'Pause background video' : 'Play background video'}
              className="w-10 h-10 rounded-full bg-black/35 hover:bg-black/60 backdrop-blur-xl border border-white/20 text-white flex items-center justify-center transition-colors"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
            </button>
            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? 'Unmute background video' : 'Mute background video'}
              className="w-10 h-10 rounded-full bg-black/35 hover:bg-black/60 backdrop-blur-xl border border-white/20 text-white flex items-center justify-center transition-colors"
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Bottom-Anchored Minimal Foreground Title & Actions — Leaves Center Frame Open for the Film */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 sm:gap-8">
          <div className="max-w-3xl">
            <motion.h1
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="apple-hero-title text-white drop-shadow-[0_4px_28px_rgba(0,0,0,0.55)]"
            >
              {BRAND.tagline}
            </motion.h1>

            <motion.p
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="mt-3 sm:mt-4 text-base sm:text-xl text-white/85 font-normal tracking-[-0.012em] drop-shadow-[0_2px_16px_rgba(0,0,0,0.5)]"
            >
              Design-led creative technology studio.
            </motion.p>
          </div>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0"
          >
            <button
              type="button"
              onClick={onStartProject}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white text-[#111113] hover:bg-white/90 text-[15px] font-medium px-6 min-h-[46px] transition-all active:scale-[0.98] whitespace-nowrap"
            >
              <span>Enquire Now</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" />
            </button>

            <a
              href="#/works"
              onClick={(e) => {
                e.preventDefault();
                onViewWork();
              }}
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-black/35 hover:bg-black/55 backdrop-blur-xl border border-white/25 text-white text-[15px] font-medium px-6 min-h-[46px] transition-colors whitespace-nowrap"
            >
              <span>View Work</span>
              <ChevronRight className="w-4 h-4 shrink-0" />
            </a>

            <button
              type="button"
              onClick={() => smoothScrollTo('#customers')}
              aria-label="Scroll down to explore"
              className="hidden lg:inline-flex items-center justify-center w-11 h-11 rounded-full bg-black/35 hover:bg-black/55 backdrop-blur-xl border border-white/20 text-white/85 hover:text-white transition-colors shrink-0"
            >
              <ArrowDown className="w-4 h-4" />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
