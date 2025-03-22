"use client";

import { useRef, ReactNode } from "react";
import { gsap } from "gsap";
import { TransitionRouter } from "next-transition-router";

interface Props {
    children: ReactNode;
}

export function TransitionProvider({ children }: Props) {
    const overlay = useRef<HTMLDivElement | null>(null);

    return (
        <TransitionRouter
            auto
            leave={(next) => {
                gsap.timeline({ onComplete: next })
                    .to(overlay.current, { opacity: 1, duration: 0.6, ease: "power3.out" });
            }}
            enter={(next) => {
                gsap.timeline()
                    .to(overlay.current, { opacity: 0, duration: 0.6, ease: "power3.inOut", onComplete: next });
            }}
        >
            {children}
            <div ref={overlay} style={{ position: "fixed", inset: 0, zIndex: 99, backgroundColor: "var(--transition-layer-01)", opacity: 0, pointerEvents: "none" }} />
        </TransitionRouter>
    );
}
