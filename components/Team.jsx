'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Reveal from './Reveal';
import Counter from './Counter';
import HighlightScroll from './HighlightScroll';
import { SITE } from '@/data/site';

const TSTATS = [
  { n: 3, suf: '', label: 'Founders on every project' },
  { n: 5, suf: '', label: 'Products we run ourselves' },
  { n: 4, suf: '', label: 'Continents launched on' },
  { n: 1, suf: '', label: 'Office in Jaipur' }
];

const PRINCIPLES = [
  'Ship something that works by morning',
  'The first call is with the people who build',
  'We run our own products on our own stack',
  'We answer our own support tickets'
];

export default function Team() {
  /* moments come from the admin-managed gallery; the static list is the
     first paint fallback so nothing flashes */
  const [moments, setMoments] = useState(SITE.moments);
  useEffect(() => {
    fetch('/api/moments', { cache: 'no-store' })
      .then((r) => r.json())
      .then((d) => { if (Array.isArray(d) && d.length) setMoments(d); })
      .catch(() => {});
  }, []);

  return (
    <section id="team" className="band">
      <div className="wrap">
        <div className="intro-grid" style={{ marginBottom: 'clamp(70px,10vw,120px)' }}>
          <span className="intro-k"><i />The hive</span>
          <div>
            <HighlightScroll text="→ A small senior team in Jaipur. The people you meet in the first call are the people who design, build and support the thing — no hand-offs between strangers, from kick-off to launch and after." />
          </div>
        </div>

        <div className="stats" style={{ marginBottom: 'clamp(70px,10vw,120px)' }}>
          {TSTATS.map((s, i) => (
            <Reveal as="div" className="stat" key={s.label} delay={i * 0.08}>
              <Counter n={s.n} pre="" suf={s.suf} />
              <span>{s.label}</span>
            </Reveal>
          ))}
        </div>

        {/* moments: a photo journal the team can keep posting to */}
        <div className="moments-head">
          <span className="tag">Moments from the hive</span>
          <h2 style={{ fontSize: 'clamp(26px,3.2vw,44px)' }}>Launch nights, demo Fridays, whiteboard wars.</h2>
        </div>
        <div className="moments">
          {moments.map((mo, i) => (
            <Reveal as="div" className="rv" key={mo.id || mo.k} delay={(i % 4) * 0.08}>
              <article className="moment">
                <figure><img src={mo.img} alt={mo.t} loading="lazy" /></figure>
                <em>{mo.k}</em>
                <p>{mo.t}</p>
              </article>
            </Reveal>
          ))}
        </div>

        {/* principles: numbered Reflekt-style rows */}
        <div className="plist">
          <p className="lpad-k" style={{ color: 'var(--muted)' }}>(CODERSHIVE) HOW THIS TEAM WORKS</p>
          {PRINCIPLES.map((p, k) => (
            <Reveal as="div" className="plist-row" key={p} delay={k * 0.05}>
              <span>0{k + 1}</span>
              <h3>{p}</h3>
              <i aria-hidden="true">●</i>
            </Reveal>
          ))}
        </div>

        <Reveal as="div" className="careers">
          <div>
            <h3>Join the hive</h3>
            <p>Six-month paid internships in software, digital marketing, HR and back-office operations, with mentorship and live projects. Stipend ₹3,000 to ₹5,000 a month, with a review after three months.</p>
          </div>
          <Link className="btn ghost" href="/careers">See open roles</Link>
        </Reveal>
      </div>
    </section>
  );
}
