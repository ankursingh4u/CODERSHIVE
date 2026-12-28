import Link from 'next/link';
import { SITE } from '@/data/site';

/** Four plain answers in native <details> rows — keyboard and screen-reader
 *  friendly with no script. */
export default function GrowFaq() {
  return (
    <section className="band tight">
      <div className="wrap">
        <div className="head">
          <span className="tag">Common questions</span>
          <h2>Asked by almost every seller.</h2>
        </div>
        <div className="gfaq">
          {SITE.grow.faq.map((f) => (
            <details key={f.q}>
              <summary>{f.q}<i aria-hidden="true">+</i></summary>
              <p>
                {f.a}
                {f.link && <> <Link href={f.link[0]}>{f.link[1]}</Link>.</>}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
