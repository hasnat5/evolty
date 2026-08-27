/**
 * Evolty / Mira Grid: Lenis supplies low-friction scrolling while GSAP stages
 * deliberate hero and section entrances. All nonessential motion is disabled
 * for visitors who prefer reduced motion.
 */
'use client'

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { useEffect, type ReactNode } from "react";

export function MotionProvider({ children }: { children: ReactNode }) {
    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        gsap.registerPlugin(ScrollTrigger);
        const lenis = new Lenis({ duration: 1.08, smoothWheel: true, syncTouch: false, touchMultiplier: 1.1 });
        const updateLenis = (time: number) => lenis.raf(time * 1000);
        lenis.on("scroll", ScrollTrigger.update);
        gsap.ticker.add(updateLenis);
        gsap.ticker.lagSmoothing(0);

        const context = gsap.context(() => {
            const heroItems = document.querySelectorAll<HTMLElement>("[data-hero-reveal]");
            gsap.fromTo(heroItems, { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.11, ease: "power3.out", delay: 0.12 });
            document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((element) => {
                gsap.fromTo(element, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.72, ease: "power3.out", scrollTrigger: { trigger: element, start: "top 84%", once: true } });
            });
        });

        return () => {
            context.revert();
            gsap.ticker.remove(updateLenis);
            lenis.destroy();
        };
    }, []);

    return <>{children}</>;
}
