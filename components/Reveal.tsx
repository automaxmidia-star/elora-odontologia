'use client';

import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function Reveal({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const node = ref.current;
    if (!node) return;

    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(node,
        { autoAlpha: 0, y: 26 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.85,
          ease: 'power2.out',
          scrollTrigger: { trigger: node, start: 'top 88%', once: true },
        },
      );
    });
    media.add('(prefers-reduced-motion: reduce)', () => {
      gsap.set(node, { autoAlpha: 1, y: 0 });
    });
    return () => media.revert();
  }, { scope: ref, dependencies: [], revertOnUpdate: true });

  return <div ref={ref} className={`reveal ${className}`}>{children}</div>;
}
