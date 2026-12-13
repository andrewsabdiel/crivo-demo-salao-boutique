'use client';

import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

interface ParallaxProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  /** Intensidade do deslocamento vertical (em % da altura do próprio elemento). */
  speed?: number;
  /** Rotação extra (graus) aplicada ao longo da rolagem. */
  rotate?: number;
}

/** Parallax em camadas com GSAP ScrollTrigger (ignorado com prefers-reduced-motion). */
export function Parallax({ children, className, style, speed = 12, rotate = 0 }: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { yPercent: -speed, rotate: -rotate },
        {
          yPercent: speed,
          rotate,
          ease: 'none',
          scrollTrigger: {
            trigger: el.parentElement ?? el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [speed, rotate]);

  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  );
}
