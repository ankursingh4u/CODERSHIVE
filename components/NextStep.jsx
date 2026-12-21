'use client';
import Link from 'next/link';
import Reveal from './Reveal';

/** Closing band on every page: one clear next move, so a page ends rather than
 *  just stopping. */
export default function NextStep({ title, text, href, label, secondary }) {
  return (
    <section className="band tight">
      <div className="wrap">
        <Reveal as="div" className="nextstep">
          <div>
            <h2>{title}</h2>
            <p>{text}</p>
          </div>
          <div className="nextstep-cta">
            <Link className="btn" href={href}>{label}</Link>
            {secondary && <Link className="btn ghost" href={secondary[0]}>{secondary[1]}</Link>}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
