'use client';
import { useEffect } from 'react';

/* Every .btn leans gently toward the cursor while hovered. One document-level
   listener; the pull lives in CSS vars so the button's own hover transition
   keeps doing the easing. */
export default function MagneticButtons() {
  useEffect(() => {
    if (!matchMedia('(pointer: fine)').matches) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    function onMove(e) {
      const btn = e.target.closest?.('.btn');
      if (!btn) return;
      const r = btn.getBoundingClientRect();
      btn.style.setProperty('--magx', ((e.clientX - r.left - r.width / 2) * 0.16).toFixed(1) + 'px');
      btn.style.setProperty('--magy', ((e.clientY - r.top - r.height / 2) * 0.28).toFixed(1) + 'px');
    }
    function onOut(e) {
      const btn = e.target.closest?.('.btn');
      if (btn && !btn.contains(e.relatedTarget)) {
        btn.style.setProperty('--magx', '0px');
        btn.style.setProperty('--magy', '0px');
      }
    }

    document.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerout', onOut, { passive: true });
    return () => {
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerout', onOut);
    };
  }, []);
  return null;
}
