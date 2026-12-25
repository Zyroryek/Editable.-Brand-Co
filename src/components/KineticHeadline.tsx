import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, MotionConfig } from 'motion/react';

interface KineticHeadlineProps {
  text: string;
  accentWord?: string;
  reducedMotion?: boolean;
  className?: string;
}

interface CharNode {
  char: string;
  globalIndex: number;
  isAccent: boolean;
}

interface WordGroup {
  word: string;
  isAccent: boolean;
  chars: CharNode[];
}

function buildWords(text: string, accentWord?: string): WordGroup[] {
  const rawWords = text.trim().split(/\s+/);
  let globalIndex = 0;
  return rawWords.map((word) => {
    const clean = word.replace(/[.,!?;:]/g, '').toLowerCase();
    const isAccent = Boolean(accentWord && clean === accentWord.toLowerCase());
    const chars: CharNode[] = Array.from(word).map((char) => ({
      char,
      globalIndex: globalIndex++,
      isAccent,
    }));
    return { word, isAccent, chars };
  });
}

/**
 * Interactive kinetic typographic headline with cursor-proximity magnetic lift,
 * optical tilt/skew, dynamic accent ink shift, sweeping underline, and tap/click wave ripple.
 */
export function KineticHeadline({
  text,
  accentWord = 'Pixels',
  reducedMotion = false,
  className = '',
}: KineticHeadlineProps) {
  const charRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const lastPointerXRef = useRef<number | null>(null);
  const waveTimerRef = useRef<number | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [hoveredAccent, setHoveredAccent] = useState(false);
  const [waveOrigin, setWaveOrigin] = useState<number | null>(null);
  const [pointer, setPointer] = useState<{ x: number; y: number; vx: number } | null>(null);

  const words = buildWords(text, accentWord);

  useEffect(() => {
    return () => {
      if (waveTimerRef.current !== null) {
        window.clearTimeout(waveTimerRef.current);
      }
    };
  }, []);

  const handlePointerMove = useCallback((e: React.PointerEvent<HTMLHeadingElement>) => {
    if (e.pointerType === 'touch') return;
    const vx =
      lastPointerXRef.current !== null
        ? Math.max(-20, Math.min(20, (e.clientX - lastPointerXRef.current) * 0.7))
        : 0;
    lastPointerXRef.current = e.clientX;
    setPointer({ x: e.clientX, y: e.clientY, vx });
  }, []);

  const handlePointerLeave = useCallback(() => {
    lastPointerXRef.current = null;
    setPointer(null);
    setHoveredIndex(null);
    setHoveredAccent(false);
  }, []);

  const triggerWave = useCallback((origin: number) => {
    setWaveOrigin(origin);
    if (waveTimerRef.current !== null) {
      window.clearTimeout(waveTimerRef.current);
    }
    waveTimerRef.current = window.setTimeout(() => {
      setWaveOrigin(null);
      waveTimerRef.current = null;
    }, 760);
  }, []);

  const getCharPhysics = (idx: number, isAccent: boolean) => {
    if (!pointer) {
      return { y: 0, scale: 1, rotate: 0, skewX: 0, proximity: 0 };
    }
    const el = charRefs.current[idx];
    if (!el) {
      return { y: 0, scale: 1, rotate: 0, skewX: 0, proximity: 0 };
    }
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = pointer.x - cx;
    const dy = pointer.y - cy;
    const dist = Math.hypot(dx, dy);
    const radius = isAccent ? 155 : 135;
    const proximity = Math.max(0, 1 - dist / radius);
    const eased = proximity * proximity * (3 - 2 * proximity);

    return {
      y: -eased * 12,
      scale: 1 + eased * 0.14,
      rotate: (dx / radius) * eased * 8,
      skewX: -Math.max(-11, Math.min(11, pointer.vx * 0.45)) * eased,
      proximity: eased,
    };
  };

  return (
    <MotionConfig reducedMotion="never">
      <h1
        aria-label={text}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onPointerCancel={handlePointerLeave}
        className={`select-none cursor-default ${className}`}
        style={{ fontSize: 'clamp(1.875rem, 8.2vw, 4.35rem)' }}
      >
      <span aria-hidden="true" className="inline">
        {words.map((wordGroup, wIdx) => (
          <span
            key={`${wordGroup.word}-${wIdx}`}
            onPointerEnter={() => {
              if (wordGroup.isAccent) setHoveredAccent(true);
            }}
            onPointerLeave={() => {
              if (wordGroup.isAccent) setHoveredAccent(false);
            }}
            className="relative inline-flex whitespace-nowrap mr-[0.26em] last:mr-0 align-baseline"
          >
            {wordGroup.chars.map((node) => {
              const physics = getCharPhysics(node.globalIndex, node.isAccent);
              const isDirectHover = hoveredIndex === node.globalIndex;
              const isActiveInk =
                node.isAccent || isDirectHover || physics.proximity > 0.3;

              const isWaving = waveOrigin !== null;
              const waveDist = isWaving ? Math.abs(node.globalIndex - waveOrigin) : 0;

              return (
                <motion.span
                  key={node.globalIndex}
                  ref={(el) => {
                    charRefs.current[node.globalIndex] = el;
                  }}
                  initial={reducedMotion ? false : { opacity: 0, y: 20 }}
                  animate={
                    isWaving
                      ? {
                          opacity: 1,
                          y: [0, -Math.max(4, 15 - waveDist * 1.4), 0],
                          scale: [1, 1 + Math.max(0.02, 0.12 - waveDist * 0.01), 1],
                          rotate: 0,
                          skewX: 0,
                        }
                      : {
                          opacity: 1,
                          y: isDirectHover ? Math.min(physics.y, -10) : physics.y,
                          scale: isDirectHover ? Math.max(physics.scale, 1.15) : physics.scale,
                          rotate: physics.rotate,
                          skewX: physics.skewX,
                        }
                  }
                  transition={
                    isWaving
                      ? {
                          duration: 0.46,
                          delay: Math.min(0.24, waveDist * 0.026),
                          ease: [0.16, 1, 0.3, 1],
                        }
                      : pointer
                      ? {
                          type: 'spring',
                          stiffness: 460,
                          damping: 22,
                          mass: 0.48,
                        }
                      : {
                          duration: 0.55,
                          delay: Math.min(0.28, node.globalIndex * 0.016),
                          ease: [0.16, 1, 0.3, 1],
                        }
                  }
                  onPointerEnter={() => setHoveredIndex(node.globalIndex)}
                  onClick={() => triggerWave(node.globalIndex)}
                  className={`inline-block origin-bottom transition-colors duration-200 will-change-transform ${
                    node.isAccent
                      ? 'text-[var(--accent)] hover:text-[#F37021] dark:hover:text-[#FF7A2F]'
                      : isActiveInk
                      ? 'text-[var(--accent)]'
                      : 'text-[var(--text)]'
                  }`}
                >
                  {node.char}
                </motion.span>
              );
            })}

            {/* Sweeping kinetic underline beneath the accent word */}
            {wordGroup.isAccent && (
              <motion.span
                aria-hidden="true"
                initial={{ scaleX: 0, opacity: 0.4 }}
                animate={{
                  scaleX: hoveredAccent || waveOrigin !== null ? 1 : 0.32,
                  opacity: hoveredAccent || waveOrigin !== null ? 1 : 0.45,
                }}
                transition={{ type: 'spring', stiffness: 360, damping: 26 }}
                className="pointer-events-none absolute left-0 right-0 -bottom-1.5 h-[3px] sm:h-[3.5px] rounded-full origin-left bg-gradient-to-r from-[var(--accent)] via-[#5AC8FA] to-[#F37021]"
              />
            )}
          </span>
        ))}
      </span>
      </h1>
    </MotionConfig>
  );
}
