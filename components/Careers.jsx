'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import MaskText from './MaskText';
import Reveal from './Reveal';
import Counter from './Counter';
import { SITE } from '@/data/site';

const EASE = [0.65, 0, 0.15, 1];

const CSTATS = [
  { n: 3, suf: '', label: 'Open roles' },
  { n: 6, suf: '', label: 'Month program' },
  { n: 100, suf: '%', label: 'Paid, from day one' },
  { n: 3, suf: '', label: 'Month stipend review' }
];
const EMPTY = { name: '', email: '', phone: '', role: '', message: '', website: '' };

export default function Careers() {
  const [form, setForm] = useState(EMPTY);
  const [msg, setMsg] = useState({ text: '', ok: null });
  const [busy, setBusy] = useState(false);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  function apply(roleTitle) {
    setForm((f) => ({ ...f, role: roleTitle }));
    const el = document.querySelector('#apply');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  async function onSubmit(e) {
    e.preventDefault();
    if (!form.name.trim() || !/^\S+@\S+\.\S+$/.test(form.email)) {
      setMsg({ text: 'Please add your name and a valid email.', ok: false });
      return;
    }
    setBusy(true);
    setMsg({ text: '', ok: null });
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, kind: 'application' })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'failed');
      setMsg({ text: 'Application sent. We read every one and reply within a week.', ok: true });
      setForm(EMPTY);
    } catch (err) {
      setMsg({ text: err.message === 'failed' ? `Something went wrong. Please email ${SITE.contact.email}.` : err.message, ok: false });
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <section className="band">
        <div className="wrap">
          <div className="stats" style={{ marginBottom: 'clamp(60px,9vw,110px)', marginTop: 0 }}>
            {CSTATS.map((s, i) => (
              <Reveal as="div" className="stat" key={s.label} delay={i * 0.08}>
                <Counter n={s.n} pre="" suf={s.suf} />
                <span>{s.label}</span>
              </Reveal>
            ))}
          </div>
          <div className="head">
            <span className="tag">Open roles</span>
            <MaskText as="h2" text="Six-month paid internships, with real projects." />
            <MaskText
              as="p" className="lede" delay={0.16} step={0.012}
              text="Stipend ₹3,000 to ₹5,000 a month with a review after three months. Mentorship from a senior developer, and live client work rather than practice exercises."
            />
          </div>

          <div className="roles">
            {SITE.roles.map((r, i) => (
              <motion.article
                key={r.t}
                className="role"
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: i * 0.08, ease: EASE }}
              >
                <div className="role-main">
                  <span className="case-n">N°0{i + 1} / INTERNSHIP</span>
                  <h3>{r.t}</h3>
                  <p className="role-meta">{r.type} <i /> {r.loc}</p>
                  <p className="role-d">{r.d}</p>
                  <ul className="role-req">
                    {r.req.map((q) => <li key={q}>{q}</li>)}
                  </ul>
                </div>
                <button type="button" className="btn ghost" onClick={() => apply(r.t)}>Apply for this</button>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="band tight" id="apply">
        <div className="wrap apply-wrap">
          <div>
            <h2>Apply</h2>
            <p className="lede">Tell us which role and why you want it. A link to something you have built counts for more than a long CV.</p>
            <ul className="info">
              <li><span>Email</span><a href={`mailto:${SITE.contact.email}`}>{SITE.contact.email}</a></li>
              <li><span>Office</span>{SITE.contact.address}</li>
            </ul>
          </div>

          <form className="form" onSubmit={onSubmit} noValidate>
            <div className="row2">
              <label>Full name<input value={form.name} onChange={set('name')} required autoComplete="name" /></label>
              <label>Email<input value={form.email} onChange={set('email')} type="email" required autoComplete="email" /></label>
            </div>
            <div className="row2">
              <label>Phone<input value={form.phone} onChange={set('phone')} type="tel" autoComplete="tel" /></label>
              <label>Role
                <select value={form.role} onChange={set('role')}>
                  <option value="">Select a role</option>
                  {SITE.roles.map((r) => <option key={r.t}>{r.t}</option>)}
                  <option>Something else</option>
                </select>
              </label>
            </div>
            <label>Why you, and a link to your work
              <textarea value={form.message} onChange={set('message')} rows={5} />
            </label>
            <label className="hp" aria-hidden="true">Leave this empty
              <input value={form.website} onChange={set('website')} tabIndex={-1} autoComplete="off" />
            </label>
            <button className="btn" type="submit" disabled={busy}>{busy ? 'Sending…' : 'Send application'}</button>
            <p className={`form-msg ${msg.ok === true ? 'ok' : msg.ok === false ? 'err' : ''}`} role="status">{msg.text}</p>
          </form>
        </div>
      </section>
    </>
  );
}
