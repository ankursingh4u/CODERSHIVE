'use client';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const EASE = [0.65, 0, 0.15, 1];

/* Broadcast-style timecode HH:MM:SS:FF at 25fps, like Reflekt's showreel HUD. */
function Timecode() {
  const [tc, setTc] = useState('00:00:00:00');
  const start = useRef(null);
  useEffect(() => {
    start.current = performance.now();
    let raf;
    const pad = (n) => String(n).padStart(2, '0');
    const tick = (now) => {
      const el = (now - start.current) / 1000;
      const h = Math.floor(el / 3600), m = Math.floor((el % 3600) / 60),
        s = Math.floor(el % 60), f = Math.floor((el % 1) * 25);
      setTc(`${pad(h)}:${pad(m)}:${pad(s)}:${pad(f)}`);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  return <span className="oa-tc">{tc}</span>;
}

/* Each slide shows a real photo; the CSS viz stays as a fallback for any
   slide without one. Swap `img` values as better 16:9 shots arrive. */
const SLIDES = [
  {
    t: 'Web apps & SaaS',
    d: 'Fast, secure platforms built with React and Node.js.',
    img: '/assets/photos/web-dev.jpg',
    viz: (
      <div className="oa-viz oa-code">
        {[72, 48, 86, 34, 64, 90, 42, 58, 76, 30].map((w, i) => (
          <i key={i} style={{ '--w': w + '%', '--d': i * 0.12 + 's' }}
            className={i === 2 || i === 6 ? 'hot' : ''} />
        ))}
        <b className="oa-cursor" />
      </div>
    )
  },
  {
    t: 'Shopify apps and stores',
    d: 'Multi-currency checkout and international shipping, built in.',
    img: '/assets/photos/shopify.jpg',
    viz: (
      <div className="oa-viz oa-shop">
        {Array.from({ length: 8 }, (_, i) => (
          <span key={i} style={{ '--d': i * 0.08 + 's' }} className={i === 1 || i === 6 ? 'hot' : ''} />
        ))}
      </div>
    )
  },
  {
    t: 'CRM & PMS systems',
    d: 'Bookings, records, billing and reports in one place.',
    img: '/assets/photos/crm.jpg',
    viz: (
      <div className="oa-viz oa-rows">
        {[88, 64, 76, 52, 80, 60].map((w, i) => (
          <div key={i} style={{ '--d': i * 0.1 + 's' }}>
            <span className={i % 3 === 1 ? 'hot' : ''} /><i style={{ '--w': w + '%' }} />
          </div>
        ))}
      </div>
    )
  },
  {
    t: 'SEO, marketing & growth',
    d: 'Search, paid campaigns and affiliates that compound.',
    img: '/assets/photos/seo.jpg',
    viz: (
      <div className="oa-viz oa-bars">
        {[30, 44, 38, 58, 50, 72, 64, 88].map((h, i) => (
          <i key={i} style={{ '--h': h + '%', '--d': i * 0.08 + 's' }}
            className={i === 7 ? 'hot' : ''} />
        ))}
      </div>
    )
  }
];

/** Full-bleed dark "showreel": ● ON AIR HUD, running timecode, slides cycling
 *  through what CodersHive builds — Reflekt's signature set piece. */
export default function OnAir() {
  const [k, setK] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setK((i) => (i + 1) % SLIDES.length), 4200);
    return () => clearInterval(t);
  }, []);
  const s = SLIDES[k];

  return (
    <section className="onair" aria-label="What we build, on air">
      <div className="oa-hud">
        <span className="oa-live"><i className="air-dot" />ON AIR</span>
        <span className="oa-title">CODERSHIVE / WHAT WE BUILD</span>
        <span className="oa-right"><em>SHOWREEL</em><Timecode /></span>
      </div>

      <div className="oa-stage">
        <div className="oa-tv">
          <AnimatePresence mode="wait">
            <motion.div key={k} className={`oa-slide${s.img ? ' has-img' : ''}`}
              initial={{ opacity: 0, y: 40, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -30, scale: 0.98 }}
              transition={{ duration: 0.7, ease: EASE }}>
              {s.img ? <img src={s.img} alt={s.t} /> : s.viz}
            </motion.div>
          </AnimatePresence>
          <span className="oa-sound">SOUND OFF</span>
        </div>
      </div>

      <div className="oa-foot">
        <div className="oa-caption">
          <AnimatePresence mode="wait">
            <motion.div key={k}
              initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.55, ease: EASE }}>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="oa-dots" aria-hidden="true">
          {SLIDES.map((_, i) => <i key={i} className={i === k ? 'on' : ''} />)}
        </div>
      </div>
    </section>
  );
}
