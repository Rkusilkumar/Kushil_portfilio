import { useRef, useEffect } from 'react';

/**
 * useMagnetic — element gently pulls toward the cursor on hover.
 *
 * @param {Object} opts
 * @param {number} opts.strength   How far it moves (default 0.35 = 35% of cursor offset)
 * @param {number} opts.radius     Pixel radius around the element where effect kicks in (default 120)
 * @param {number} opts.speed      Lerp speed 0..1 (default 0.18)
 */
export default function useMagnetic({
  strength = 0.35,
  radius = 120,
  speed = 0.18
} = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(hover: none)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let tx = 0, ty = 0, cx = 0, cy = 0;
    let rafId;

    const onMove = (e) => {
      const rect = el.getBoundingClientRect();
      const elCx = rect.left + rect.width / 2;
      const elCy = rect.top + rect.height / 2;
      const dx = e.clientX - elCx;
      const dy = e.clientY - elCy;
      const dist = Math.hypot(dx, dy);
      const effectiveRadius = Math.max(rect.width, rect.height) / 2 + radius;

      if (dist < effectiveRadius) {
        tx = dx * strength;
        ty = dy * strength;
      } else {
        tx = 0;
        ty = 0;
      }
    };

    const onLeave = () => { tx = 0; ty = 0; };

    const tick = () => {
      cx += (tx - cx) * speed;
      cy += (ty - cy) * speed;
      el.style.transform = `translate(${cx.toFixed(2)}px, ${cy.toFixed(2)}px)`;
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', onLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseleave', onLeave);
      cancelAnimationFrame(rafId);
    };
  }, [strength, radius, speed]);

  return ref;
}
