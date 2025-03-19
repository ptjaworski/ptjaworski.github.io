"use client"
import React, { useEffect } from 'react'
import Hero from '@/components/Hero'
import Projects from '@/components/Projects'

const page = () => {

  useEffect(() => {
    (async () => {
      const LocomotiveScroll = (await import("locomotive-scroll")).default;
      new LocomotiveScroll();
    })();

  }, [])

  return (
    <div>
      <Hero />
      <Projects />
    </div>
  )
}

export default page