import React from 'react'
import style from './style.module.scss';
import clsx from 'clsx';

const index = () => {
  return (
    <div className={"content_wrapper"}>
    <footer className={clsx(style.footer)}>
      <span className={style.cred}><span className={style.copy}>©</span> MMXXV Patryk Jaworski</span>
      <nav className={style.nav}>
            <a href="https://github.com/gerwld" target="_blank">Github</a>
            <a href="https://www.linkedin.com/in/p-jaworski/" target="_blank">LinkedIn</a>
          </nav>
    </footer>
    </div>
  )
}

export default index