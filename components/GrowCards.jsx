import Reveal from './Reveal';
import { Icon } from './icons';
import { SITE } from '@/data/site';

/** The six things we do for product sellers — same card system as the rest of
 *  the site, one plain line each. */
export default function GrowCards() {
  return (
    <section className="band tight">
      <div className="wrap">
        <div className="head">
          <span className="tag">What we do</span>
          <h2>Everything your brand needs to sell.</h2>
        </div>
        <div className="gcards">
          {SITE.grow.cards.map((c, i) => (
            <Reveal as="article" className="card gcard" key={c.t} delay={i * 0.06} y={40}>
              <Icon name={c.i} />
              <h3>{c.t}</h3>
              <p>{c.d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
