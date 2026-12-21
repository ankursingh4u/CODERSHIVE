'use client';
import { motion } from 'framer-motion';

/* Route transition: each page fades in with the house easing. Opacity-only,
   so pinned/sticky sections keep their scroll math intact. */
export default function Template({ children }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
      transition={{ duration: 0.65, ease: [0.65, 0, 0.15, 1] }}>
      {children}
    </motion.div>
  );
}
