"use client"
import React, { useEffect } from 'react'
import Header from '@/components/Header'
import Footer from "@/components/Footer";
import ContentPage from "@/components/ContentPage";
import { useTranslations } from 'next-intl'
import ContactItem from './ContactItem';
import style from './style.module.scss';
import Loader from '@/components/Loader/Loader';
import { useAnimation } from '@/context/AnimationContext';


const page = () => {
  const t = useTranslations();
  const { setHasAnimated } = useAnimation();

  useEffect(() => {
    setHasAnimated(true); 
  }, [])

  return (
    <div>
      <Loader isShort/>
      <Header />
      <ContentPage
        title="Contact Me"
        description="Let’s build something great together. "
        wrapperClass={style.content}
      >
        <ContactItem
          label="My email"
          url='mailto://pjaworski.dev@gmail.com'
          value='pjaworski.dev@gmail.com'
        />
        <ContactItem
          label="LinkedIn"
          url='https://linkedin.com/in/p-jaworski'
          value='linkedin.com/in/p-jaworski'
        />
        <ContactItem
          label="UpWork"
          url='https://www.upwork.com/freelancers/~01ac60783564e2ee6e'
          value='upwork.com/freelancers/~01ac60783564e2ee6e'
        />
      </ContentPage>
      <Footer />
    </div>
  )
}

export default page