"use client"
import React from 'react'
import Hero from '@/components/Hero'
import HeroAnimate from '@/components/HeroAnimate'
import Projects from '@/components/Projects'
import CTASection from "@/components/CTA";
import Footer from "@/components/Footer";
import Loader from '@/components/Loader/Loader'

const page = () => {
  
  return (
    <>
      <Loader/>
      <Hero />
      <HeroAnimate />
      <Projects />
      <CTASection />
      <Footer />
    </>
  )
}

export default page