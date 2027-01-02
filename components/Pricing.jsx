'use client';
import { useMemo, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import Reveal from './Reveal';
import { SITE } from '@/data/site';

const EASE = [0.65, 0, 0.15, 1];
const inr = (n) => '₹' + n.toLocaleString('en-IN');

/* The three packages. Copy mirrors the approved pricing sheet word for word. */
const PLANS = [
  {
    name: 'Basic Starter', price: 2999, per: 'one-time', setup: 0,
    who: 'For shops and new businesses that need customers to find them on Google and Instagram.',
    f: [
      '1-page mobile-friendly website with your services, photos, location and contact details',
      'Free .in domain for the first year',
      'Google Business Profile setup and help with verification',
      'Instagram account setup with a clear bio'
    ],
    cta: 'Choose Basic'
  },
  {
    name: 'Smart Growth', price: 5999, per: '/ month', setup: 2999, hot: true,
    who: 'For clinics, restaurants, boutiques and coaching institutes that want regular posting and enquiries.',
    f: [
      '3-page website with a WhatsApp button',
      'Free .in or .com domain for the first year',
      'Full Google profile optimization, plus 2 updates a month',
      '8 custom Instagram posts and 2 basic reels a month',
      '1 Meta boost or lead campaign a month, set up and run for you',
      'Editing for up to 10 of your own photos a month'
    ],
    cta: 'Choose Smart Growth'
  },
  {
    name: 'Complete Combo', price: 9999, per: '/ month', setup: 3999,
    who: 'For jewellers, hotels, builders and growing brands that want everything handled in one place.',
    f: [
      '5-page mobile-friendly website with a lead form',
      'Free .in or .com domain for the first year',
      'Google profile optimization, weekly updates and review replies',
      '10 posts and 4 reels a month, with a hashtag strategy',
      '2 Meta ad campaigns a month, set up and run for you',
      '1 professional DSLR shoot every 3 months: 2 hours, 10 edited photos and 2 reel clips'
    ],
    cta: 'Choose Complete Combo'
  }
];

const INCLUDES = [
  ['Website and domain', 'We design and build a website that works well on phones, add your text and photos, and connect your domain. The first year of the domain is on us.'],
  ['Google Business Profile', 'This is the listing people see on Google Search and Maps. We set up your category, hours, photos and services, then keep it fresh with updates. Google makes the final decision on verification.'],
  ['Instagram posts and reels', 'We plan, design and caption your content to match your business. You approve it before it goes live, with up to 2 rounds of changes per post.'],
  ['Meta ads', 'We set up and run your Facebook and Instagram campaigns, choose the audience and watch the results. You pay your ad budget directly to Meta, so you always see what is spent.'],
  ['Photoshoot and video', 'A 2-hour DSLR shoot at your location gives you 10 edited photos and 2 reel clips. Travel outside the city is charged separately.'],
  ['Photo editing', 'Already have photos? Send them over and we will correct the light, colour and background so they are ready to post.']
];

const FAQ = [
  ['How do payments work?', 'Setup and one-time work are paid before we begin. Monthly plans are paid in advance each month.'],
  ['Is there a minimum period?', 'Yes, 3 months for every monthly plan. Basic Starter is a single payment with no monthly commitment.'],
  ['What costs extra?', 'Your ad budget, domain renewal from the second year, and any posts, reels, pages or shoots beyond your plan. We confirm the price with you first.'],
  ['Can I change my plan later?', 'Yes. After the first 3 months you can upgrade, reduce or change your plan from the next month.'],
  ['Do you guarantee followers or sales?', 'No. Results depend on your offer, location and ad budget. We commit to delivering the work in your plan.']
];

/* per-unit rates for the build-your-own calculator */
const RATE = { post: 299, reel: 599, meta: 999, edit: 499, gup: 299, page1: 1999, page: 999, dslr: 3999, gbp: 599, ig: 299 };
const MGMT = 699;       // account management, included in the monthly price

function Stepper({ label, sub, value, onChange }) {
  return (
    <div className="pr-row">
      <div><b>{label}</b><span>{sub}</span></div>
      <div className="pr-step">
        <button type="button" aria-label={`Fewer ${label}`} onClick={() => onChange(Math.max(0, value - 1))}>−</button>
        <em>{value}</em>
        <button type="button" aria-label={`More ${label}`} onClick={() => onChange(value + 1)}>+</button>
      </div>
    </div>
  );
}

export default function Pricing() {
  const [posts, setPosts] = useState(4);
  const [reels, setReels] = useState(2);
  const [meta, setMeta] = useState(0);
  const [edits, setEdits] = useState(0);
  const [gup, setGup] = useState(1);        // 0 = none, 1 = 2 updates a month
  const [pages, setPages] = useState(0);
  const [dslr, setDslr] = useState(0);
  const [gbp, setGbp] = useState(false);
  const [ig, setIg] = useState(false);
  const [copied, setCopied] = useState(false);

  const q = useMemo(() => {
    const items = posts * RATE.post + reels * RATE.reel + meta * RATE.meta + edits * RATE.edit + (gup ? RATE.gup : 0);
    // no minimum: someone with a website already may only need a campaign run
    const monthly = items > 0 ? items + MGMT : 0;
    const once = (pages > 0 ? RATE.page1 + (pages - 1) * RATE.page : 0) + dslr * RATE.dslr + (gbp ? RATE.gbp : 0) + (ig ? RATE.ig : 0);
    return { monthly, once, first: monthly + once };
  }, [posts, reels, meta, edits, gup, pages, dslr, gbp, ig]);

  const quoteText = useMemo(() => {
    const l = ['My CodersHive plan:'];
    if (posts) l.push(`- ${posts} Instagram posts a month`);
    if (reels) l.push(`- ${reels} reels a month`);
    if (meta) l.push(`- ${meta} Meta ad campaigns a month`);
    if (edits) l.push(`- ${edits} photo-editing sets a month`);
    if (gup) l.push('- 2 Google profile updates a month');
    if (pages) l.push(`- ${pages}-page website`);
    if (dslr) l.push(`- ${dslr} DSLR shoots`);
    if (gbp) l.push('- Google Business Profile setup');
    if (ig) l.push('- Instagram setup');
    l.push(`Monthly: ${inr(q.monthly)} | One-time: ${inr(q.once)} | First payment: ${inr(q.first)}`);
    return l.join('\n');
  }, [posts, reels, meta, edits, gup, pages, dslr, gbp, ig, q]);

  const wa = `https://wa.me/${SITE.grow.whatsapp.number}?text=${encodeURIComponent(quoteText)}`;

  async function copyQuote() {
    try { await navigator.clipboard.writeText(quoteText); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { }
  }

  function clearAll() {
    setPosts(0); setReels(0); setMeta(0); setEdits(0); setGup(0);
    setPages(0); setDslr(0); setGbp(false); setIg(false);
  }

  return (
    <>
      {/* ---------- the three packages ---------- */}
      <section className="band tight">
        <div className="wrap">
          <div className="pr-plans">
            {PLANS.map((p, i) => (
              <Reveal as="article" className={`pr-plan${p.hot ? ' hot' : ''}`} key={p.name} delay={i * 0.08}>
                {p.hot && <span className="pr-flag">Recommended for most businesses</span>}
                <h3>{p.name}</h3>
                <p className="pr-price"><b>{inr(p.price)}</b><span>{p.per}</span></p>
                {p.setup > 0 && <p className="pr-setup">+ {inr(p.setup)} one-time setup</p>}
                <p className="pr-who">{p.who}</p>
                <ul>{p.f.map((f) => <li key={f}>{f}</li>)}</ul>
                <a className={`btn${p.hot ? '' : ' ghost'}`}
                  href={`https://wa.me/${SITE.grow.whatsapp.number}?text=${encodeURIComponent(`Hi CodersHive! I want the ${p.name} plan (${inr(p.price)} ${p.per}${p.setup ? ` + ${inr(p.setup)} setup` : ''}).`)}`}
                  target="_blank" rel="noopener noreferrer">{p.cta}</a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- build your own plan ---------- */}
      <section className="band" id="calculator">
        <div className="wrap">
          <div className="head">
            <span className="tag">Build your own plan</span>
            <h2>Pick only what you need.</h2>
            <p>Your price updates as you choose.</p>
          </div>
          <div className="pr-calc">
            <div className="pr-items">
              <p className="pr-group">Every month</p>
              <Stepper label="Instagram posts" sub={`${inr(RATE.post)} each`} value={posts} onChange={setPosts} />
              <Stepper label="Reels" sub={`${inr(RATE.reel)} each`} value={reels} onChange={setReels} />
              <Stepper label="Meta ad campaigns" sub={`${inr(RATE.meta)} each, ad budget extra`} value={meta} onChange={setMeta} />
              <Stepper label="Photo editing" sub={`${inr(RATE.edit)} per set of 10 photos`} value={edits} onChange={setEdits} />
              <div className="pr-row">
                <div><b>Google profile updates</b><span>Keeps your listing active</span></div>
                <select value={gup} onChange={(e) => setGup(Number(e.target.value))} aria-label="Google profile updates">
                  <option value={0}>None</option>
                  <option value={1}>2 a month, {inr(RATE.gup)}</option>
                </select>
              </div>

              <p className="pr-group">One time</p>
              <Stepper label="Website pages" sub={`First page ${inr(RATE.page1)} with .in domain, then ${inr(RATE.page)} each`} value={pages} onChange={setPages} />
              <Stepper label="DSLR shoots" sub={`${inr(RATE.dslr)} each, 10 photos + 2 clips`} value={dslr} onChange={setDslr} />
              <label className="pr-row pr-check">
                <div><b>Google Business Profile setup</b><span>{inr(RATE.gbp)}</span></div>
                <input type="checkbox" checked={gbp} onChange={(e) => setGbp(e.target.checked)} />
              </label>
              <label className="pr-row pr-check">
                <div><b>Instagram setup</b><span>Account and bio, {inr(RATE.ig)}</span></div>
                <input type="checkbox" checked={ig} onChange={(e) => setIg(e.target.checked)} />
              </label>

              <button type="button" className="btn ghost small" onClick={clearAll}>Clear all</button>
            </div>

            <motion.aside className="pr-sum" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.7, ease: EASE }}>
              <span className="tag">Your monthly price</span>
              <b className="pr-total">{inr(q.monthly)}</b>
              <div className="pr-line"><span>One-time work</span><em>{inr(q.once)}</em></div>
              <div className="pr-line strong"><span>First payment</span><em>{inr(q.first)}</em></div>
              <a className="btn" href={wa} target="_blank" rel="noopener noreferrer">Send my plan on WhatsApp</a>
              <button type="button" className="btn ghost" onClick={copyQuote}>{copied ? 'Copied ✓' : 'Copy my quote'}</button>
              <p className="pr-note">Account management ({inr(MGMT)} a month) is included in the monthly price.
                Already have a website? Pick only the marketing you need — there is no minimum.
                Monthly plans run for at least 3 months. Ad budget is extra.</p>
            </motion.aside>
          </div>
        </div>
      </section>

      {/* ---------- what each service includes (dark band) ---------- */}
      <section className="pr-inc">
        <div className="wrap">
          <div className="head">
            <h2>What each service includes</h2>
          </div>
          <div className="pr-inc-grid">
            {INCLUDES.map(([t, d], i) => (
              <Reveal as="div" key={t} delay={(i % 2) * 0.08}>
                <h3>{t}</h3>
                <p>{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- good to know ---------- */}
      <section className="band">
        <div className="wrap">
          <div className="head">
            <span className="tag">Good to know before you start</span>
            <h2>The fine print, in plain words.</h2>
          </div>
          <div className="gfaq">
            {FAQ.map(([question, a]) => (
              <details key={question}>
                <summary>{question}<i>+</i></summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
          <p className="note">Want something bigger — a web app, CRM, PMS or a global launch?{' '}
            <Link href="/contact">Book a call</Link> and we will scope it properly.</p>
        </div>
      </section>
    </>
  );
}
