'use client';
import { Fragment, useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';

const EASE = [0.65, 0, 0.15, 1];

/** Word-by-word mask reveal: each word rides up from behind a clipped box.
 *
 *  The trigger watches the *container*, never the words themselves: a word
 *  starts translated fully below its own overflow:hidden wrapper, so an
 *  IntersectionObserver on it would clip to zero and never fire.
 */
export default function MaskText({ text, as: Tag = 'span', className = '', delay = 0, step = 0.035 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.15 });
  const reduce = useReducedMotion();
  const words = String(text).split(' ');

  return (
    <Tag className={className} ref={ref}>
      {words.map((w, i) => (
        // The space lives *between* wrappers, not inside one: inside an
        // overflow:hidden inline-block it collapses away, which both glues the
        // words together and removes the line-break opportunity.
        <Fragment key={`${w}-${i}`}>
          <span className="mw">
            <motion.span
              initial={reduce ? false : { y: '115%' }}
              animate={inView || reduce ? { y: '0%' } : { y: '115%' }}
              transition={{ duration: 0.75, delay: delay + i * step, ease: EASE }}
            >
              {w}
            </motion.span>
          </span>
          {i < words.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </Tag>
  );
}
