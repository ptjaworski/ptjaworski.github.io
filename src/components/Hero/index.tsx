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
    if (hasAnimated) return; 
    setHasAnimated(true); 
  
    const handleLoad = () => {
      if (textRef.current) {
        const textEl = textRef.current;
  
        // to hide the element initially
        gsap.set(textEl, { opacity: 0 });
  
        // make it appear after 2s
        setTimeout(() => {
          const textRect = textEl.getBoundingClientRect();
          const centerX = window.innerWidth / 2 - textRect.width / 2;
          const centerY = window.innerHeight / 2 - textRect.height / 2;

          gsap.to(textEl, { opacity: 1, duration: 0.2,  x: centerX - textRect.left, y: centerY - textRect.top, zIndex: 1000 });
  
          
          setTimeout(() => {
  
            gsap.fromTo(textEl, {
              x: centerX - textRect.left,
              y: centerY - textRect.top,
              zIndex: 1000,
              duration: 1,
              opacity: 1,
              ease: "power2.inOut",
            },
            {
              x: 0,
              y: 0,
              zIndex: 1000,
              duration: 1,
              opacity: 1,
              ease: "power2.inOut",
            }
          );
          }, 500); // Start animation after 0.5s

          setTimeout(() => {
            gsap.to(textEl, { zIndex: 10 });
          }, 2000) // after animation fire (500 delay + 1000 transition + 500 loader opacity) - set z-index back to 10
        }, 1100);
      }
    };
  
    if (document.readyState === "complete") {
      handleLoad();
    } else {
      window.addEventListener("load", handleLoad);
      return () => window.removeEventListener("load", handleLoad);
    }
  }, [hasAnimated]);
  

  return (
    <div className={clsx(style.content, "content_wrapper")}>
      <Header />
      <p className={style.text}>
        <span className={style.first_word}><span ref={textRef}>Hello,</span></span>
         I'm Patryk, a frontend & mobile developer with 3 years of commercial development experience. 
        I specialize in creating <a href="http://weblxapplications.com/" target='_blank'>modern responsive websites</a>, <a href="https://weblxapplications.com/products" target='_blank'>browser extensions</a>, progressive web applications, <a href="https://weblxapplications.com/products/" target='_blank'>mobile apps</a>, client-side code optimization, and much more. I enjoy writing code from scratch but can also provide HTML, CSS, and JS packaged into a modern web framework. I create high-quality products through a proven software development process.
      </p>
    </div>
  )
}

export default index