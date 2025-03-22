import React, { FC } from 'react'
import style from './style.module.scss';

type ContactItemProps = {
    label: string
    value: string
    url: string
}

const ContactItem: FC<ContactItemProps> = ({
    label,
    value,
    url
}) => {
    return (
        <div className={style.block}>
            <span>{label}</span>
            <span className={style.slash}>
                <svg width="20" height="23" viewBox="0 0 20 23" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="0.8125" y="20.8208" width="26" height="3" transform="rotate(-52 0.8125 20.8208)" fill="#A3A3A4" />
                </svg>
            </span>
            <a href={url} target='_blank'>{value}</a>
        </div>
    )
}

export default ContactItem