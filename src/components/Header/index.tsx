import React from 'react'
import style from './style.module.scss';
import Link from 'next/link';
import clsx from 'clsx';

const index = () => {
  return (
    <>
      <div className={style.fix_gap} />
      <div className={style.header}>
        <div className={clsx(style.header_content, "content_wrapper")}>
          <Link href="/" className={style.logo}>
            @code by Patryk
          </Link>

          <nav className={style.nav}>
            <a href="https://github.com/gerwld" target="_blank">Github</a>
            <Link href="/contact">Contact</Link>
            <a href="https://github.com/gerwld" target="_blank">LinkedIn</a>
          </nav>
        </div>
      </div>
    </>
  )
}

export default index