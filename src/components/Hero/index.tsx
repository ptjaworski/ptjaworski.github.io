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
        const textRect = textEl.getBoundingClientRect();
        const centerX = window.innerWidth / 2 - textRect.width / 2;
        const centerY = window.innerHeight / 2 - textRect.height / 2;
  
        // to hide the element initially
        gsap.set(textEl, { opacity: 0,  x: centerX - textRect.left, y: centerY - textRect.top });
  
        // make it appear after 2s
        setTimeout(() => {


          gsap.to(textEl, { opacity: 1, duration: 0,  x: centerX - textRect.left, y: centerY - textRect.top, zIndex: 1000 });
  
          
          setTimeout(() => {
  
            gsap.fromTo(textEl, {
              x: centerX - textRect.left,
              y: centerY - textRect.top,
              zIndex: 171,
              duration: 1,
              opacity: 1,
              ease: "power2.inOut",
            },
            {
              x: 0,
              y: 0,
              zIndex: 171,
              duration: 1,
              opacity: 1,
              ease: "power2.inOut",
            }
          );
          }, 500); // Start animation after 0.5s

          setTimeout(() => {
            gsap.to(textEl, { zIndex: 10 });
          }, 2000) // after animation fire (500 delay + 1000 transition + 500 loader opacity) - set z-index back to 10
        }, 1250);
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
         I'm Patryk, a frontend & mobile developer with over than 3 years of commercial development experience. 
        I specialize in creating <a href="/nolk-mobile-first" target='_blank'>modern responsive websites</a>, <a href="https://weblxapplications.com/products" target='_blank'>browser extensions</a>, progressive web applications, <a href="https://weblxapplications.com/products/" target='_blank'>mobile apps</a>, client-side code optimization, and much more. <span className={style.hide_text}>I enjoy crafting code from scratch but can also deliver well-structured source code within modern web frameworks.</span> Through a proven software development process, I create high-quality, scalable, and user-friendly digital products.
      </p>
    </div>
  )
}

export default index