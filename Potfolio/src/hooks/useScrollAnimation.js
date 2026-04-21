import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Registers smooth fade-up reveal animations for every element
 * matching the given selector when they enter the viewport.
 *
 * @param {string} selector - CSS selector for elements to animate.
 * @param {object} options  - Optional overrides for gsap fromTo targets.
 */
const useScrollAnimation = (selector = '.scroll-reveal', options = {}) => {
    useEffect(() => {
        const elements = gsap.utils.toArray(selector);

        elements.forEach((el) => {
            gsap.fromTo(
                el,
                {
                    opacity: 0,
                    y: options.y ?? 40,
                    scale: options.scale ?? 0.98,
                },
                {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    duration: options.duration ?? 0.9,
                    ease: options.ease ?? 'power3.out',
                    scrollTrigger: {
                        trigger: el,
                        start: 'top 88%',
                        end: 'bottom 20%',
                        toggleActions: 'play none none none',
                    },
                }
            );
        });

        return () => {
            ScrollTrigger.getAll().forEach((t) => t.kill());
        };
    }, [selector]);
};

export default useScrollAnimation;
