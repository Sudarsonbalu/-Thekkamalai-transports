import React, { useEffect, useRef, useState, type ReactNode } from 'react';

interface ScrollRevealProps {
  children: ReactNode;
  threshold?: number;
  rootMargin?: string;
  delay?: number;
  direction?: 'up' | 'left' | 'right' | 'scale';
  className?: string;
}

export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  threshold = 0.12,
  rootMargin = '0px 0px -30px 0px',
  delay = 0,
  direction = 'up',
  className = '',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(element);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  const animClass =
    direction === 'up'
      ? 'animate-reveal-up'
      : direction === 'left'
        ? 'animate-reveal-left'
        : direction === 'right'
          ? 'animate-reveal-right'
          : 'animate-reveal-scale';

  return (
    <div
      ref={ref}
      className={`${isVisible ? '' : `${animClass} opacity-0`} ${className}`}
      style={isVisible ? undefined : { animationDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};
