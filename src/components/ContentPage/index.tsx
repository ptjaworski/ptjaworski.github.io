import React, { ReactNode } from 'react'
import style from './style.module.scss';
import clsx from 'clsx';

type ContentPageProps = {
    title: string,
    description?: string | ReactNode,
    children?: string | React.ReactNode,
    wrapperClass?: string
}

const index: React.FC<ContentPageProps> = ({
    title, description, children, wrapperClass
}) => {
    return (

        <div className={clsx(wrapperClass)}>
            <main className={clsx(style.main, "content_wrapper")}>
                <h1 className={style.title}>{title}</h1>
                {description
                    ? <p className={style.desc}>{description}</p>
                    : " "}
                <div className={style.content}>
                    {children
                        ? children : ""}
                </div>
            </main>
        </div>
    )
}

export default index