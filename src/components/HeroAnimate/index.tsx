import React from 'react'
import style from './style.module.scss';
import clsx from 'clsx';

const index = () => {
  return (
    <div>
      <Line />
      <Line isSecond />
    </div>
  )
}

type LineProps = {
  isSecond?: boolean
}

const Line: React.FC<LineProps> = (isSecond) => {
  const stack = [
    'React', 'Typescript', 'Next.js', 'React Native', 'Sass', 'Figma', 'PHP', 'GSAP'
  ]
  return (
    <div className={clsx(style.line, isSecond && style.line__second)}>
      {stack.map(technology => <span className={style.st} key={technology}>{technology}</span>)}
    </div>
  )
}

export default index