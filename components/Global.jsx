'use client';
import Reveal from './Reveal';
import TiltCard from './TiltCard';
import Counter from './Counter';
import HighlightScroll from './HighlightScroll';
import LinkRows from './LinkRows';
import { SITE } from '@/data/site';

const GSTATS = [
  { n: 50, suf: '+', label: 'Global expansions' },
  { n: 4, suf: '', label: 'Markets covered' },
  { n: 100, suf: '%', label: 'Compliance rate' },
  { n: 1, suf: '', label: 'Team, end to end' }
];

function loop(arr) {
  return (
    <>
      {arr.map((x, i) => <span key={'a' + i}>{x}</span>)}
      <span aria-hidden="true" className="dup">{arr.map((x, i) => <span key={'b' + i}>{x}</span>)}</span>
    </>
  );
}

export default function Global() {
  return (
    <section id="global" className="band global accent">
      <div className="wrap">
        <div className="stats gstats">
          {GSTATS.map((s, i) => (
            <Reveal as="div" className="stat" key={s.label} delay={i * 0.08}>
              <Counter n={s.n} pre="" suf={s.suf} />
              <span>{s.label}</span>
            </Reveal>
          ))}
        </div>

        <div className="intro-grid" style={{ margin: 'clamp(70px,10vw,120px) 0' }}>
          <span className="intro-k"><i />Launchpad</span>
          <div>
            <HighlightScroll text="→ Your company in Delaware, your payments cleared in Mumbai, your store selling worldwide. One team handles the whole chain — incorporation, banking, logistics and marketing — with compliance built in." />
            <LinkRows rows={[
              ['/contact', 'Talk to us about a market', '→'],
              ['/process', 'See how we work', '↘']
            ]} />
          </div>
        </div>

        <div className="markets">
          {SITE.markets.map((m, i) => (
            <Reveal as="div" className="rv" key={m.code} delay={i * 0.07}>
              <TiltCard as="article" className="market">
                <span className="mkt-n">N°0{i + 1} / {m.c.toUpperCase()}</span>
                <span className="code">{m.code}</span>
                <h3>{m.c}</h3>
                <ul>{m.f.map((f) => <li key={f}>{f}</li>)}</ul>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>

      {/* dark launchpad band: four numbered stages, Reflekt row style */}
      <div className="lpad">
        <div className="wrap">
          <p className="lpad-k">(CODERSHIVE) GLOBAL LAUNCHPAD — FOUR MOVES, ONE PROJECT</p>
          {SITE.pillars.map((p, k) => (
            <Reveal as="div" className="lpad-row" key={p.t} delay={k * 0.05}>
              <span className="lpad-n">0{k + 1}</span>
              <h3>{p.t}</h3>
              <p>{p.d}</p>
              <i aria-hidden="true">→</i>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="marquee" aria-label="Platforms we work with">
        <div className="marquee-in">{loop(SITE.partners)}</div>
      </div>
    </section>
  );
}
