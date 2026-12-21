'use client';
import { useRef } from 'react';

/** Pointer-reactive 3D tilt + radial glow, used on every card-like surface. */
export default function TiltCard({ as: Tag = 'div', className = '', children, onHoverChange, ...rest }) {
  const ref = useRef(null);

  function onMove(e) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty('--rx', ((0.5 - y) * 10).toFixed(2) + 'deg');
    el.style.setProperty('--ry', ((x - 0.5) * 12).toFixed(2) + 'deg');
    el.style.setProperty('--mx', (x * 100).toFixed(1) + '%');
    el.style.setProperty('--my', (y * 100).toFixed(1) + '%');
  }
  function onEnter() {
    onHoverChange?.(true);
  }
  function onLeave() {
    const el = ref.current;
    if (el) {
      el.style.setProperty('--rx', '0deg');
      el.style.setProperty('--ry', '0deg');
    }
    onHoverChange?.(false);
  }

  return (
    <Tag ref={ref} className={`tilt ${className}`} onPointerMove={onMove} onPointerEnter={onEnter} onPointerLeave={onLeave} {...rest}>
      {children}
    </Tag>
  );
}
