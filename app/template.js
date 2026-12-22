'use client';
import { motion } from 'framer-motion';

/* Route transition: each page fades in on navigation. Opacity only — a
   transform here would become the containing block for GSAP's pinned
   sections and break them. */
export default function Template({ children }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}>
      {children}
    </motion.div>
  );
}
