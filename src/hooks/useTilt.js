import { useRef, useEffect } from 'react';

/**
 * useTilt — buttery 3D tilt that follows the cursor.
 * Returns a ref to attach to the card element.
 *
 * @param {Object}  opts
 * @param {number}  opts.max     Max rotation in degrees (default 8)
 * @param {number}  opts.scale   Hover scale (default 1.02)
 * @param {number}  opts.speed   Lerp speed 0..1 (default 0.12)
 * @param {boolean} opts.glare   Adds a moving sheen highlight (default true)
 */
export default function useTilt({
  max = 8,
  scale = 1.02,
  speed = 0.12,
  glare = true
} = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(hover: none)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let rx = 0, ry = 0, tx = 0, ty = 0;
    let cx = 0, cy = 0, csc = 1, tsc = 1;
    let rafId;
    let hovering = false;

    // Create or find glare element
    let glareEl = null;
    if (glare) {
      glareEl = el.querySelector('.tilt-glare');
      if (!glareEl) {
        glareEl = document.createElement('span');
        glareEl.className = 'tilt-glare';
        glareEl.setAttribute('aria-hidden', 'true');
        el.appendChild(glareEl);
      }
    }

    const onMove = (e) => {
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;   // 0..1
      const py = (e.clientY - rect.top) / rect.height;   // 0..1
      tx = (py - 0.5) * -2 * max; // rotateX
      ty = (px - 0.5) *  2 * max; // rotateY
      tsc = scale;

      if (glareEl) {
        glareEl.style.background = `radial-gradient(circle at ${px * 100}% ${py * 100}%, rgba(255,255,255,0.18), transparent 55%)`;
        glareEl.style.opacity = '1';
      }
    };

    const onEnter = () => { hovering = true; };
    const onLeave = () => {
      hovering = false;
      tx = 0; ty = 0; tsc = 1;
      if (glareEl) glareEl.style.opacity = '0';
    };

    const tick = () => {
      cx += (tx - cx) * speed;
      cy += (ty - cy) * speed;
      csc += (tsc - csc) * speed;
      el.style.transform =
        `perspective(900px) rotateX(${cx.toFixed(2)}deg) rotateY(${cy.toFixed(2)}deg) scale(${csc.toFixed(3)})`;
      rafId = requestAnimationFrame(tick);
    };

    el.style.transformStyle = 'preserve-3d';
    el.style.willChange = 'transform';
    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseenter', onEnter);
    el.addEventListener('mouseleave', onLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseenter', onEnter);
      el.removeEventListener('mouseleave', onLeave);
      cancelAnimationFrame(rafId);
    };
  }, [max, scale, speed, glare]);

  return ref;
}
