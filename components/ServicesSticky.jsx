'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

const ITEMS = [
  {
    t: 'Web apps', top: 'REACT / NODE.JS / NEXT.JS',
    d: 'Fast, secure web apps and SaaS platforms, from a blank page to something your customers use every day.',
    note: 'You get a tested app and a codebase your team can grow.',
    img: '/assets/photos/web-dev.jpg'
  },
  {
    t: 'CRM & PMS', top: 'LEADS / BOOKINGS / BILLING',
    d: 'Custom CRMs and property systems for hotels and hospitals, wired into email, WhatsApp and payments.',
    note: 'You get one system of record, not five spreadsheets.',
    img: '/assets/photos/crm.jpg'
  },
  {
    t: 'Shopify', top: 'STORES / APPS / CHECKOUT',
    d: 'Custom Shopify apps and stores with multi-currency checkout and international shipping.',
    note: 'You get a store that sells in more than one country.',
    img: '/assets/photos/shopify.jpg'
  },
  {
    t: 'Mobile apps', top: 'IOS / ANDROID / REACT NATIVE',
    d: 'iOS and Android apps from first prototype to release, designed, built, tested and supported in-house.',
    note: 'You get a direct line to the people who built it.',
    img: '/assets/photos/ios.jpg'
  },
  {
    t: 'Growth', top: 'SEO / CAMPAIGNS / AFFILIATES',
    d: 'Search, paid campaigns and affiliate programs — the work that turns a finished product into a growing one.',
    note: 'You get a brief, a plan and numbers you can read.',
    img: '/assets/photos/seo.jpg'
  }
];

/* Ditto of Reflekt's deep-red services section: a sticky stack of service
   names on the left — the active one lit, the rest dimmed — while the photo
   cards scroll by on the right. */
export default function ServicesSticky() {
  const [on, setOn] = useState(0);
  const blocks = useRef([]);

  useEffect(() => {
    const obs = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) setOn(Number(e.target.dataset.k));
      }
    }, { rootMargin: '-45% 0px -45% 0px' });
    blocks.current.forEach((b) => b && obs.observe(b));
    return () => obs.disconnect();
  }, []);

  return (
    <section className="ssticky">
      <div className="wrap ssticky-grid">
        <div className="ssticky-names">
          <ul>
            {ITEMS.map((it, i) => (
              <li key={it.t} className={i === on ? 'on' : ''}>{it.t}</li>
            ))}
          </ul>
        </div>
        <div className="ssticky-flow">
          {ITEMS.map((it, i) => (
            <div className="ssticky-block" key={it.t} data-k={i}
              ref={(el) => { blocks.current[i] = el; }}>
              <motion.figure className="ssticky-card"
                initial={{ opacity: 0, y: 70, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.9, ease: [0.65, 0, 0.15, 1] }}>
                <figcaption>{it.top}</figcaption>
                <Image src={it.img} alt={it.t} width={760} height={475} />
              </motion.figure>
              <div className="ssticky-cap">
                <p>{it.d}</p>
                <span>{it.note}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
