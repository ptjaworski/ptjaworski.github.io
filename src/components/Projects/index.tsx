import { useState } from 'react';
import style from './style.module.scss';
import SectionTitle from '@/components/SectionTitle'
import Item from './Item';
import clsx from 'clsx';
import { Project, Projects } from '@/preloaded';


const index = () => {
  const [projects, setProjects] = useState<Project[]>(Projects); 
  
  return (
    <div className={clsx(style.section, "content_wrapper")}>
      <SectionTitle
        title="Latest Projects"
        desc="The recent projects I have worked on"
      />

      {projects.map(props => <Item {...props} key={props.id}/>)}
    </div>
  )
}

export default index