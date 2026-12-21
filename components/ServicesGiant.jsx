'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';

const EASE = [0.65, 0, 0.15, 1];
const WORDS = ['WEB APPS', 'CRM & PMS', 'SHOPIFY', 'MOBILE APPS', 'GROWTH'];

/* Ditto of Reflekt's "OUR SERVICES / MARKETING DESIGN MOTION DEVELOPMENT APPS":
   a centred stack of giant uppercase words, one mono eyebrow above and the
   one-team line below. */
export default function ServicesGiant() {
  return (
    <section className="sgiant">
      <p className="sgiant-k">OUR SERVICES</p>
      <div className="sgiant-stack">
        {WORDS.map((w, i) => (
          <motion.span key={w}
            initial={{ opacity: 0, y: 70 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.8, delay: i * 0.07, ease: EASE }}>
            {w}
          </motion.span>
        ))}
      </div>
      <div className="sgiant-foot">
        <span>ONE TEAM, START TO LAUNCH</span>
        <Link className="rail-cta" href="/services">VIEW SERVICES <i>→</i></Link>
      </div>
    </section>
  );
}
