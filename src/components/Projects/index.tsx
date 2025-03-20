import style from './style.module.scss';
import SectionTitle from '@/components/SectionTitle'
import Item from './Item';
import clsx from 'clsx';


const index = () => {
  return (
    <div className={clsx(style.section, "content_wrapper")}>
      <SectionTitle
        title="Latest Projects"
        desc="The recent projects I have worked on"
      />

      <Item/>
    </div>
  )
}

export default index