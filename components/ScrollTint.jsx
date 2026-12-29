'use client';
import { useEffect } from 'react';

/** Home only: writes scroll depth (0–1) to --scrollmix on <html>, which the
 *  aurora washes read to shift hue as you move down the page. Skipped
 *  entirely under reduced motion. */
export default function ScrollTint() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const root = document.documentElement;
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const max = document.body.scrollHeight - innerHeight;
        root.style.setProperty('--scrollmix', max > 0 ? String(Math.min(1, scrollY / max)) : '0');
      });
    };
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    return () => {
      removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
      root.style.removeProperty('--scrollmix');
    };
  }, []);
  return null;
}
