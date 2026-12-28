'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { SITE } from '@/data/site';

/** Five steps that light up one by one as you scroll past them — same
 *  IntersectionObserver pattern as ProcessStages. Steps stay readable before
 *  they light, so nothing is lost with reduced motion or without JS. */
export default function GrowSteps() {
  const [on, setOn] = useState(-1);
  const rows = useRef([]);

  useEffect(() => {
    const obs = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) setOn((v) => Math.max(v, Number(e.target.dataset.k)));
      }
    }, { rootMargin: '-25% 0px -25% 0px' });
    rows.current.forEach((r) => r && obs.observe(r));
    return () => obs.disconnect();
  }, []);

  return (
    <section className="band tight">
      <div className="wrap">
        <div className="head">
          <span className="tag">How it works</span>
          <h2>Five steps, one team.</h2>
        </div>
        <ol className="gsteps">
          {SITE.grow.steps.map((s, k) => (
            <li key={s.t} data-k={k} ref={(el) => { rows.current[k] = el; }}
              className={k <= on ? 'lit' : ''}>
              <b>0{k + 1}</b>
              <div>
                <h3>{s.href ? <Link href={s.href}>{s.t} <i aria-hidden="true">&rarr;</i></Link> : s.t}</h3>
                <p>{s.d}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="note">The same five steps, in full detail: <Link href="/process">how we work</Link>.</p>
      </div>
    </section>
  );
}
