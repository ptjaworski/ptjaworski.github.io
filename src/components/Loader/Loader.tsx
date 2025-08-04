import React, { FC, useEffect, useState } from 'react';
import clsx from 'clsx';
import style from './style.module.scss';
import { useAnimation } from '@/context/AnimationContext';

const greetings = ["Cześć,", "Hola,", "Bonjour,", "Bonjour,"];

const Loader: FC<{ isShort?: boolean }> = ({ isShort }) => {
    const { hasAnimated, setHasAnimated } = useAnimation(); // global animation state
    const [currentGreeting, setCurrentGreeting] = useState(greetings[0]);
    const [isHidden, setIsHidden] = useState(hasAnimated);
    const [isLoaded, setIsLoaded] = useState(hasAnimated);
    // const [showLoader, setShowLoader] = useState(false);

    useEffect(() => {
        if (isShort) {
            setIsHidden(true);
            return; // if isShort is specified - do not animate
        }

        let index = 0;
        const interval = setInterval(() => {
            index++;
            if (index < greetings.length) {
                setCurrentGreeting(greetings[index]);
            } else {
                clearInterval(interval);
                setTimeout(() => setIsHidden(true), 400); // Small delay before hiding
            }
        }, 400);

        return () => clearInterval(interval);
    }, [isShort]);

    useEffect(() => {
        if (!isLoaded) {
            document.body.style.overflow = 'hidden';
            document.documentElement.style.overflow = 'hidden';
            window.scrollTo(0, 0);
        }

        const handleLoad = () => {
            setIsLoaded(true);
            setTimeout(() => {
                document.documentElement.style.overflow = '';
                document.body.style.overflow = '';
            }, 3000); // restore scroll with delay
        };

        if (document.readyState === "complete") {
            handleLoad();
        } else {
            window.addEventListener("load", handleLoad);
            return () => window.removeEventListener("load", handleLoad);
        }
    }, []);

    // useEffect(() => {
    //     // delays showing the loader (e.g., 500ms) to prevent flickering for fast loads
    //     const timeout = setTimeout(() => {
    //         if (!isLoaded) {
    //             setShowLoader(true);
    //         }
    //     }, 200);

    //     return () => clearTimeout(timeout); // cleanup on unmount or load completion
    // }, [isLoaded]);

    return (
        <div className={clsx(
            style.content,
            isHidden && style.isHidden,
            !hasAnimated && style.isAnimate,
            isShort && style.isShort
        )}>
            {!isShort ?
                <span className={clsx(style.first_word, "first_word__loader")}>
                    {currentGreeting}
                </span>
                : ""}
            <div className={style.loader_appeardelay}>
                <div className={style.loader}></div>
            </div>
        </div>
    );
};

export default Loader;
