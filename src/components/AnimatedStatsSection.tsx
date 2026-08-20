import React, { useEffect, useRef, useState } from 'react';
import { Truck, MapPin, PackageCheck, ShieldCheck, ArrowRight } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

interface StatItem {
  value: number;
  suffix: string;
  label: string;
  icon: React.ElementType;
  color: string;
}

const STATS: StatItem[] = [
  {
    value: 25,
    suffix: '+',
    label: 'Years on the Road',
    icon: Truck,
    color: 'text-[#F5B400]',
  },
  {
    value: 34,
    suffix: '+',
    label: 'Tamil Nadu Districts Covered',
    icon: MapPin,
    color: 'text-emerald-400',
  },
  {
    value: 5000,
    suffix: '+',
    label: 'Consignments Delivered',
    icon: PackageCheck,
    color: 'text-[#123E73]',
  },
  {
    value: 100,
    suffix: '%',
    label: 'On-Time Commitment',
    icon: ShieldCheck,
    color: 'text-[#F5B400]',
  },
];

export const AnimatedStatsSection: React.FC = () => {
  return (
    <section className="relative py-16 lg:py-20 bg-[#071A33] overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 pointer-events-none opacity-15">
        <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 1440 300" fill="none">
          <path
            d="M0,150 C360,50 720,250 1080,150 S1440,100 1440,150"
            stroke="#F5B400"
            strokeWidth="1.5"
            strokeDasharray="6 6"
            className="animate-road-move"
          />
          <path
            d="M0,200 C400,100 800,200 1200,120"
            stroke="#123E73"
            strokeWidth="3"
          />
        </svg>
      </div>

      {/* Decorative Glow Spheres */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-[#123E73]/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-[#F5B400]/8 rounded-full blur-3xl pointer-events-none" />

      {/* Decorative Corner Accents */}
      <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-[#F5B400]/40 pointer-events-none" />
      <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-[#F5B400]/40 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Label */}
        <ScrollReveal threshold={0.3}>
          <div className="text-center mb-12">
            <span className="inline-block text-xs font-mono font-bold uppercase tracking-widest text-[#F5B400] bg-[#123E73]/60 px-4 py-1.5 rounded-full border border-[#F5B400]/30 shadow-sm">
              Our Numbers
            </span>
          </div>
        </ScrollReveal>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {STATS.map((stat, idx) => {
            const IconComponent = stat.icon;

            return (
              <ScrollReveal key={stat.label} direction="scale" delay={idx * 120} threshold={0.2}>
                <div className="relative bg-gradient-to-br from-[#0c223f] to-[#071A33] rounded-2xl p-4 sm:p-8 border border-[#123E73] hover:border-[#F5B400]/50 transition-all duration-300 group overflow-hidden shadow-lg">
                  {/* Hover Gold Glow */}
                  <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#F5B400]/5 rounded-full blur-2xl group-hover:bg-[#F5B400]/15 transition-all duration-300 pointer-events-none" />

                  {/* Top Icon */}
                  <div className={`w-12 h-12 rounded-xl ${stat.color.replace('text-', 'bg-')}/20 backdrop-blur-sm border border-${stat.color.replace('text-', '')}/30 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                    <IconComponent className={`w-6 h-6 ${stat.color}`} />
                  </div>

                  {/* Animated Number */}
                  <div className="relative">
                    <AnimateCounter target={stat.value} suffix={stat.suffix} />
                  </div>

                  {/* Label */}
                  <p className="mt-2 text-sm sm:text-base text-slate-300 font-medium leading-relaxed">
                    {stat.label}
                  </p>

                  {/* Bottom Decorative Line */}
                  <div className="mt-5 pt-4 border-t border-[#123E73]/60 flex items-center gap-2 text-xs text-slate-500">
                    <div className="h-1 w-8 rounded-full bg-[#F5B400]/40" />
                    <span>Trusted Performance</span>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Bottom Trust Statement */}
        <ScrollReveal direction="left" delay={500} threshold={0.2}>
          <div className="mt-10 text-center">
            <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#123E73]/80 border border-[#F5B400]/30 text-[#F5B400] text-xs font-semibold uppercase tracking-wider shadow-md">
              <ShieldCheck className="w-4 h-4" />
              <span>Every Number Tells a Story of Trust</span>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

/** Animated counter that counts from 0 to target */
function AnimateCounter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          // Animate over 1.8s with easeOutExpo-like feel
          const duration = 1800;
          const start = performance.now();

          const step = (now: number) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            // Ease out: cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(eased * target);
            setCount(current);

            if (progress < 1) {
              requestAnimationFrame(step);
            } else {
              setCount(target);
            }
          };

          requestAnimationFrame(step);
        }
      },
      { threshold: 0.3 }
    );

    const el = ref.current;
    if (el) observer.observe(el);
    return () => observer.disconnect();
  }, [target, hasAnimated]);

  return (
    <span ref={ref} className="text-4xl sm:text-5xl lg:text-6xl font-heading font-black text-white tracking-tight">
      {count}
      <span className="text-2xl sm:text-3xl lg:text-4xl ml-1 opacity-80">{suffix}</span>
    </span>
  );
}
