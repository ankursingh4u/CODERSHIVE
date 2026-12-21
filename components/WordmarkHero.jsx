'use client';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Counter from './Counter';
import { SITE } from '@/data/site';

const EASE = [0.65, 0, 0.15, 1];

/* "Tonight on" playlist — mono list with a ticking active row, Reflekt-style. */
const PLAYLIST = [
  'Web apps', 'CRM tools', 'Hotel & hospital PMS',
  'Shopify apps', 'iOS & Android', 'SEO & growth'
];

function Playlist() {
  const [on, setOn] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setOn((i) => (i + 1) % PLAYLIST.length), 2200);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="wm-playlist" aria-hidden="true">
      <em>Now building at CodersHive</em>
      <ol>
        {PLAYLIST.map((p, i) => (
          <li key={p} className={i === on ? 'on' : ''}>
            <i>{i === on ? '▶' : ''}</i>{String(i + 1).padStart(2, '0')} {p}
          </li>
        ))}
      </ol>
    </div>
  );
}

/* Reflekt-style hero: hairline rules, a giant rolling wordmark band with a
   glass lens refracting the letters, mono micro-copy, then the statement. */
export default function WordmarkHero() {
  const words = ['CodersHive', 'Build', 'Grow', 'Go global'];
  const run = (key) => (
    <span className="wm-run" key={key}>
      {words.map((w) => (
        <span key={w}>{w}<i>●</i></span>
      ))}
    </span>
  );

  return (
    <section className="hero wm-hero">
      <div className="wrap wm-top">
        <motion.p className="wm-intro" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease: EASE }}>
          CodersHive is a software studio in Jaipur, India. <b>Built by developers,
          marketers and operators</b> who make one thing: software your business runs on —
          for clients worldwide.
        </motion.p>
      </div>

      <motion.div className="wm-band" aria-hidden="true"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2, ease: EASE }}>
        <div className="wm-track">{run('a')}{run('b')}</div>
        <motion.div className="wm-lens"
          initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, delay: 0.3, ease: EASE }} />
      </motion.div>

      <div className="wrap wm-bottom">
        <Playlist />
        <div className="wm-state">
          <motion.p className="tag" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: EASE }}>
            What we do
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 34 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.42, ease: EASE }}>
            We build the software your business runs on.
          </motion.h1>
        </div>
      </div>

      <div className="wrap stats">
        {SITE.stats.map((s, i) => (
          <motion.div key={i} className="stat" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ delay: i * 0.08, duration: 0.7, ease: EASE }}>
            <Counter n={s.n} pre={s.pre} suf={s.suf} />
            <span>{s.label}</span>
          </motion.div>
        ))}
      </div>
      <a className="scrollcue" href="#intro" aria-label="Scroll to introduction"><span /></a>
    </section>
  );
}
