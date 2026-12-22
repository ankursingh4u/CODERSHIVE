'use client';
import { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import TiltCard from './TiltCard';

gsap.registerPlugin(ScrollTrigger);

const CASES = [
  { n: 'N°01', k: 'Offline to global', t: 'redacted', d: 'Handmade pooja products from a village workshop. They make; we sell it to the world.', img: '/assets/photos/redacted.png', live: 'https://redacted.in', crop: true },
  { n: 'N°02', k: 'URL shortener', t: 'redacted', d: 'Link shortening with expiry, passwords and an API. Next.js build.', img: '/assets/previews/redacted.jpg', live: 'https://redacted' },
  { n: 'N°03', k: 'AI search', t: 'redacted', d: 'Scores how often AI engines recommend a brand. Next.js build with motion.', img: '/assets/previews/redacted.jpg', live: 'https://redacted' },
  { n: 'N°04', k: 'Hospitality', t: "redacted Seafood", d: 'Ordering site for a takeaway. Web build with live menu.', img: '/assets/previews/redacted-seafood.jpg', live: 'https://redacted.com' },
  { n: 'N°05', k: 'E-commerce', t: 'Shopify builds', d: 'Stores with multi-currency checkout and international shipping.', img: '/assets/photos/work-shopify.jpg', href: '/work', crop: true }
];

/* Ditto of Reflekt's "Selected work & explorations": the section pins and the
   row of cases scrubs horizontally with scroll. Live products open their real
   sites; each screenshot is a 3D tilt card. */
export default function WorkRail() {
  const secRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    const sec = secRef.current;
    const track = trackRef.current;
    if (!sec || !track) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 901px)', () => {
      const dist = () => track.scrollWidth - sec.clientWidth;
      const tween = gsap.to(track, {
        x: () => -dist(),
        ease: 'none',
        scrollTrigger: {
          trigger: sec, start: 'top top', end: () => '+=' + dist(),
          scrub: 1, pin: true, invalidateOnRefresh: true, anticipatePin: 1
        }
      });
      return () => { tween.scrollTrigger?.kill(); tween.kill(); };
    });
    return () => mm.revert();
  }, []);

  return (
    <section className="rail" ref={secRef}>
      <div className="rail-track" ref={trackRef}>
        <div className="rail-head">
          <span className="rail-k">Work</span>
          <h2>Selected work<br />&amp; explorations</h2>
          <Link className="rail-cta" href="/work">VIEW ALL PROJECTS <i>→</i></Link>
        </div>

        {CASES.map((c) => (
          <article className="rail-case" key={c.n}>
            <span className="rail-n">{c.n} / {c.k}</span>
            <TiltCard as="a" className={`rail-shot${c.crop ? ' crop' : ''}`}
              href={c.live || c.href}
              {...(c.live ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
              {c.live && <span className="live-chip"><i className="air-dot" />LIVE</span>}
              <Image src={c.img} alt={`${c.t} — ${c.k}`}
                width={c.crop ? 900 : 1464} height={c.crop ? 1350 : 658} />
            </TiltCard>
            <div className="rail-cap">
              <div>
                <h3>{c.t}</h3>
                <p>{c.d}</p>
              </div>
              {c.live
                ? <a className="rail-open" href={c.live} target="_blank" rel="noopener noreferrer">VISIT LIVE SITE <i>↗</i></a>
                : <Link className="rail-open" href={c.href}>OPEN CASE <i>→</i></Link>}
            </div>
          </article>
        ))}

        <div className="rail-archive">
          <span className="rail-k">Archive</span>
          <p>The full archive: sites, products and launches from years of work.</p>
          <Link className="rail-cta" href="/work">VIEW ALL PROJECTS <i>→</i></Link>
        </div>
      </div>
    </section>
  );
}
