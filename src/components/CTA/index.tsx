import React from 'react'
import style from './style.module.scss';
import clsx from 'clsx';

const index = () => {
  return (
    <section className={clsx(style.section, "content_wrapper")}>
      <p>Got a project in mind <span className={style.anim_rose}>✺</span>? I'd love to help bring it to life. Let's connect and discuss the details – I'll work closely with you to understand your goals and deliver a solution that meets your needs. You can contact me through <a href="">LinkedIn</a> or <a href="">email</a></p>
    </section>
  )
}

export default index