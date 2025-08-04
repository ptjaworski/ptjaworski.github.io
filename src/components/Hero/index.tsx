"use client";
import React, { useLayoutEffect, useRef } from "react";
import style from "./style.module.scss";
import Header from "@/components/Header";
import clsx from "clsx";
import gsap from "gsap";
import { useAnimation } from "@/context/AnimationContext";

const index = () => {
  const textRef = useRef<HTMLSpanElement>(null);
  const { hasAnimated, setHasAnimated } = useAnimation(); // global animation state
  useLayoutEffect(() => {
    if (hasAnimated || !textRef.current) return;
    setHasAnimated(true);
  
    const textEl = textRef.current;
    const textRect = textEl.getBoundingClientRect();
    const centerX = window.innerWidth / 2 - textRect.width / 2;
    const centerY = window.innerHeight / 2 - textRect.height / 2;
  
    gsap.set(textEl, { zIndex: 180, opacity: 0, x: centerX - textRect.left, y: centerY - textRect.top });
  
    setTimeout(() => {
      document.querySelectorAll('.first_word__loader').forEach(e => e.remove())

      gsap.to(textEl, { opacity: 1, duration: 0 });
  
      setTimeout(() => {
        gsap.fromTo(
          textEl,
          { x: centerX - textRect.left, y: centerY - textRect.top, opacity: 1, ease: "power2.inOut" },
          { x: 0, y: 0, duration: 1, ease: "power2.inOut",
            onComplete: () => {
              // when anim finished - disable overflow and zIndex
              setTimeout(() => {
                gsap.to(textEl, { zIndex: 10 });
                document.documentElement.style.overflow = '';
                document.body.style.overflow = '';
              }, 800);
                            
            
            }
           },
        );
      }, 400);
  
      // setTimeout(() => {
        // gsap.to(textEl, { zIndex: 10 });
        //   document.documentElement.style.overflow = '';
        //   document.body.style.overflow = '';
      // }, 2500);
    }, 1250);
  }, [hasAnimated]);
  
  

  return (
    <div className={clsx(style.content, "content_wrapper")}>
      <Header />
      <p className={style.text}>
        <span className={style.first_word}><span ref={textRef}>Hello,</span></span>
         I'm Patryk, a frontend & mobile developer with more than 3 years of commercial development experience. 
        I specialize in creating <a href="/nolk-mobile-first" target='_blank'>modern responsive websites</a>, <a href="https://weblxapplications.com/products" target='_blank'>browser extensions</a>, progressive web applications, <a href="https://weblxapplications.com/products/" target='_blank'>mobile apps</a>, client-side code optimization, and more. 
        <span className={style.hide_text}> I also enjoy developing open-source projects, designing clean and aesthetic interfaces.</span> Through a proven software development process, I create scalable, and user-friendly digital products.
      </p>
    </div>
  )
}

export default index