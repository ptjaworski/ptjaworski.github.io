import React from 'react'
import style from './style.module.scss';
import clsx from 'clsx';
import Character from './Character';

const index = () => {
  const paragraphNormal = <>Got a project in mind <span className={style.anim_rose}>✺</span>? I'd love to help bring it to life. Let's connect and discuss the details – I'll work closely with you to understand your goals and deliver a solution that meets your needs. You can contact me through <a href="https://www.linkedin.com/in/p-jaworski/">LinkedIn</a> or <a href="mailto://pjaworski.dev@gmail.com">email.</a></>;
  const paragraph = "Got a project in mind ✺? I'd love to help bring it to life. Let's connect and discuss the details – I'll work closely with you to understand your goals and deliver a solution that meets your needs. You can contact me through";
  return (
    <section className={clsx(style.section, "content_wrapper")}>
      <div className={style.content}>
      <Character value={paragraphNormal}/>
      {/* <p className={clsx(style.paragraph, style.paragraphSelect)}>{paragraph}</p> */}
      </div>
    </section>
  )
}

export default index