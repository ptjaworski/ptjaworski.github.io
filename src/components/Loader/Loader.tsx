import React, { useEffect, useState } from 'react';
import clsx from 'clsx';
import style from './style.module.scss';
import { useAnimation } from '@/context/AnimationContext';


const greetings = ["Cześć,", "Привiт,", "Bonjour,", ""];

const Loader = () => {
    const { hasAnimated, setHasAnimated } = useAnimation(); // global animation state
    const [currentGreeting, setCurrentGreeting] = useState(greetings[0]);
    const [isHidden, setIsHidden] = useState(hasAnimated);
    const [isLoaded, setIsLoaded] = useState(hasAnimated);

    useEffect(() => {
        // Prevent scrolling
        if(!isLoaded) {
            document.body.style.overflow = 'hidden';
            window.scrollTo(0, 0);
        }
        
        const handleLoad = () => {
            setIsLoaded(true);
            setTimeout(() => {document.body.style.overflow = '';}, 3000) // restore scroll with delay
        };

        if (document.readyState === "complete") {
            handleLoad();
        } else {
            window.addEventListener("load", handleLoad);
            return () => window.removeEventListener("load", handleLoad);
        }
    }, []);

    useEffect(() => {
        if (!isLoaded) return; // Wait until page is loaded

        let index = 0;
        const interval = setInterval(() => {
            index++;
            if (index < greetings.length) {
                setCurrentGreeting(greetings[index]);
            } else {
                clearInterval(interval);
                setIsHidden(true);
            }
        }, 400);

        return () => clearInterval(interval);
    }, [isLoaded]);

    return (
        <div className={clsx(style.content, isHidden && style.isHidden, !hasAnimated && style.isAnimate)}>
            <span className={style.first_word}>{currentGreeting}</span>
        </div>
    );
};

export default Loader;