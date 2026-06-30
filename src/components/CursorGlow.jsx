import { useEffect, useRef } from 'react';
import './CursorGlow.css';

export default function CursorGlow() {
  const ref = useRef(null);
  const dotRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(hover: none)').matches) return;

    const el = ref.current;
    const dot = dotRef.current;
    if (!el) return;

    let rafId;
    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let currentX = targetX;
    let currentY = targetY;
    let dotX = targetX;
    let dotY = targetY;

    const onMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };

    const onOverInteractive = (e) => {
      const t = e.target.closest('a, button, .cta, .skill-card, .about-card, .project-card, .tech-chip, .nav-pill, .social-link');
      el.classList.toggle('cursor-glow--active', !!t);
      if (dot) dot.classList.toggle('cursor-dot--active', !!t);
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.12;
      currentY += (targetY - currentY) * 0.12;
      el.style.transform = `translate(${currentX}px, ${currentY}px) translate(-50%, -50%)`;

      if (dot) {
        dotX += (targetX - dotX) * 0.35;
        dotY += (targetY - dotY) * 0.35;
        dot.style.transform = `translate(${dotX}px, ${dotY}px) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseover', onOverInteractive);
    tick();

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseover', onOverInteractive);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <div ref={ref} className="cursor-glow" aria-hidden="true" />
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
    </>
  );
}
