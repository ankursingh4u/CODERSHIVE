'use client';
import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import TiltCard from './TiltCard';
import { UI } from './ProductMockups';
import { SITE } from '@/data/site';

gsap.registerPlugin(ScrollTrigger);

export default function Products() {
  const scope = useRef(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add('(min-width: 901px)', () => {
      const cards = gsap.utils.toArray('.product', scope.current);
      cards.forEach((c, k) => {
        if (k === cards.length - 1) return;
        gsap.to(c, {
          scale: 0.92, opacity: 0.45, ease: 'none',
          scrollTrigger: { trigger: cards[k + 1], start: 'top 85%', end: 'top 120px', scrub: true }
        });
      });
    });
    return () => mm.revert();
  }, { scope });

  return (
    <section id="products" className="band" ref={scope}>
      <div className="wrap">
        <div className="stack-cards">
          {SITE.products.map((p, k) => {
            const Mock = UI[p.ui];
            return (
              <article className="product" style={{ '--k': k }} key={p.name}>
                <div className="p-text">
                  <span className="kind">N°0{k + 1} / {p.kind.toUpperCase()}</span>
                  <h3>{p.name}{p.ph && <span className="ph">placeholder</span>}</h3>
                  <p>{p.d}</p>
                  <ul>{p.f.map((f) => <li key={f}>{f}</li>)}</ul>
                  <a className="btn ghost small" href={p.url || '#contact'} target={p.url ? '_blank' : undefined} rel={p.url ? 'noopener' : undefined}>
                    {p.url ? 'Visit live site ↗' : 'Request a demo'}
                  </a>
                </div>
                <TiltCard as={p.url ? 'a' : 'div'} className="p-screen"
                  {...(p.url ? { href: p.url, target: '_blank', rel: 'noopener noreferrer', 'aria-label': `Open ${p.name} live site` } : {})}>
                  <div className="frame">
                    {p.url && p.img && <span className="live-chip"><i className="air-dot" />LIVE</span>}
                    <div className="dots">
                      <i /><i /><i />
                      <span className="dots-url">{(p.url || '').replace(/^https?:\/\//, '')}</span>
                    </div>
                    {p.img ? <img src={p.img} alt={`${p.name} live site screenshot`} loading="lazy" /> : Mock && <Mock />}
                  </div>
                </TiltCard>
              </article>
            );
          })}
        </div>
        <p className="note">Most screens are live screenshots of the real product. Where a live preview wasn&apos;t available, we show a simplified illustration instead. Visit the live site link on each card to see the real thing.</p>
      </div>
    </section>
  );
}
