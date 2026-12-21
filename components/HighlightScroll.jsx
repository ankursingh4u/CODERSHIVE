'use client';
import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';

function Word({ children, progress, range }) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return (
    <span className="hl-w">
      <span className="hl-ghost" aria-hidden="true">{children}</span>
      <motion.span className="hl-live" style={{ opacity }}>{children}</motion.span>
    </span>
  );
}

/** Reflekt-style progressive paragraph: words start ghost-gray and turn to ink
 *  as the reader scrolls through the block. */
export default function HighlightScroll({ text, className = '' }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.9', 'start 0.35'] });
  const words = String(text).split(' ');

  if (reduce) return <p ref={ref} className={`hl ${className}`}>{text}</p>;

  return (
    <p ref={ref} className={`hl ${className}`}>
      {words.map((w, i) => (
        <Word key={`${w}-${i}`} progress={scrollYProgress}
          range={[i / words.length, Math.min(1, (i + 1.5) / words.length)]}>
          {w}
        </Word>
      ))}
    </p>
  );
}
