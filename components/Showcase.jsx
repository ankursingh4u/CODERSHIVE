'use client';
import { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const EASE = [0.65, 0, 0.15, 1];

/* The four live brands, shown as Vercel-style deployment cards with real
   screenshots of the running sites (public/assets/previews/*, captured from
   the live URLs). `size: 'full'` spans the grid; 'half' sits two-up. */
const BRANDS = [
  {
    n: 'N°01', k: 'OUR BRAND / D2C FASHION', name: 'ThePehnavaah',
    url: 'https://www.thepehnavaah.com/', host: 'thepehnavaah.com',
    insta: 'https://www.instagram.com/thepehnavaah',
    img: '/assets/previews/pehnavaah.jpg', size: 'full',
    d: 'Our women’s ethnic wear label — kurtis, kurti sets and sarees handcrafted by Indian artisans. Shopify build with COD, pan-India shipping and easy exchanges.',
    chips: ['SHOPIFY BUILD', 'COD & EXCHANGES', 'PAN-INDIA']
  },
  {
    n: 'N°02', k: 'OUR BRAND / GIFTING', name: 'Dilora',
    url: 'https://dilora.store/', host: 'dilora.store',
    insta: 'https://www.instagram.com/dilora_gifts',
    img: '/assets/previews/dilora.jpg', size: 'half',
    d: 'Demi-fine jewellery and curated gift boxes with signature packaging and a WhatsApp gifting stylist.',
    chips: ['SHOPIFY BUILD', 'GIFT PACKAGING']
  },
  {
    n: 'N°03', k: 'OUR BRAND / E-COMMERCE', name: 'CartsHive',
    url: 'https://cartshive.com/', host: 'cartshive.com',
    insta: 'https://www.instagram.com/cartshive',
    img: '/assets/previews/cartshive.jpg', size: 'half',
    d: 'Multi-category store for lifestyle and pet products — COD across India, bundles and fast dispatch.',
    chips: ['SHOPIFY BUILD', 'COD PAN-INDIA']
  },
  {
    n: 'N°04', k: 'OUR BRAND / HOSPITALITY', name: 'Salty’s Seafood',
    url: 'https://saltysseafood.com/', host: 'saltysseafood.com',
    img: '/assets/previews/saltys.jpg', size: 'full',
    d: 'Ordering site for our own takeaway brand — live menu, call-to-order flow and an identity built from scratch.',
    chips: ['WEB BUILD', 'LIVE MENU', 'CALL TO ORDER']
  }
];

/* Products we run in production. Names withheld for confidentiality, so they
   render as dark launchpad rows instead of preview cards. */
const PRODUCTS = [
  ['01', 'Link shortening platform', 'URL SHORTENER', 'Custom expiry, password protection, personal dashboards and a developer API.'],
  ['02', 'AI search visibility platform', 'AI SEARCH', 'Scores how often ChatGPT and Gemini recommend a brand, and closes the gaps.'],
  ['03', 'News aggregation platform', 'NEWS', 'Curates and ranks the stories worth your attention from sources you trust.'],
  ['04', 'CRM platform', 'CRM', 'Every lead followed from first contact to paid invoice. Runs our own studio.']
];

function BrandCard({ b }) {
  const cardRef = useRef(null);

  /* Zoom-fill reveal: the frame un-clips from a 14% inset while the
     screenshot counter-zooms from 1.18 to 1 — scrubbed by scroll so the card
     "fills" as it enters, then a slow parallax drift while it crosses. */
  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const frame = card.querySelector('.shc-frame');
    const img = card.querySelector('.shc-shot img');

    const ctx = gsap.context(() => {
      gsap.fromTo(frame,
        { clipPath: 'inset(12% 8% 12% 8% round 8px)' },
        { clipPath: 'inset(0% 0% 0% 0% round 8px)', ease: 'none',
          scrollTrigger: { trigger: card, start: 'top 92%', end: 'top 48%', scrub: 0.6 } });
      gsap.fromTo(img, { scale: 1.18 }, { scale: 1.02, ease: 'none',
        scrollTrigger: { trigger: card, start: 'top 92%', end: 'top 32%', scrub: 0.6 } });
      gsap.fromTo(img, { yPercent: -3 }, { yPercent: 3, ease: 'none',
        scrollTrigger: { trigger: card, start: 'top bottom', end: 'bottom top', scrub: true } });
    }, card);
    return () => ctx.revert();
  }, []);

  return (
    <article className={`shc-card ${b.size}`} ref={cardRef}>
      <a className="shc-frame" href={b.url} target="_blank" rel="noopener noreferrer"
        aria-label={`${b.name} — visit the live site`}>
        <span className="shc-bar">
          <i /><i /><i />
          <em className="shc-url">{b.host}</em>
          <b className="shc-live"><span className="air-dot" />LIVE</b>
        </span>
        <span className="shc-shot">
          <Image src={b.img} alt={`${b.name} — live site`} width={1464} height={691} />
        </span>
      </a>
      <motion.div className="shc-cap"
        initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }} transition={{ duration: 0.7, ease: EASE }}>
        <div className="shc-cap-main">
          <span className="shc-n">{b.n} / {b.k}</span>
          <h3>{b.name}</h3>
          <p>{b.d}</p>
          <div className="case-chips">{b.chips.map((c) => <i key={c}>{c}</i>)}</div>
        </div>
        <div className="shc-links">
          <a className="rail-open" href={b.url} target="_blank" rel="noopener noreferrer">VISIT LIVE SITE <i>↗</i></a>
          {b.insta && <a className="rail-open" href={b.insta} target="_blank" rel="noopener noreferrer">INSTAGRAM <i>↗</i></a>}
        </div>
      </motion.div>
    </article>
  );
}

