'use client';
import { useEffect, useRef } from 'react';

/* Trailing cursor on fine pointers: a dot rides the cursor exactly, a ring
   eases after it and swells over anything interactive. The native cursor
   stays — this is a layer on top, in exclusion blend so it reads on both the
   silver ground and the graphite/maroon set pieces. */
export default function CursorGlow() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    if (!matchMedia('(pointer: fine)').matches) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let x = 0, y = 0, rx = 0, ry = 0, s = 1, raf = 0, seen = false, hot = false;

    function onMove(e) {
      x = e.clientX; y = e.clientY;
      if (!seen) { seen = true; rx = x; ry = y; dot.style.opacity = '1'; ring.style.opacity = '1'; }
      hot = !!e.target.closest?.('a,button,input,select,textarea,.tilt,[role="button"]');
    }
    function onLeave() {
      seen = false;
      dot.style.opacity = '0'; ring.style.opacity = '0';
    }
    function frame() {
      rx += (x - rx) * 0.16;
      ry += (y - ry) * 0.16;
      s += ((hot ? 1.8 : 1) - s) * 0.18;
      dot.style.transform = `translate(${x}px,${y}px)`;
      ring.style.transform = `translate(${rx}px,${ry}px) scale(${s.toFixed(3)})`;
      raf = requestAnimationFrame(frame);
    }

    addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    raf = requestAnimationFrame(frame);
    return () => {
      removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <i ref={dotRef} className="cur-dot" aria-hidden="true" />
      <i ref={ringRef} className="cur-ring" aria-hidden="true" />
    </>
  );
}
