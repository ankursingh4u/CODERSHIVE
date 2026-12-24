'use client';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

const PLAYLIST = [
  'Web apps', 'CRM tools', 'Hotel & hospital PMS',
  'Shopify apps', 'iOS & Android', 'SEO & growth'
];

function Playlist() {
  const [on, setOn] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setOn((i) => (i + 1) % PLAYLIST.length), 2400);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="stage-playlist">
      <em>Tonight on CodersHive</em>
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

/* Ditto of Reflekt's silver "stage": a lit rounded panel holding the giant
   marquee band with glass pill separators, and a floating screen with its
   reflection beneath. */
export default function Stage() {
  const words = ['Look twice', 'CodersHive'];
  const run = (key) => (
    <span className="stage-run" key={key}>
      {words.map((w, i) => (
        <span key={w + i}>{w}<i className="stage-pill" /></span>
      ))}
    </span>
  );

  return (
    <section className="stage-wrap">
      <div className="stage">
        <div className="stage-band" aria-hidden="true">
          <div className="stage-track">{run('a')}{run('b')}{run('c')}</div>
        </div>

        <Playlist />

        <motion.div className="stage-shot"
          initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.1, ease: [0.65, 0, 0.15, 1] }}>
          <div className="stage-screen">
            <span className="stage-live"><i className="air-dot" />LIVE</span>
            <span className="stage-tag">redacted.COM</span>
            <Image src="/assets/previews/redacted-seafood.jpg" alt="redacted Seafood & Takeaway — ordering site built by CodersHive"
              width={1464} height={658} />
          </div>
          <div className="stage-reflection" aria-hidden="true">
            <Image src="/assets/previews/redacted-seafood.jpg" alt="" width={1464} height={658} />
          </div>
        </motion.div>

        <p className="stage-blurb">
          SOFTWARE, WEB AND APP STUDIO IN JAIPUR. STRATEGY, DESIGN, WEB APPS, CRM,
          PMS AND SHOPIFY ON REACT, NODE.JS AND NEXT.JS. THEN SEO, MARKETING AND
          GLOBAL EXPANSION.
        </p>
      </div>
    </section>
  );
}
