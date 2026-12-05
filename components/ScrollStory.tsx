'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Scroll-scrubbed visual story. All meaningful copy stays in accessible HTML. */
export function ScrollStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;

    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const photo = stage.querySelector<HTMLElement>('.story-photo');
      if (photo) gsap.set(photo, { scale: 1, yPercent: 0 });
      gsap.set(stage, {
        '--story-progress': 0,
        '--story-scale': 1,
        '--story-inner-scale': 0.78,
        '--story-rotate': '-9deg',
        '--story-inner-rotate': '9deg',
        '--story-shift': '0%',
      });

      if (photo) {
        gsap.fromTo(photo,
          { scale: 1.16, yPercent: 3 },
          {
            scale: 1,
            yPercent: -2,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top top',
              end: 'bottom bottom',
              scrub: 0.65,
              invalidateOnRefresh: true,
            },
          },
        );
      }

      gsap.to(stage, {
        '--story-progress': 1,
        '--story-scale': 1.22,
        '--story-inner-scale': 1.02,
        '--story-rotate': '9deg',
        '--story-inner-rotate': '-9deg',
        '--story-shift': '-18%',
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.65,
          invalidateOnRefresh: true,
        },
      });
    });
    media.add('(prefers-reduced-motion: reduce)', () => {
      const photo = stage.querySelector<HTMLElement>('.story-photo');
      if (photo) gsap.set(photo, { scale: 1, yPercent: 0 });
      gsap.set(stage, {
        '--story-progress': 0,
        '--story-scale': 1,
        '--story-inner-scale': 1,
        '--story-rotate': '0deg',
        '--story-inner-rotate': '0deg',
        '--story-shift': '0%',
      });
    });

    return () => media.revert();
  }, { scope: sectionRef, dependencies: [], revertOnUpdate: true });

  return (
    <section ref={sectionRef} className="scroll-story" aria-labelledby="story-title">
      <div className="scroll-story-sticky">
        <div ref={stageRef} className="story-stage" aria-hidden="true">
          <Image
            src="/images/elora-cinematic-story.webp"
            alt=""
            fill
            priority
            sizes="100vw"
            className="story-photo"
          />
          <div className="story-photo-overlay" />
          <div className="story-atmosphere" />
          <div className="story-object story-object-outer" />
          <div className="story-object story-object-inner" />
          <div className="story-light-beam" />
          <div className="story-stage-wordmark" aria-hidden="true">É</div>
          <div className="story-progress-line"><span /></div>
        </div>
        <div className="story-copy wrap">
          <p className="eyebrow">UMA EXPERIÊNCIA EM CINCO MOMENTOS</p>
          <h2 id="story-title">A luz de um<br /><em>novo sorriso.</em></h2>
          <p>Uma narrativa sobre acolhimento, conhecimento e cuidado humano. A essência de uma experiência que começa pela escuta.</p>
          <span className="story-scroll-hint">CONTINUE A ROLAR PARA REVELAR <i>↓</i></span>
        </div>
      </div>
    </section>
  );
}
