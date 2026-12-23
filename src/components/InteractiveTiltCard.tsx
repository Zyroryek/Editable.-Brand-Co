import React, { useRef, useState } from 'react';

interface InteractiveTiltCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  disabled?: boolean;
  glareOpacity?: number;
}

/**
 * Smooth GPU-composited cursor tilt + subtle specular light sheen for desktop hover.
 * Automatically disables on touch pointers or when `disabled` is true.
 */
export function InteractiveTiltCard({
  children,
  className = '',
  maxTilt = 4,
  disabled = false,
  glareOpacity = 0.14,
}: InteractiveTiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState<{ transform: string; glareX: number; glareY: number; active: boolean }>({
    transform: 'perspective(1100px) rotateX(0deg) rotateY(0deg) translate3d(0,0,0)',
    glareX: 50,
    glareY: 50,
    active: false,
  });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (disabled || e.pointerType !== 'mouse' || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * maxTilt * 2;
    const rotateX = (0.5 - py) * maxTilt * 2;
    setStyle({
      transform: `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translate3d(0, -3px, 0)`,
      glareX: Math.round(px * 100),
      glareY: Math.round(py * 100),
      active: true,
    });
  };

  const handlePointerLeave = () => {
    setStyle((prev) => ({
      ...prev,
      transform: 'perspective(1100px) rotateX(0deg) rotateY(0deg) translate3d(0,0,0)',
      active: false,
    }));
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        transform: style.transform,
        transition: style.active
          ? 'transform 120ms cubic-bezier(0.22, 1, 0.36, 1)'
          : 'transform 420ms cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className={`relative will-change-transform ${className}`}
    >
      {children}
      {!disabled && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300 z-20"
          style={{
            opacity: style.active ? glareOpacity : 0,
            background: `radial-gradient(420px circle at ${style.glareX}% ${style.glareY}%, rgba(255,255,255,0.65), transparent 60%)`,
          }}
        />
      )}
    </div>
  );
}
