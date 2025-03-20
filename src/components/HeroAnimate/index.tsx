'use client';
import React, { forwardRef, useEffect, useRef } from 'react';
import style from './style.module.scss';
import clsx from 'clsx';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';

const AnimationBlock: React.FC<{ isOpposite?: boolean }> = ({ isOpposite }) => {
  const firstRef = useRef<HTMLDivElement>(null);
  const secRef = useRef<HTMLDivElement>(null);
  const slider = useRef<HTMLDivElement>(null);
  let xPercent = 0;
  let direction = 1;
  let animationFrameId: number;
  let lastTime = performance.now();

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    gsap.to(slider.current, {
      scrollTrigger: {
        trigger: document.documentElement,
        start: 0,
        end: window.innerHeight,
        scrub: true,
        onUpdate: e => (direction = e.direction * -1),
      },
      x: '=-300px',
    });

    const playAnimation = (time: number) => {
      const deltaTime = (time - lastTime) / 16.67; // normalize to ~60fps time step (16.67ms per frame)
      lastTime = time;

      if (xPercent <= -100) xPercent = 0;
      if (xPercent > 0) xPercent = -100;
      if (firstRef.current && secRef.current) {
        gsap.set(firstRef.current, { xPercent });
        gsap.set(secRef.current, { xPercent });
        xPercent += (isOpposite ? 0.02 : 0.01) * direction * deltaTime; // Adjusted for 60fps
        animationFrameId = requestAnimationFrame(playAnimation);
      }
    };

    const scrollTrigger = ScrollTrigger.create({
      trigger: slider.current,
      start: 'top bottom',
      end: 'bottom top',
      onEnter: () => animationFrameId = requestAnimationFrame(playAnimation),
      onLeave: () => cancelAnimationFrame(animationFrameId),
      onEnterBack: () => animationFrameId = requestAnimationFrame(playAnimation),
      onLeaveBack: () => cancelAnimationFrame(animationFrameId),
    });

    return () => {
      cancelAnimationFrame(animationFrameId);
      scrollTrigger.kill();
    };
  }, []);

  return (
    <div ref={slider} className={clsx(style.container, isOpposite && style.isOpposite)}>
      <Line ref={firstRef} />
      <Line ref={secRef} />
    </div>
  );
};

const Line = forwardRef<HTMLDivElement>((_, ref) => {
  const stack = [
    'React', 'Typescript', 'Next.js', 'React Native', 'Sass', 'Figma', 'PHP', 'GSAP', 'Redux', 'Gulp', 'Tailwind', 'Preact', 'Git',
    'React', 'Typescript', 'Next.js', 'React Native', 'Sass', 'Figma', 'PHP', 'GSAP', 'Redux', 'Gulp', 'Tailwind', 'Preact', 'Git'
  ];
  return (
    <div ref={ref} className={clsx(style.line)}>
      {stack.map((technology, i) => (
        <span className={style.st} key={technology + i}>{technology}</span>
      ))}
    </div>
  );
});

Line.displayName = 'Line';

const Content = () => {
  return (
    <div className={style.animation_container}>
      <AnimationBlock />
      <AnimationBlock isOpposite />
    </div>
  );
};

export default Content;
