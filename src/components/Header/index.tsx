import React, { useEffect, useState } from 'react'
import style from './style.module.scss';
import Link from 'next/link';
import clsx from 'clsx';

const index = () => {
  const [isScrolled, setIsScrolled] = useState<boolean>(false);

  // useEffect(() => {
  //   const handleScroll = () => {
  //     setIsScrolled(window.scrollY > 400);
  //   };

  //   window.addEventListener('scroll', handleScroll);
  //   return () => {
  //     window.removeEventListener('scroll', handleScroll);
  //   };
  // }, []);
  return (
    <>
      <div className={style.fix_gap} />
      <div className={clsx(style.header, isScrolled && style.scrolled)}>
        <div className={clsx(style.header_content, "content_wrapper")}>
          <Link href="/" className={style.logo}>
                <p className={style.copyright}>©</p>
                <div className={style.name}>
                    <p className={style.codeBy}>Code by</p>
                    <p className={style.patryk}>Patryk</p>
                    <p className={style.jaworski}>Jaworski</p>
                </div>
          </Link>

          <nav className={style.nav}>
            <a href="https://github.com/gerwld" target="_blank">Github</a>
            <Link href="/contact">Contact</Link>
            <a href="https://www.linkedin.com/in/p-jaworski/" target="_blank">LinkedIn</a>
          </nav>
        </div>
      </div>
    </>
  )
}

export default index