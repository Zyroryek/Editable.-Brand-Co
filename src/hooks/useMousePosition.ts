import { useEffect, useState } from 'react';
import { scrollStore } from '../lib/scrollStore';

export type CursorMode = 'default' | 'pointer' | 'view';

export interface MouseState {
  x: number;
  y: number;
  normalizedX: number;
  normalizedY: number;
  visible: boolean;
  mode: CursorMode;
}

/**
 * Tracks desktop cursor coordinates & semantic hover mode (default / interactive pointer / portfolio "View").
 * Also pushes normalized coordinates directly into scrollStore for 60fps Three.js parallax and pixel ripples.
 */
export function useMousePosition(disabled: boolean): MouseState {
  const [state, setState] = useState<MouseState>({
    x: -100,
    y: -100,
    normalizedX: 0,
    normalizedY: 0,
    visible: false,
    mode: 'default',
  });

  useEffect(() => {
    if (disabled) {
      scrollStore.mouseActive = false;
      return;
    }

    let rafId = 0;
    let latestX = -100;
    let latestY = -100;
    let latestMode: CursorMode = 'default';
    let isVisible = false;

    const flush = () => {
      rafId = 0;
      const nx = (latestX / window.innerWidth) * 2 - 1;
      const ny = -(latestY / window.innerHeight) * 2 + 1;
      scrollStore.mouseX = nx;
      scrollStore.mouseY = ny;
      scrollStore.mouseActive = isVisible;

      setState({
        x: latestX,
        y: latestY,
        normalizedX: nx,
        normalizedY: ny,
        visible: isVisible,
        mode: latestMode,
      });
    };

    const resolveMode = (target: EventTarget | null): CursorMode => {
      if (!(target instanceof Element)) return 'default';
      if (target.closest('[data-cursor="view"]')) return 'view';
      if (
        target.closest(
          'a, button, input, select, textarea, [role="button"], [data-cursor="pointer"]'
        )
      ) {
        return 'pointer';
      }
      return 'default';
    };

    const onMouseMove = (e: MouseEvent) => {
      latestX = e.clientX;
      latestY = e.clientY;
      latestMode = resolveMode(e.target);
      isVisible = true;
      if (!rafId) {
        rafId = window.requestAnimationFrame(flush);
      }
    };

    const onMouseLeave = () => {
      isVisible = false;
      scrollStore.mouseActive = false;
      setState((prev) => ({ ...prev, visible: false }));
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, [disabled]);

  return state;
}
