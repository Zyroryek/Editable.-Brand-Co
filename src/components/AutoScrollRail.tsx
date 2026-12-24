import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';

export type AutoScrollDirection = 'left' | 'right' | 'up' | 'down';

interface AutoScrollRailProps {
  children: ReactNode;
  direction?: AutoScrollDirection;
  /** Scroll velocity in pixels per second. Defaults to 44. */
  speed?: number;
  /** Explicitly paused by user toggle. */
  paused?: boolean;
  /** Outer viewport classes (e.g. mask, height, padding). */
  className?: string;
  /** Flex gap in pixels between items (also applied as trailing seam padding). */
  gapPx?: number;
}

/**
 * GPU-composited infinite auto-scroll rail driven by requestAnimationFrame.
 *
 * Uses two identical DOM copies and measures the exact loop period of copy A
 * (including trailing gap) via ResizeObserver so looping is 100% seamless across
 * every viewport width/height without CSS keyframe stalls or reduced-motion freezes.
 */
export function AutoScrollRail({
  children,
  direction = 'left',
  speed = 44,
  paused = false,
  className = '',
  gapPx = 20,
}: AutoScrollRailProps) {
  const isVertical = direction === 'up' || direction === 'down';
  const trackRef = useRef<HTMLDivElement>(null);
  const copyARef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(paused);
  const cardHoverRef = useRef(false);
  const speedRef = useRef(speed);
  const currentVelocityRef = useRef(paused ? 0 : speed);
  const offsetRef = useRef(0);
  const loopSizeRef = useRef(0);
  const initializedRef = useRef(false);
  const [, setReady] = useState(false);

  pausedRef.current = paused;
  speedRef.current = speed;

  // Measure the exact pixel period of one complete copy
  useEffect(() => {
    const copyA = copyARef.current;
    if (!copyA) return;

    const measure = () => {
      const size = isVertical
        ? copyA.getBoundingClientRect().height
        : copyA.getBoundingClientRect().width;
      if (size > 0) {
        const prev = loopSizeRef.current;
        loopSizeRef.current = size;
        // Start reverse directions cleanly shifted so content immediately fills viewport
        if (!initializedRef.current) {
          offsetRef.current =
            direction === 'right' || direction === 'down' ? -size : 0;
          initializedRef.current = true;
          setReady(true);
        } else if (prev > 0 && Math.abs(offsetRef.current) > size) {
          offsetRef.current = offsetRef.current % size;
        }
      }
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(copyA);
    // Re-measure shortly after mount in case web fonts or images finish sizing
    const t1 = window.setTimeout(measure, 180);
    const t2 = window.setTimeout(measure, 750);

    return () => {
      ro.disconnect();
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [isVertical, direction, children]);

  // Continuous GPU-accelerated rAF motion loop with inertial hover/pause damping
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let rafId = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = Math.min(0.05, Math.max(0, (now - lastTime) / 1000));
      lastTime = now;

      // Fallback measurement if ResizeObserver hasn't fired yet
      if (loopSizeRef.current <= 0 && copyARef.current) {
        const size = isVertical
          ? copyARef.current.getBoundingClientRect().height
          : copyARef.current.getBoundingClientRect().width;
        if (size > 0) {
          loopSizeRef.current = size;
          if (!initializedRef.current) {
            offsetRef.current =
              direction === 'right' || direction === 'down' ? -size : 0;
            initializedRef.current = true;
          }
        }
      }

      const loopSize = loopSizeRef.current;
      const shouldHold = pausedRef.current || cardHoverRef.current;
      const targetVelocity = shouldHold ? 0 : speedRef.current;

      // Smooth inertial ease for start/stop
      const ease = 1 - Math.exp(-dt * (shouldHold ? 11 : 6.5));
      currentVelocityRef.current += (targetVelocity - currentVelocityRef.current) * ease;
      if (Math.abs(currentVelocityRef.current) < 0.08 && shouldHold) {
        currentVelocityRef.current = 0;
      }

      if (loopSize > 0 && currentVelocityRef.current !== 0) {
        const delta = currentVelocityRef.current * dt;
        if (direction === 'left' || direction === 'up') {
          offsetRef.current -= delta;
          if (offsetRef.current <= -loopSize) {
            offsetRef.current += loopSize;
          }
        } else {
          offsetRef.current += delta;
          if (offsetRef.current >= 0) {
            offsetRef.current -= loopSize;
          }
        }
      }

      const x = isVertical ? 0 : offsetRef.current;
      const y = isVertical ? offsetRef.current : 0;
      track.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;

      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [direction, isVertical]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const target = e.target as Element | null;
    cardHoverRef.current = Boolean(target?.closest('[data-scroll-card]'));
  };

  const handlePointerLeave = () => {
    cardHoverRef.current = false;
  };

  const copyStyle = isVertical
    ? { gap: `${gapPx}px`, paddingBottom: `${gapPx}px` }
    : { gap: `${gapPx}px`, paddingRight: `${gapPx}px` };

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerCancel={handlePointerLeave}
      className={`overflow-hidden ${isVertical ? 'h-full w-full' : 'w-full'} ${className}`}
    >
      <div
        ref={trackRef}
        style={{ willChange: 'transform' }}
        className={`flex ${
          isVertical ? 'flex-col w-full h-max' : 'flex-row w-max items-stretch'
        }`}
      >
        <div
          ref={copyARef}
          style={copyStyle}
          className={`flex shrink-0 ${
            isVertical ? 'flex-col w-full' : 'flex-row items-stretch'
          }`}
        >
          {children}
        </div>
        <div
          aria-hidden="true"
          style={copyStyle}
          className={`flex shrink-0 ${
            isVertical ? 'flex-col w-full' : 'flex-row items-stretch'
          }`}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
