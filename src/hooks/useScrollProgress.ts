import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SECTION_DOTS } from '../data/content';
import { scrollStore } from '../lib/scrollStore';

gsap.registerPlugin(ScrollTrigger);

export interface ScrollProgressState {
  progress: number;
  activeSection: string;
  navHidden: boolean;
  scrolledPastHero: boolean;
}

/**
 * Coordinates Lenis smooth scrolling (lerp: 0.08) with GSAP ScrollTrigger ticker,
 * updates global scrollStore.progress for the 3D scene, and tracks active section + navbar visibility.
 */
export function useScrollProgress(reducedMotion: boolean): ScrollProgressState {
  const [state, setState] = useState<ScrollProgressState>({
    progress: 0,
    activeSection: 'hero',
    navHidden: false,
    scrolledPastHero: false,
  });

  useEffect(() => {
    let lastScrollY = window.scrollY;
    let rafUpdate = 0;

    const computeScrollSnapshot = (currentY: number, velocity = 0) => {
      const docHeight = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const progress = Math.min(1, Math.max(0, currentY / docHeight));
      scrollStore.progress = progress;
      scrollStore.velocity = velocity;

      // Determine active section via viewport midpoint
      const mid = window.innerHeight * 0.42;
      let currentSection = 'hero';
      for (const dot of SECTION_DOTS) {
        const el = document.getElementById(dot.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= mid) {
          currentSection = dot.id;
        }
      }

      const delta = currentY - lastScrollY;
      const scrolledPastHero = currentY > window.innerHeight * 0.65;
      let navHidden = false;
      if (currentY > 140 && delta > 6) {
        navHidden = true;
      } else if (delta < -4 || currentY <= 140) {
        navHidden = false;
      } else {
        navHidden = currentY > 140 && velocity > 0.35;
      }
      lastScrollY = currentY;

      setState((prev) => {
        if (
          Math.abs(prev.progress - progress) < 0.001 &&
          prev.activeSection === currentSection &&
          prev.navHidden === navHidden &&
          prev.scrolledPastHero === scrolledPastHero
        ) {
          return prev;
        }
        return {
          progress,
          activeSection: currentSection,
          navHidden,
          scrolledPastHero,
        };
      });
    };

    if (reducedMotion) {
      scrollStore.lenis = null;
      const onScroll = () => {
        if (!rafUpdate) {
          rafUpdate = window.requestAnimationFrame(() => {
            rafUpdate = 0;
            computeScrollSnapshot(window.scrollY, 0);
          });
        }
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      computeScrollSnapshot(window.scrollY, 0);
      return () => {
        if (rafUpdate) window.cancelAnimationFrame(rafUpdate);
        window.removeEventListener('scroll', onScroll);
      };
    }

    const lenis = new Lenis({
      lerp: 0.08,
      smoothWheel: true,
      touchMultiplier: 1.4,
    });
    scrollStore.lenis = lenis;

    lenis.on('scroll', (e: { scroll: number; velocity: number }) => {
      ScrollTrigger.update();
      computeScrollSnapshot(e.scroll, e.velocity);
    });

    const onGsapTick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(onGsapTick);
    gsap.ticker.lagSmoothing(0);

    // Refresh ScrollTrigger once fonts and lazy sections settle
    const refreshTimer1 = window.setTimeout(() => ScrollTrigger.refresh(), 350);
    const refreshTimer2 = window.setTimeout(() => ScrollTrigger.refresh(), 1100);
    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    return () => {
      window.clearTimeout(refreshTimer1);
      window.clearTimeout(refreshTimer2);
      gsap.ticker.remove(onGsapTick);
      lenis.destroy();
      scrollStore.lenis = null;
    };
  }, [reducedMotion]);

  return state;
}
