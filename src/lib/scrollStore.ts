import type Lenis from 'lenis';

/**
 * High-frequency mutable state shared between DOM scroll/hover events and the 60fps Three.js useFrame loop.
 * Avoiding React state here keeps the 3D scene completely free of React re-render overhead.
 */
export interface ScrollRuntimeState {
  /** Normalized global scroll progress from 0 (top) to 1 (bottom) */
  progress: number;
  /** Current scroll velocity for subtle kinetic reactions */
  velocity: number;
  /** Active division index hovered in Services (0: Branding, 1: Development, 2: Product, null: none) */
  hoveredDivision: 0 | 1 | 2 | null;
  /** Active step index in Process section (0..4) */
  activeProcessStep: number;
  /** Normalized mouse coordinates (-1..1) */
  mouseX: number;
  mouseY: number;
  /** Whether mouse is currently inside viewport */
  mouseActive: boolean;
  /** Current theme flag for 3D background/lighting sync */
  isDark: boolean;
  /** Lenis instance for programmatic smooth scrolling */
  lenis: Lenis | null;
}

export const scrollStore: ScrollRuntimeState = {
  progress: 0,
  velocity: 0,
  hoveredDivision: null,
  activeProcessStep: 0,
  mouseX: 0,
  mouseY: 0,
  mouseActive: false,
  isDark: true,
  lenis: null,
};

/**
 * Smoothly scrolls to a target element selector or top (0) using Lenis when active,
 * falling back to native smooth scroll if Lenis is disabled (e.g., reduced motion).
 */
export function smoothScrollTo(target: string | number, offset = -72): void {
  if (scrollStore.lenis) {
    scrollStore.lenis.scrollTo(target, {
      offset: typeof target === 'string' ? offset : 0,
      duration: 1.15,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
    return;
  }

  if (typeof target === 'number') {
    window.scrollTo({ top: target, behavior: 'smooth' });
    return;
  }

  const el = document.querySelector(target);
  if (el) {
    const top = el.getBoundingClientRect().top + window.scrollY + offset;
    window.scrollTo({ top, behavior: 'smooth' });
  }
}
