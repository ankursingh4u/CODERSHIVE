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

  /* lightbox: any photo on this page opens full-size on click */
  const [lb, setLb] = useState(null);
  useEffect(() => {
    if (!lb) return;
    const onKey = (e) => { if (e.key === 'Escape') setLb(null); };
    addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [lb]);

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

        {/* the whole hive, one frame — big, and clickable for the full photo */}
        <Reveal as="div" className="bigteam">
          <button type="button" className="bigteam-shot"
            onClick={() => setLb({ src: '/assets/gall/hive-team.jpg', cap: 'THE WHOLE HIVE / JAIPUR OFFICE' })}
            aria-label="View the full team photo">
            <img src="/assets/gall/hive-team.jpg" alt="The whole CodersHive team at the Jaipur office" />
            <span className="bigteam-chip">VIEW FULL PHOTO <i>+</i></span>
          </button>
          <div className="bigteam-cap">
            <p className="lpad-k" style={{ color: 'var(--muted)', marginBottom: 0 }}>(CODERSHIVE) THE WHOLE HIVE</p>
            <p>Every person who builds, markets and runs the work on this site — one office in Jaipur, one frame. Office cat included.</p>
          </div>
        </Reveal>

        {/* moments: a photo journal the team can keep posting to */}
        <div className="moments-head">
          <span className="tag">Moments from the hive</span>
          <h2 style={{ fontSize: 'clamp(26px,3.2vw,44px)' }}>Launch nights, demo Fridays, whiteboard wars.</h2>
        </div>
        <div className="moments">
          {moments.map((mo, i) => (
            <Reveal as="div" className="rv" key={mo.id || mo.k} delay={(i % 4) * 0.08}>
              <article className="moment">
                <button type="button" className="moment-zoom" aria-label={`View photo: ${mo.t}`}
                  onClick={() => setLb({ src: mo.img, cap: mo.k })}>
                  <figure><img src={mo.img} alt={mo.t} loading="lazy" /></figure>
                </button>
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
            <p>We hire people who build. Show us something you have made, tell us what you want to work on, and we will take it from there.</p>
          </div>
          <Link className="btn ghost" href="/careers">Apply to join</Link>
        </Reveal>
      </div>

      {/* fullscreen photo viewer */}
      {lb && (
        <div className="lb" role="dialog" aria-modal="true" aria-label="Photo viewer" onClick={() => setLb(null)}>
          <img src={lb.src} alt={lb.cap || 'Team photo'} onClick={(e) => e.stopPropagation()} />
          <p className="lb-cap">{lb.cap}</p>
          <button type="button" className="lb-x" aria-label="Close photo" onClick={() => setLb(null)}>×</button>
        </div>
      )}
    </section>
  );
}
