"use client";

import { useRef, ReactNode, useState } from "react";
import { gsap } from "gsap";
import { TransitionRouter } from "next-transition-router";

interface Props {
    children: ReactNode;
}

export function TransitionProvider({ children }: Props) {
    const overlay = useRef<HTMLDivElement | null>(null);
    const [isTransitioning, setIsTransitioning] = useState(false);

    const enterAnim = (next: () => void) => {
        gsap.timeline()
        .to(overlay.current, { opacity: 0, duration: 0.3, ease: "power3.inOut", onComplete: () => {
            setIsTransitioning(false); // hides overlay after animation (to reduce GPU usage)
            next();
        } });
    }

    return (
        <TransitionRouter
            auto
            leave={(next, from, to) => {
                if (from === to) {                    
                    enterAnim(next);
                    next(); // bugfix, to prevent anim stuck
                    return;
                }
                setIsTransitioning(true); // makes overlay visible
                gsap.timeline({
                    onComplete: next,
                }).to(overlay.current, { opacity: 1, duration: 0.3, ease: "power3.out" });
            }}
            enter={(next) => {
                enterAnim(next);
            }}
        >
            {children}
            <div
                ref={overlay}
                className="overlay-l4"
                style={{
                    position: isTransitioning ? "fixed" : "static",
                    inset: 0,
                    zIndex: 150,
                    backgroundColor: "var(--transition-layer-01)",
                    opacity: 0,
                    pointerEvents: "none",
                    visibility: isTransitioning ? "visible" : "hidden",
                }}
            />
        </TransitionRouter>
    );
}
