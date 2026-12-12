"use client";

import { useEffect, useRef } from 'react';

// Page-wide effects: XP scroll bar, drifting pixel field and scroll reveals.
const Effects = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const barRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        const onScroll = () => {
            const max = document.documentElement.scrollHeight - window.innerHeight;
            barRef.current?.style.setProperty('transform', `scaleX(${max > 0 ? window.scrollY / max : 0})`);
        };
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });

        // Content is visible by default; it is only hidden once this script runs.
        let observer: IntersectionObserver | undefined;
        if (!still) {
            observer = new IntersectionObserver((entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    entry.target.classList.add('reveal-in');
                    observer?.unobserve(entry.target);
                });
            }, { rootMargin: '0px 0px -10% 0px' });
            document.querySelectorAll('[data-reveal]').forEach((el) => {
                if (el.getBoundingClientRect().top < window.innerHeight) return;
                el.classList.add('reveal');
                observer?.observe(el);
            });
        }

        const canvas = canvasRef.current;
        const ctx = canvas?.getContext('2d');
        let frame = 0;
        let onResize: (() => void) | undefined;
        if (canvas && ctx && !still) {
            onResize = () => {
                canvas.width = window.innerWidth;
                canvas.height = window.innerHeight;
            };
            onResize();
            window.addEventListener('resize', onResize);

            const count = window.innerWidth < 640 ? 35 : 80;
            const pixels = Array.from({ length: count }, () => ({
                x: Math.random(),
                y: Math.random(),
                size: 2 + Math.floor(Math.random() * 3) * 2,
                speed: 0.0002 + Math.random() * 0.0008,
                yellow: Math.random() > 0.75,
            }));

            const draw = (time: number) => {
                const style = getComputedStyle(document.documentElement);
                const green = style.getPropertyValue('--retro-green');
                const yellow = style.getPropertyValue('--retro-yellow');
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                pixels.forEach((p, i) => {
                    p.y -= p.speed;
                    if (p.y < 0) {
                        p.y = 1;
                        p.x = Math.random();
                    }
                    ctx.globalAlpha = 0.25 + 0.35 * Math.abs(Math.sin(time / 900 + i));
                    ctx.fillStyle = p.yellow ? yellow : green;
                    ctx.fillRect(p.x * canvas.width, p.y * canvas.height, p.size, p.size);
                });
                frame = requestAnimationFrame(draw);
            };
            frame = requestAnimationFrame(draw);
        }

        return () => {
            window.removeEventListener('scroll', onScroll);
            if (onResize) window.removeEventListener('resize', onResize);
            observer?.disconnect();
            cancelAnimationFrame(frame);
        };
    }, []);

    return (
        <>
            <div ref={barRef} aria-hidden className="xp-bar" />
            <div aria-hidden className="retro-grid" />
            <canvas ref={canvasRef} aria-hidden className="pixel-field" />
        </>
    );
};

export default Effects;
