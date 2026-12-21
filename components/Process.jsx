'use client';
import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Reveal from './Reveal';
import { SITE } from '@/data/site';

gsap.registerPlugin(ScrollTrigger);

/* "Grow" has no honest stock photo in the asset library — a rising traffic
   chart says what the step actually does far better than a generic desk shot. */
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
          <linearGradient id="gvFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ecd5d6" stopOpacity=".5" />
            <stop offset="100%" stopColor="#ecd5d6" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0, 1, 2, 3].map((i) => <line key={i} className="gv-grid" x1="0" x2="276" y1={20 + i * 24} y2={20 + i * 24} />)}
        <polygon className="gv-area" points={`${pts} 276,108 0,108`} fill="url(#gvFill)" />
        <polyline className="gv-line" points={pts} />
        <circle className="gv-tip" cx="276" cy="12" r="3.6" />
      </svg>
      <div className="gv-rows">
        {[['Keyword rank', '#1'], ['Signups', '+26%']].map(([a, b]) => (
          <div className="gv-row" key={a}><em>{a}</em><b>{b}</b></div>
        ))}
      </div>
    </div>
  );
}

export default function Process() {
  const scope = useRef(null);
  const trackRef = useRef(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add('(min-width: 901px)', () => {
      const track = trackRef.current;
      track.parentElement.classList.add('pinned');
      const dist = () => track.scrollWidth - track.parentElement.clientWidth;
      gsap.to(track, {
        x: () => -dist(), ease: 'none',
        scrollTrigger: { trigger: scope.current, start: 'center center', end: () => '+=' + dist(), pin: true, scrub: 0.6, invalidateOnRefresh: true }
      });
      // No per-card fade: it left the steps washed out mid-scroll and, because
      // it animates opacity, the fixed circuit backdrop showed through them.
      return () => track.parentElement.classList.remove('pinned');
    });
    return () => mm.revert();
  }, { scope });

  return (
    <section id="process" className="process" ref={scope}>
      <Reveal as="div" className="wrap head">
        <h2>How a project moves from idea to launch.</h2>
        <p>Clear steps, a working demo every week, and no surprises on the invoice.</p>
      </Reveal>
      <div className="track-wrap">
        <ol className="track" ref={trackRef}>
          {SITE.process.map((p, k) => (
            <li className="step" key={p.t}>
              {p.photo
                ? <div className="step-photo"><img src={p.photo} alt={`${p.t} in progress`} loading="lazy" /><span className="num">{k + 1}</span></div>
                : <div className="step-photo viz"><GrowViz /><span className="num">{k + 1}</span></div>}
              <h3>{p.t}</h3>
              <p>{p.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
