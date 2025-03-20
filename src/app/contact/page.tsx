"use client"
import React from 'react'
import Header from '@/components/Header'
import Footer from "@/components/Footer";
import { useTranslations } from 'next-intl'

const page = () => {
  const t = useTranslations();

  return (
    <div>
      <Header/>

      <Footer />
    </div>
  )
}

export default page