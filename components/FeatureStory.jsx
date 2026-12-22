import Image from 'next/image';
import Link from 'next/link';
import Reveal from './Reveal';
import MaskText from './MaskText';

/** Editorial spotlight band: the offline-to-global service, told through
 *  redacted. Dark set piece between the work rail and the services words. */
export default function FeatureStory() {
  return (
    <section className="fstory">
      <div className="wrap fstory-grid">
        <div className="fstory-copy">
          <Reveal as="span" className="fstory-k" y={16}>SPOTLIGHT / OFFLINE TO GLOBAL</Reveal>
          <MaskText as="h2" text="They make it. We sell it to the world." />
          <MaskText as="p" delay={0.1} step={0.008}
            text="redacted is a workshop in a Rajasthan village where 38 women shape pooja products by hand — diyas, dhoop, sambrani — the way their families always have." />
          <Reveal as="p" delay={0.15} y={30}>
            They had no website, no payment gateway, no export paperwork. What they
            had was a product worth selling. So the deal is simple: they stay focused
            on quality and manufacturing, and we run everything else.
          </Reveal>
          <ul className="fstory-points">
            <li>Store, brand and packaging — built and run by us</li>
            <li>Payments, compliance and export paperwork — handled</li>
            <li>Marketing, listings and international logistics — managed</li>
            <li>Every sale lands back in their village</li>
          </ul>
          <Reveal as="p" delay={0.1} y={30}>
            <b>Run an offline business?</b> This is a service. You manufacture,
            we do the rest — from first online order to international markets.
          </Reveal>
          <div className="fstory-cta">
            <a className="btn" href="https://redacted.in" target="_blank" rel="noopener noreferrer">See redacted live ↗</a>
            <Link className="btn ghost" href="/global">Take your business global</Link>
          </div>
        </div>
        <Reveal className="fstory-media" delay={0.18}>
          <span className="fstory-tag">redacted / HANDMADE / 38 ARTISANS</span>
          <Image src="/assets/photos/redacted.png" alt="redacted artisans shaping diyas by hand in their village workshop"
            width={1600} height={1067} />
        </Reveal>
      </div>
    </section>
  );
}
