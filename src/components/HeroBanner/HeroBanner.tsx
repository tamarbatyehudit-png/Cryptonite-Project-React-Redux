import { useEffect, useRef } from 'react';
import './HeroBanner.css';

export default function HeroBanner() {
    const bgRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        function handleScroll() {
            if (bgRef.current) {
                const offset = window.scrollY;
                // Move background slower than page scroll for depth
                // Increased to 0.7 for an undeniable effect
                bgRef.current.style.transform = `translate3d(0, ${offset * 0.7}px, 0)`;
            }
        }
        window.addEventListener('scroll', handleScroll, { passive: true });
        // Trigger once on mount
        handleScroll();
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div className="hero-banner">
            <div className="hero-parallax-bg" ref={bgRef} />
            <div className="hero-content">
                <p className="hero-eyebrow">MARKET INTELLIGENCE</p>
                <h1 className="hero-title">CRYPTONITE</h1>
                <p className="hero-subtitle">Real-time cryptocurrency analytics &amp; AI-driven insights</p>
                <div className="hero-divider" />
            </div>
        </div>
    );
}
