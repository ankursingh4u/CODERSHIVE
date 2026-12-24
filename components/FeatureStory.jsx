import Image from 'next/image';
import Link from 'next/link';
import Reveal from './Reveal';
import MaskText from './MaskText';

/** Editorial spotlight band: the offline-to-global service, told through
 *  a client story. Dark set piece between the work rail and the services words. */
export default function FeatureStory() {
  return (
    <section className="fstory">
      <div className="wrap fstory-grid">
        <div className="fstory-copy">
          <Reveal as="span" className="fstory-k" y={16}>SPOTLIGHT / OFFLINE TO GLOBAL</Reveal>
          <MaskText as="h2" text="They make it. We sell it to the world." />
          <MaskText as="p" delay={0.1} step={0.008}
            text="Our client is a workshop in a Rajasthan village where 38 women shape pooja products by hand — diyas, dhoop, sambrani — the way their families always have." />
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
            <Link className="btn" href="/global">Take your business global</Link>
            <Link className="btn ghost" href="/contact">Talk to us</Link>
          </div>
        </div>
        <Reveal className="fstory-media" delay={0.18}>
          <span className="fstory-tag">HANDMADE / 38 ARTISANS / NAME CONFIDENTIAL</span>
          <Image src="/assets/photos/process-discover.jpg" alt="Product planning sketches for a village workshop brand"
            width={900} height={600} />
        </Reveal>
      </div>
    </section>
  );
}
