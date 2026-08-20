import React from 'react';

/**
 * Decorative SVG section divider — a golden highway curve with dashed center line.
 * Renders an inline SVG that visually separates two sections.
 */
export const SectionDivider: React.FC<{
  className?: string;
  reverse?: boolean; // flip the curve direction when needed
  color?: 'gold' | 'navy';
}> = ({ className = '', reverse = false, color = 'gold' }) => {
  const strokeColor = color === 'gold' ? '#F5B400' : '#123E73';
  const dashColor = color === 'gold' ? '#F5B400' : '#123E73';

  return (
    <div className={`relative w-full h-16 sm:h-20 md:h-24 overflow-hidden ${className}`}>
      <svg
        className="w-full h-full"
        preserveAspectRatio="none"
        viewBox="0 0 1440 80"
        fill="none"
        style={{ transform: reverse ? 'scaleY(-1)' : undefined }}
      >
        {/* Thick underlying road line */}
        <path
          d={reverse ? 'M0,60 C360,20 720,80 1080,40 S1440,0 1440,20' : 'M0,20 C360,60 720,0 1080,40 S1440,60 1440,40'}
          stroke={strokeColor}
          strokeWidth="6"
          strokeLinecap="round"
          opacity="0.3"
        />

        {/* Thin dashed animated center line */}
        <path
          d={reverse ? 'M0,50 C360,10 720,70 1080,30 S1440,-10 1440,10' : 'M0,10 C360,50 720,-10 1080,30 S1440,70 1440,50'}
          stroke={dashColor}
          strokeWidth="2"
          strokeDasharray="10 10"
          className="animate-road-move"
          opacity="0.7"
        />

        {/* Subtle glow beneath */}
        <path
          d={reverse ? 'M0,55 C360,15 720,65 1080,25 S1440,-5 1440,5' : 'M0,5 C360,45 720,-5 1080,25 S1440,45 1440,35'}
          stroke={dashColor}
          strokeWidth="12"
          strokeLinecap="round"
          opacity="0.08"
          filter="url(#glow)"
        />

        <defs>
          <filter id="glow">
            <feGaussianBlur stdDeviation="6" />
          </filter>
        </defs>
      </svg>
    </div>
  );
};

/**
 * Small decorative bullet/divider for inline use (e.g., between section header badge and heading).
 */
export const GoldBullet: React.FC = () => (
  <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#F5B400] shadow-sm shadow-[#F5B400]/50" />
);

/**
 * Decorative corner ribbon — small golden L-shaped corner accent.
 * Useful on cards, panels, badges.
 */
export const CornerRibbon: React.FC<{
  position?: 'tl' | 'tr' | 'bl' | 'br';
  className?: string;
}> = ({ position = 'tl', className = '' }) => {
  const positions: Record<string, string> = {
    tl: 'top-0 left-0 border-t border-l',
    tr: 'top-0 right-0 border-t border-r',
    bl: 'bottom-0 left-0 border-b border-l',
    br: 'bottom-0 right-0 border-b border-r',
  };

  return (
    <div
      className={`absolute w-6 h-6 border-[#F5B400] border-opacity-40 ${positions[position]} ${className}`}
    />
  );
};
