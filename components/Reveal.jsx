'use client';
import { motion } from 'framer-motion';

/** Standard scroll-in reveal used across every section.
 *  Rides the house easing — a hard-braking cubic-bezier(.65,0,.15,1). */
export default function Reveal({ as = 'div', className = '', delay = 0, y = 60, children, ...rest }) {
  const MotionTag = motion[as] || motion.div;
  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.9, delay, ease: [0.65, 0, 0.15, 1] }}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}
