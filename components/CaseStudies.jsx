'use client';
import { useRef } from 'react';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import TiltCard from './TiltCard';

const EASE = [0.65, 0, 0.15, 1];

const CASES = [
  {
    n: 'N°01', k: 'OFFLINE TO GLOBAL', t: 'A village workshop selling to the world',
    d: 'A village workshop making handcrafted pooja products with 38 women artisans. They focus entirely on quality and manufacturing; we run everything else — the store, brand, payments, logistics and the route into international markets. Brand name withheld for client privacy.',
    chips: ['SHOPIFY BUILD', 'BRAND & PACKAGING', 'MANAGED GLOBAL SALES'],
    m: [['38', 'women artisans behind it'], ['100%', 'of sales run by us'], ['Global', 'markets on the roadmap']],
    img: '/assets/photos/work-pooja.jpg', href: '/global'
  },
  {
    n: 'N°02', k: 'GLOBAL EXPANSION', t: 'D2C brand expansion to the US market',
    d: 'Delaware incorporation, Stripe payments and a localized marketing plan for an Indian D2C brand.',
    chips: ['INCORPORATION', 'STRIPE', 'GTM PLAN'],
    m: [['200%', 'revenue growth'], ['50K+', 'US customers'], ['3 months', 'to launch']],
    href: '/global'
  },
  {
    n: 'N°03', k: 'OUR BRAND / D2C FASHION', t: 'ThePehnavaah',
    d: 'Our own women’s ethnic wear label — kurtis, kurti sets and sarees handcrafted by Indian artisans. A Shopify build with cash on delivery, nationwide shipping and easy exchanges.',
    chips: ['OWN BRAND', 'SHOPIFY BUILD', 'COD & EXCHANGES'],
    m: [['Live', 'and taking orders'], ['Pan-India', 'shipping built in']],
    img: '/assets/photos/work-ethnic.jpg', href: '/services',
    live: 'https://www.thepehnavaah.com/', insta: 'https://www.instagram.com/thepehnavaah'
  },
  {
    n: 'N°04', k: 'OUR BRAND / GIFTING', t: 'Dilora',
    d: 'Our own demi-fine jewellery and gifting brand — necklaces, bangles, jhumkas and curated gift boxes, with signature gift packaging, shop-by-budget browsing and a WhatsApp gifting stylist.',
    chips: ['OWN BRAND', 'SHOPIFY BUILD', 'GIFT PACKAGING'],
    m: [['Live', 'and taking orders'], ['7-day', 'returns built in']],
    img: '/assets/photos/work-jewellery.jpg', href: '/services',
    live: 'https://dilora.store/', insta: 'https://www.instagram.com/dilora_gifts'
  },
  {
    n: 'N°05', k: 'OUR BRAND / E-COMMERCE', t: 'CartsHive',
    d: 'Our own multi-category store for everyday lifestyle and pet products, with cash on delivery across India, bundle offers and fast dispatch.',
    chips: ['OWN BRAND', 'SHOPIFY BUILD', 'COD PAN-INDIA'],
    m: [['Live', 'and taking orders'], ['Pan-India', 'cash on delivery']],
    img: '/assets/photos/work-pet.jpg', href: '/services',
    live: 'https://cartshive.com/', insta: 'https://www.instagram.com/cartshive'
  },
  {
    n: 'N°06', k: 'URL SHORTENER', t: 'Link shortening platform',
    d: 'Link shortening with custom expiry, password protection, a personal dashboard and an API for developers. Built and run in-house; the product name is withheld for confidentiality.',
    chips: ['OWN PRODUCT', 'NEXT.JS', 'API'],
    href: '/products'
  },
  {
    n: 'N°07', k: 'AI SEARCH', t: 'AI search visibility platform',
    d: 'Scores how often ChatGPT, Gemini and other AI engines recommend a brand, and closes the gaps with AI-optimized content. Name withheld for confidentiality.',
    chips: ['OWN PRODUCT', 'NEXT.JS', 'MOTION'],
    href: '/products'
  },
  {
    n: 'N°08', k: 'OUR BRAND / HOSPITALITY', t: 'Salty’s Seafood',
    d: 'Ordering site for Salty’s Seafood, our own takeaway brand — live menu, call-to-order flow and an identity built from scratch.',
    chips: ['OWN BRAND', 'LIVE MENU', 'WEB BUILD'],
    img: '/assets/photos/work-seafood.jpg', href: '/services',
    live: 'https://saltysseafood.com/'
  },
  {
    n: 'N°09', k: 'E-COMMERCE', t: 'Shopify apps and stores',
    d: 'Custom Shopify apps and stores with multi-currency checkout and international shipping for brands selling abroad.',
    chips: ['SHOPIFY', 'MULTI-CURRENCY', 'GLOBAL-E'],
    img: '/assets/photos/shopify.jpg', href: '/services'
  }
];

/* Scroll-parallax screenshot inside a 3D tilt card; live products open their
   real sites in a new tab. Wide frames match the screenshots' real 2.2:1
   ratio and show the WHOLE page — no zoom, or the edges (titles, nav) get
   cropped away. Only the 16/10 photo crops ride the parallax zoom. */
function Shot({ img, alt, live, href, wide }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-2%', '2%']);
  return (
    <div ref={ref} className="case-3d">
      <TiltCard as="a" className={`case-shot${wide ? ' wide' : ''}`}
        href={live || href}
        {...(live ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
        {live && <span className="live-chip"><i className="air-dot" />LIVE</span>}
        <motion.img src={img} alt={alt} loading="lazy" style={wide ? undefined : { y, scale: 1.05 }} />
      </TiltCard>
    </div>
  );
}

/** Reflekt-style editorial case list: numbered mono labels, huge titles,
 *  parallax screenshots, metric blocks and hairline separators. */
export default function CaseStudies() {
  return (
    <section className="cases band tight">
      <div className="wrap">
        {CASES.map((c, i) => (
          <motion.article className={`case ${i % 2 ? 'flip' : ''}`} key={c.n}
            initial={{ opacity: 0, y: 70 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.9, ease: EASE }}>
            <div className="case-copy">
              <span className="case-n">{c.n} / {c.k}</span>
              <h3>{c.t}</h3>
              <p>{c.d}</p>
              <div className="case-chips">
                {c.chips.map((ch) => <i key={ch}>{ch}</i>)}
              </div>
              {c.m && (
                <div className="metrics">
                  {c.m.map(([a, b]) => <div key={b}><b>{a}</b><span>{b}</span></div>)}
                </div>
              )}
              <div className="case-links">
                {c.live
                  ? <a className="rail-open" href={c.live} target="_blank" rel="noopener noreferrer">VISIT LIVE SITE <i>↗</i></a>
                  : <Link className="rail-open" href={c.href}>OPEN CASE <i>→</i></Link>}
                {c.insta && <a className="rail-open" href={c.insta} target="_blank" rel="noopener noreferrer">INSTAGRAM <i>↗</i></a>}
              </div>
            </div>
            {c.img
              ? <Shot img={c.img} alt={c.t} live={c.live} href={c.href} wide={c.img.includes('/previews/')} />
              : (
                <div className="case-shot case-type" aria-hidden="true">
                  <span>US<i>.</i></span>
                </div>
              )}
          </motion.article>
        ))}
      </div>
    </section>
  );
}
