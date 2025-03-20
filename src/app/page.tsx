"use client"
import React, { useEffect } from 'react'
import Hero from '@/components/Hero'
import HeroAnimate from '@/components/HeroAnimate'
import Projects from '@/components/Projects'
import CTASection from "@/components/CTA";
import Footer from "@/components/Footer";
import { useTranslations } from 'next-intl'

const page = () => {
  const t = useTranslations();

  
  // useEffect(() => {
  //   (async () => {
  //     const LocomotiveScroll = (await import("locomotive-scroll")).default;
  //     new LocomotiveScroll({
  //       lenisOptions: {
  //         duration: 1,

  //         // wheelMultiplier: 0.2,
  //         touchMultiplier: 1, 
  //       },
  //     });
  //   })();
  // }, []);

  return (
    <div>
      <Hero />
      <HeroAnimate/>
      <Projects />
      <CTASection/>
      <Footer/>
    </div>
  )
}

export default page