'use client';
import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { SITE } from '@/data/site';

/* Vendredi-style team opener: a spiral of floating photo bubbles that
   scatters outward as you scroll, revealing a centered headline, then the
   founders line, then the portrait cards growing up from below — all one
   pinned scroll sequence. */

/* real hive photos + the three founders, floating like Vendredi's faces */
const IMGS = [
  '/assets/gall/hive-team.jpg',
  ...Array.from({ length: 19 }, (_, i) => `/assets/gall/hive-${String(i + 1).padStart(2, '0')}.jpg`),
  '/assets/team/aakash.png', '/assets/team/harsh.png', '/assets/team/kiran.png'
];

const GOLDEN = 137.508 * (Math.PI / 180);
const BUBBLES = Array.from({ length: 26 }, (_, i) => ({
  a: i * GOLDEN,
  ring: 88 + (i % 5) * 44,
  far: 880 + ((i * 13) % 7) * 170,
  size: 64 + ((i * 7) % 5) * 20,
  img: IMGS[i % IMGS.length],
  chip: i % 7 === 3,
  mark: ['C', 'H', '●'][i % 3]
}));

function Bubble({ b, progress, onOpen }) {
  const x = useTransform(progress, [0, 0.48], [Math.cos(b.a) * b.ring * 1.15, Math.cos(b.a) * b.far]);
  const y = useTransform(progress, [0, 0.48], [Math.sin(b.a) * b.ring * 0.8, Math.sin(b.a) * b.far * 0.75]);
  const opacity = useTransform(progress, [0, 0.05, 0.46, 0.55], [0, 1, 1, 0]);
  const scale = useTransform(progress, [0, 0.48], [0.85, 1.5]);
  /* faded-out bubbles must not swallow clicks meant for the headline */
  const pe = useTransform(progress, (p) => (p < 0.5 ? 'auto' : 'none'));
  if (b.chip) {
    return (
      <motion.div className="th-bubble chip"
        style={{ x, y, opacity, scale, width: b.size, height: b.size, marginLeft: -b.size / 2, marginTop: -b.size / 2 }}>
        <span>{b.mark}</span>
      </motion.div>
    );
  }
  return (
    <motion.button type="button" className="th-bubble" aria-label="View team photo"
      onClick={() => onOpen(b.img)}
      style={{ x, y, opacity, scale, pointerEvents: pe, width: b.size, height: b.size, marginLeft: -b.size / 2, marginTop: -b.size / 2 }}>
      <img src={b.img} alt="" loading="lazy" />
    </motion.button>
  );
}

export default function TeamHero() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  /* animated layer mounts client-side only: framer's SSR transform strings
     round differently and trip React's hydration diff */
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });

  /* clicking a bubble opens the full photo */
  const [lb, setLb] = useState(null);
  useEffect(() => {
    if (!lb) return;
    const onKey = (e) => { if (e.key === 'Escape') setLb(null); };
    addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [lb]);

  /* headline 1: appears as the bubbles fly out, leaves before headline 2 */
  const h1o = useTransform(scrollYProgress, [0.3, 0.42, 0.52, 0.6], [0, 1, 1, 0]);
  const h1y = useTransform(scrollYProgress, [0.3, 0.42], [40, 0]);
  /* headline 2: the founders line */
  const h2o = useTransform(scrollYProgress, [0.58, 0.68, 0.8, 0.88], [0, 1, 1, 0]);
  const h2y = useTransform(scrollYProgress, [0.58, 0.68], [40, 0]);
  /* founder portraits grow in from below and settle */
  const cy = useTransform(scrollYProgress, [0.74, 0.96], ['80vh', '0vh']);
  const cs = useTransform(scrollYProgress, [0.74, 0.96], [0.3, 1]);

  const founders = SITE.team;
  const initials = (n) => n.split(/\s+/).map((w) => w[0]).slice(0, 2).join('');

  if (reduce) {
    return (
      <section className="band">
        <div className="wrap">
          <h1 style={{ textAlign: 'center', margin: '0 auto' }}>The people behind the code.</h1>
          <div className="th-cards" style={{ marginTop: 40 }}>
            {founders.map((m) => (
              <div className="th-card" key={m.n}>
                {m.img ? <img src={m.img} alt={m.n} /> : <b>{initials(m.n)}</b>}
                <div className="th-cap"><strong>{m.n}</strong><span>{m.r}</span></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="teamhero" ref={ref} aria-label="The CodersHive team">
      {mounted && <div className="th-sticky">
        <div className="th-stage">
          {BUBBLES.map((b, i) => <Bubble b={b} progress={scrollYProgress} onOpen={(src) => setLb(src)} key={i} />)}
        </div>

        <motion.div className="th-head" style={{ opacity: h1o, y: h1y }}>
          <span className="tag">Team</span>
          <h1>The people <u>behind the code.</u></h1>
        </motion.div>

        <motion.div className="th-head" style={{ opacity: h2o, y: h2y }}>
          <h1>Three <u>founders.</u></h1>
          <p>From one room in Rajasthan — your vision, teamwork and that let&apos;s-ship-it spirit.</p>
        </motion.div>

        <motion.div className="th-cards" style={{ y: cy, scale: cs }}>
          {founders.map((m) => (
            <div className="th-card" key={m.n}>
              {m.img ? <img src={m.img} alt={m.n} /> : <b>{initials(m.n)}</b>}
              <div className="th-cap"><strong>{m.n}</strong><span>{m.r}</span></div>
            </div>
          ))}
        </motion.div>
      </div>}

      {lb && (
        <div className="lb" role="dialog" aria-modal="true" aria-label="Photo viewer" onClick={() => setLb(null)}>
          <img src={lb} alt="Team photo, full size" onClick={(e) => e.stopPropagation()} />
          <p className="lb-cap">MOMENTS FROM THE HIVE</p>
          <button type="button" className="lb-x" aria-label="Close photo" onClick={() => setLb(null)}>×</button>
        </div>
      )}
    </section>
  );
}
