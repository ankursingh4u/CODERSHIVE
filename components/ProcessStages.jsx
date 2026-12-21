'use client';
import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { SITE } from '@/data/site';

const EASE = [0.65, 0, 0.15, 1];

/* Rising-traffic viz for the Grow stage (no honest stock photo exists). */
function GrowViz() {
  const pts = '0,96 46,86 92,90 138,64 184,54 230,30 276,12';
  return (
    <div className="gv" aria-hidden="true">
      <div className="gv-head">
        <span>Organic traffic</span>
        <b>&#9650; 312%</b>
      </div>
      <svg className="gv-chart" viewBox="0 0 276 108" preserveAspectRatio="none">
        <defs>
          <linearGradient id="gvFill2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ecd5d6" stopOpacity=".5" />
            <stop offset="100%" stopColor="#ecd5d6" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0, 1, 2, 3].map((i) => <line key={i} className="gv-grid" x1="0" x2="276" y1={20 + i * 24} y2={20 + i * 24} />)}
        <polygon className="gv-area" points={`${pts} 276,108 0,108`} fill="url(#gvFill2)" />
        <polyline className="gv-line" points={pts} />
        <circle className="gv-tip" cx="276" cy="12" r="3.6" />
      </svg>
    </div>
  );
}

/** Reflekt-style process: a sticky stage list on the left — active stage lit,
 *  the rest dimmed — and dark broadcast "stage cards" scrolling by on the
 *  right, each with HUD, giant number, photo and a progress bar. */
export default function ProcessStages() {
  const [on, setOn] = useState(0);
  const blocks = useRef([]);
  const total = SITE.process.length;

  useEffect(() => {
    const obs = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) setOn(Number(e.target.dataset.k));
      }
    }, { rootMargin: '-45% 0px -45% 0px' });
    blocks.current.forEach((b) => b && obs.observe(b));
    return () => obs.disconnect();
  }, []);

  return (
    <section className="pstage band tight">
      <div className="wrap pstage-grid">
        <div className="pstage-names">
          <ul>
            {SITE.process.map((p, i) => (
              <li key={p.t} className={i === on ? 'on' : ''}>{p.t}</li>
            ))}
          </ul>
        </div>
        <div className="pstage-flow">
          {SITE.process.map((p, k) => (
            <motion.div className="pstage-card" key={p.t} data-k={k}
              ref={(el) => { blocks.current[k] = el; }}
              initial={{ opacity: 0, y: 70, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.9, ease: EASE }}>
              <div className="pstage-hud">
                <span>CODERSHIVE / PROCESS</span>
                <span>STAGE 0{k + 1}/0{total}</span>
              </div>
              <div className="pstage-body">
                <div className="pstage-copy">
                  <b className="pstage-num">0{k + 1}</b>
                  <h3>{p.t}</h3>
                  <p>{p.d}</p>
                </div>
                <div className="pstage-media">
                  {p.photo
                    ? <img src={p.photo} alt={`${p.t} in progress`} loading="lazy" />
                    : <GrowViz />}
                </div>
              </div>
              <div className="pstage-bar" aria-hidden="true">
                {SITE.process.map((_, i) => <i key={i} className={i <= k ? 'on' : ''} />)}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
