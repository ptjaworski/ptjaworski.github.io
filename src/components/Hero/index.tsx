import React from 'react'
import style from './style.module.scss';
import Header from '@/components/Header';
import clsx from 'clsx';

const index = () => {
  return (
    <div className={clsx(style.content, "content_wrapper")}>
      <Header />
      <p className={style.text}>
        <span className={style.first_word}>Hello,</span> I'm Patryk, a frontend & mobile developer with 3 years of commercial development experience. 
        I specialize in creating <a href="http://weblxapplications.com/" target='_blank'>modern responsive websites</a>, <a href="https://weblxapplications.com/products" target='_blank'>browser extensions</a>, progressive web applications, <a href="https://weblxapplications.com/products/" target='_blank'>mobile apps</a>, client-side code optimization, and much more. I enjoy writing code from scratch but can also provide HTML, CSS, and JS packaged into a modern web framework. I create high-quality products through a proven software development process.
      </p>
    </div>
  )
}

export default index