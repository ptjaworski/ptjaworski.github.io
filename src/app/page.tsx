"use client"
import React, { useEffect } from 'react'
import Hero from '@/components/Hero'
import HeroAnimate from '@/components/HeroAnimate'
import Projects from '@/components/Projects'
import CTASection from "@/components/CTA";
import Footer from "@/components/Footer";
import { useTranslations } from 'next-intl'
import useLenis from '@/hooks/useLenis';
import Loader from '@/components/Loader/Loader'

const page = () => {
  const t = useTranslations();

  useEffect(() => {

    // ScrollTrigger.normalizeScroll(true);

    // let scrollSpeed = 0.9; // prop for slower or faster scrolling
    // let targetScroll = window.scrollY;
    // let isScrolling = false;

    // function slowScroll() {
    //   if (!isScrolling) return;
    //   window.scrollTo(0, targetScroll);
    //   targetScroll += (window.scrollY - targetScroll) * scrollSpeed;
    //   requestAnimationFrame(slowScroll);
    // }

    // window.addEventListener("wheel", (e) => {
    //   e.preventDefault();
    //   targetScroll += e.deltaY * scrollSpeed;
    //   if (!isScrolling) {
    //     isScrolling = true;
    //     slowScroll();
    //   }
    // }, { passive: false });

  }, [])

  // useLenis();
  // useEffect(() => {
  //   (async () => {
  //     const LocomotiveScroll = (await import("locomotive-scroll")).default;
  //     new LocomotiveScroll({
  //       lenisOptions: {
  //         duration: 1,

  //         wheelMultiplier: 0.2,
  //         touchMultiplier: 1, 
  //       },
  //     });
  //   })();
  // }, []);

  return (
    <div>
      <Loader/>
      <Hero />
      <HeroAnimate />
      <Projects />
      <CTASection />
      <Footer />
    </div>
  )
}

export default page