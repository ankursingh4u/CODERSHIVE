import Link from 'next/link';
import { SITE } from '@/data/site';

/* Ditto of Reflekt's maroon closing contact block: "● Contact" marker, the
   giant rose question, a filled brief row and mono link rows on the right. */
export default function ContactCTA() {
  return (
    <section className="ccta">
      <div className="wrap ccta-grid">
        <span className="ccta-k"><i />Contact</span>
        <div className="ccta-main">
          <h2>Worth building with us?</h2>
          <p>Tell us what you are launching. We reply within one business day
            with a first idea, not a sales deck.</p>
          <Link className="ccta-brief" href="/contact">
            <span>Fill in a two minute brief</span><i>→</i>
          </Link>
        </div>
        <div className="ccta-links">
          <a href={`tel:${SITE.contact.phoneHref}`}>BOOK A 30 MINUTE CALL <i>↗</i></a>
          <a href={`mailto:${SITE.contact.email}`}>EMAIL US <i>↗</i></a>
          <a href="https://www.instagram.com/codershive.in/" target="_blank" rel="noopener noreferrer">INSTAGRAM <i>↗</i></a>
        </div>
      </div>
    </section>
  );
}
