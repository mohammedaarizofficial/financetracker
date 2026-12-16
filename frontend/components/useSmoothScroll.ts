import { useEffect } from 'react';
import Lenis from 'lenis';

export function useSmoothScroll() {
    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 0.95 });
        let frame = requestAnimationFrame(function loop(time) {
            lenis.raf(time);
            frame = requestAnimationFrame(loop);
        });

        return () => {
            cancelAnimationFrame(frame);
            lenis.destroy();
        };
    }, []);
}