/* Pinned zoom intro: the screen starts as a small tile between two headline
   lines; scrolling splits the headline apart and scales the tile until the
   showreel fills the whole viewport, then the page continues into the cards.
   Everything is scrubbed, so it plays forwards and backwards with the wheel. */
function ZoomIntro() {
  const ziRef = useRef(null);

  useEffect(() => {
    const zi = ziRef.current;
    if (!zi) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const frame = zi.querySelector('.shc-zi-frame');
    const video = zi.querySelector('.shc-zi-frame video');

    const cover = () => {
      const r = frame.getBoundingClientRect();
      const base = r.width / Number(gsap.getProperty(frame, 'scaleX'));
      const baseH = base * 9 / 16;
      return Math.max(innerWidth / base, innerHeight / baseH) * 1.02;
    };

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: zi, start: 'top top', end: '+=220%',
          scrub: 0.5, pin: true, anticipatePin: 1, invalidateOnRefresh: true
        }
      });
      tl.fromTo(frame, { scale: 0.3 }, { scale: 1, duration: 0.45, ease: 'none' }, 0)
        .fromTo(video, { scale: 1.3 }, { scale: 1, duration: 1, ease: 'none' }, 0)
        .to('.shc-zi-line.a', { xPercent: -68, opacity: 0, duration: 0.45, ease: 'none' }, 0.08)
        .to('.shc-zi-line.b', { xPercent: 68, opacity: 0, duration: 0.45, ease: 'none' }, 0.08)
        .to(frame, { scale: cover, borderRadius: 0, duration: 0.4, ease: 'none' }, 0.5)
        .fromTo('.shc-zi-cap', { opacity: 0, y: 48 }, { opacity: 1, y: 0, duration: 0.18, ease: 'none' }, 0.78);
    }, zi);
    return () => ctx.revert();
  }, []);

  return (
    <div className="shc-zi" ref={ziRef}>
      <div className="shc-zi-stage">
        <h2 className="shc-zi-title" aria-label="Talk is cheap. Watch it run.">
          <span className="shc-zi-line a">Talk is cheap<i>.</i></span>
          <span className="shc-zi-line b">Watch it run<i>.</i></span>
        </h2>
        <div className="shc-zi-frame">
          <video src="/assets/video/tech-reel.mp4" autoPlay muted loop playsInline preload="metadata" />
          <span className="shc-zi-hud"><b className="shc-live"><span className="air-dot" />LIVE</b>
            <em>SHOWREEL / THE STACK AT WORK</em></span>
        </div>
        <p className="shc-zi-cap">(CODERSHIVE) FOUR BRANDS, FOUR PRODUCTS — ALL IN PRODUCTION <i>↓</i></p>
      </div>
    </div>
  );
}

export default function Showcase() {
  const secRef = useRef(null);

  /* Layered depth: the giant ghost word drifts slower than the page, and the
     amber rule under the header draws itself as the section arrives. */
  useEffect(() => {
    const sec = secRef.current;
    if (!sec) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo('.shc-ghost', { yPercent: 24 }, { yPercent: -24, ease: 'none',
        scrollTrigger: { trigger: sec, start: 'top bottom', end: 'bottom top', scrub: true } });
      gsap.fromTo('.shc-rule', { scaleX: 0 }, { scaleX: 1, ease: 'none',
        scrollTrigger: { trigger: sec, start: 'top 80%', end: 'top 40%', scrub: 0.5 } });
    }, sec);
    return () => ctx.revert();
  }, []);

  return (
    <section className="shc" id="showcase" ref={secRef}>
      <ZoomIntro />
      <span className="shc-ghost" aria-hidden="true">SHIPPED</span>

      <div className="wrap">
        <div className="shc-head">
          <motion.span className="tag" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.6, ease: EASE }}>
            Work &amp; products
          </motion.span>
          <h2>
            <span className="ph-line"><motion.span initial={{ y: '112%' }} whileInView={{ y: '0%' }}
              viewport={{ once: true }} transition={{ duration: 0.8, ease: EASE }}>
              Real brands. Live right now.</motion.span></span>
          </h2>
          <motion.p className="lede" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.15, ease: EASE }}>
            Not mockups — these are our own brands and products in production.
            Every preview below is a screenshot of the live site. Click through and order something.
          </motion.p>
          <i className="shc-rule" aria-hidden="true" />
        </div>

        <div className="shc-grid">
          {BRANDS.map((b) => <BrandCard b={b} key={b.n} />)}
        </div>
      </div>

      {/* dark band: the software products we run ourselves */}
      <div className="shc-products">
        <div className="wrap">
          <motion.p className="lpad-k" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
            viewport={{ once: true }} transition={{ duration: 0.6 }}>
            (CODERSHIVE) AND THE SOFTWARE WE RUN OURSELVES
          </motion.p>
          {PRODUCTS.map(([n, t, k, d], i) => (
            <motion.div className="lpad-row" key={n}
              initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.7, delay: i * 0.06, ease: EASE }}>
              <span className="lpad-n">{n}</span>
              <h3>{t}</h3>
              <p>{d} <em className="shc-k">{k}</em></p>
              <i>→</i>
            </motion.div>
          ))}
          <motion.div className="shc-foot"
            initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.7, ease: EASE }}>
            <Link className="btn" href="/work">See every project</Link>
            <Link className="btn ghost" href="/products">Product deep-dives</Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
