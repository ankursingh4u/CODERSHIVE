'use client';
import TiltCard from './TiltCard';
import { SITE } from '@/data/site';

export default function Work() {
  return (
    <section id="work" className="band">
      <div className="wrap">
        <div className="work-grid">
          {SITE.work.map((w, k) => (
            <TiltCard key={w.t + k} as="article" className={`work${k === 0 ? ' lead' : ''}`}>
              {k !== 0 && w.photo &&
                <div className="work-photo"><img src={w.photo} alt="" aria-hidden="true" loading="lazy" /></div>}
              <span className="kind">{w.tag}</span>
              <h3>{w.t}</h3>
              <p>{w.d}</p>
              <div className="metrics">
                {w.m.map(([a, b]) => <div key={b}><b>{a}</b><span>{b}</span></div>)}
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
