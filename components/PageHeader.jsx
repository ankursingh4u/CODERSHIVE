'use client';
import { motion } from 'framer-motion';

const EASE = [0.65, 0, 0.15, 1];

/** Top-of-page title block, Reflekt-style: a giant outlined ghost word behind,
 *  a mono eyebrow, and the title lines mask-revealing upward. */
export default function PageHeader({ eyebrow, title, lede, ghost, children }) {
  const ghostWord = ghost || eyebrow || String(title).split(' ')[0];
  return (
    <header className="page-head-wrap">
      <motion.span className="page-ghost" aria-hidden="true"
        initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: EASE }}>
        {ghostWord}
      </motion.span>
      <div className="wrap">
        <div className="page-head">
          {eyebrow && (
            <motion.span className="tag" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE }}>
              {eyebrow}
            </motion.span>
          )}
          <h1>
            <span className="ph-line">
              <motion.span initial={{ y: '112%' }} animate={{ y: '0%' }}
                transition={{ duration: 0.9, delay: 0.12, ease: EASE }}>
                {title}
              </motion.span>
            </span>
          </h1>
          {lede && (
            <motion.p className="lede" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: EASE }}>
              {lede}
            </motion.p>
          )}
          {children}
        </div>
      </div>
      <motion.i className="page-head-rule" aria-hidden="true"
        initial={{ scaleX: 0 }} animate={{ scaleX: 1 }}
        transition={{ duration: 1.1, delay: 0.35, ease: EASE }} />
    </header>
  );
}
