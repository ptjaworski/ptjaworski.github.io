import React, { FC } from 'react'
import style from './style.module.scss';

interface SectionTitleProps {
  title: string,
  desc?: string
}

const index: FC<SectionTitleProps> = ({ title, desc }) => {
  return (
    <div className={style.section}>
      <h2 className={style.title}>{title}</h2>
      <p className={style.desc}>{desc}</p>
    </div>
  )
}

export default index