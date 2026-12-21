'use client';
import Link from 'next/link';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import HeroCanvas from './HeroCanvas';
import ErrorBoundary from './ErrorBoundary';
import Counter from './Counter';
import { SITE } from '@/data/site';

function FloatingMock() {
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [10, -10]), { stiffness: 120, damping: 14 });
  const ry = useSpring(useTransform(mx, [0, 1], [-12, 12]), { stiffness: 120, damping: 14 });

  function onMove(e) {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  }
  function onLeave() { mx.set(0.5); my.set(0.5); }

  return (
    <motion.div
      className="browser-mock"
      style={{ rotateX: rx, rotateY: ry }}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      animate={{ y: [0, -14, 0] }}
      transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
    >
      <div className="mock-top">
        <span className="mock-dot r" /><span className="mock-dot" /><span className="mock-dot" />
        <span className="mock-url" />
      </div>
      <div className="mock-body">
        <div className="mock-code">
          {[70, 45, 85, 30, 60, 92, 38, 55].map((w, i) => (
            <i key={i} style={{ '--w': w + '%' }} className={i === 3 || i === 7 ? 'accent' : ''} />
          ))}
        </div>
        <div className="mock-chart">
          {[35, 55, 40, 70, 50, 85, 65].map((h, i) => <i key={i} style={{ '--h': h + '%' }} />)}
        </div>
      </div>
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section className="hero">
      <ErrorBoundary><HeroCanvas /></ErrorBoundary>
      <motion.div className="hero-ghost" aria-hidden="true"
        initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.6, ease: [0.65, 0, 0.15, 1] }}>
        CodersHive.
      </motion.div>
      <div className="wrap hero-grid">
        <div className="hero-in">
          <motion.p className="tag" initial={{ y: 24 }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.1 }}>
            Software studio · Jaipur, India · Clients worldwide
          </motion.p>
          <motion.h1 initial={{ y: 24 }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.22 }}>
            We build the software your business runs on.
          </motion.h1>
          <motion.p className="lede" initial={{ y: 24 }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.34 }}>
            Web apps, CRM tools, PMS for hotels and hospitals, Shopify apps, iOS and Android apps. Then we grow them with SEO, marketing and affiliate programs, and take Indian businesses global.
          </motion.p>
          <motion.div className="cta" initial={{ y: 24 }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.46 }}>
            <Link className="btn" href="/contact">Start a project</Link>
            <Link className="btn ghost" href="/products">See our products</Link>
          </motion.div>
        </div>
        <motion.div className="hero-visual" aria-hidden="true" initial={{ scale: 0.9 }} animate={{ scale: 1 }} transition={{ duration: 1, delay: 0.3 }}>
          <FloatingMock />
        </motion.div>
      </div>
      <div className="wrap stats">
        {SITE.stats.map((s, i) => (
          <motion.div key={i} className="stat" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08, duration: 0.6 }}>
            <Counter n={s.n} pre={s.pre} suf={s.suf} />
            <span>{s.label}</span>
          </motion.div>
        ))}
      </div>
      <a className="scrollcue" href="#chapters" aria-label="Scroll to what we do"><span /></a>
    </section>
  );
}
