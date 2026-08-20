import React, { useEffect, useRef } from 'react';

/**
 * A set of decorative floating dots/particles that drift slowly in the background.
 * Purely aesthetic — no interaction, pointer-events: none.
 * Place inside a section with relative positioning.
 */
export const FloatingParticles: React.FC<{
  count?: number;
  size?: number;       // base diameter in px
  color?: string;
  opacity?: number;
  speed?: number;      // seconds per float cycle
  className?: string;
}> = ({
  count = 18,
  size = 4,
  color = '#F5B400',
  opacity = 0.2,
  speed = 6,
  className = '',
}) => {
  const particles = Array.from({ length: count }, (_, i) => ({
    id: i,
    left: `${((i * 37 + 13) % 97)}%`,
    top: `${((i * 53 + 7) % 97)}%`,
    delay: `${(i * 0.7) % 5}s`,
    duration: `${speed + (i % 4)}s`,
    w: size + (i % 3),
    h: size + (i % 3),
  }));

  return (
    <div className={`absolute inset-0 pointer-events-none overflow-hidden ${className}`}>
      {particles.map((p) => (
        <div
          key={p.id}
          className="animate-float-particle rounded-full"
          style={{
            left: p.left,
            top: p.top,
            width: p.w,
            height: p.h,
            backgroundColor: color,
            opacity: opacity,
            animationDelay: p.delay,
            animationDuration: p.duration,
          }}
        />
      ))}
    </div>
  );
};

/**
 * Small decorative decorative dot grid — a curtain of evenly-spaced dots
 * (like the existing radial-gradient dot patterns, but rendered as actual DOM nodes
 * so we can animate/select them).
 */
export const DotGrid: React.FC<{
  columns?: number;
  rows?: number;
  size?: number;
  color?: string;
  gap?: number;
  opacity?: number;
  className?: string;
}> = ({
  columns = 28,
  rows = 16,
  size = 2,
  color = '#123E73',
  gap = 28,
  opacity = 0.4,
  className = '',
}) => {
  return (
    <div
      className={`absolute inset-0 pointer-events-none ${className}`}
      style={{ background: `radial-gradient(${color} 1px, transparent 1px)`, backgroundSize: `${gap}px ${gap}px`, opacity }}
    />
  );
};
