'use client';
import { useState } from 'react';
import Reveal from './Reveal';
import { SITE } from '@/data/site';

const EMPTY = { name: '', email: '', phone: '', company: '', service: 'Web app development', message: '', website: '' };

export default function Contact() {
  const [msg, setMsg] = useState({ text: '', ok: null });
  const [busy, setBusy] = useState(false);
  const [form, setForm] = useState(EMPTY);

  function set(k) {
    return (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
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
        body: JSON.stringify({ ...form, kind: 'inquiry' })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'failed');
      setMsg({ text: 'Thanks — that reached us. We reply within one working day.', ok: true });
      setForm(EMPTY);
    } catch (err) {
      setMsg({ text: err.message === 'failed' ? `Something went wrong. Please email ${SITE.contact.email}.` : err.message, ok: false });
    } finally {
      setBusy(false);
    }
  }

  return (
    <section id="contact" className="band contact accent">
      <div className="section-blob navy" style={{ width: 280, height: 280, top: -60, right: -60 }} aria-hidden="true" />
      <div className="wrap contact-in">
        <Reveal>
          <h2>Tell us what you want to build.</h2>
          <p className="lede">We reply within 24 hours on working days.</p>
          <ul className="info">
            <li><span>Email</span><a href={`mailto:${SITE.contact.email}`}>{SITE.contact.email}</a></li>
            <li><span>Phone</span><a href={`tel:${SITE.contact.phoneHref}`}>{SITE.contact.phone}</a></li>
            <li><span>Hours (IST)</span>{SITE.contact.hours}</li>
            <li><span>Office</span>{SITE.contact.address}</li>
          </ul>
        </Reveal>
        <Reveal as="form" className="form" onSubmit={onSubmit} noValidate>
          <div className="row2">
            <label>Full name<input value={form.name} onChange={set('name')} required autoComplete="name" /></label>
            <label>Email<input value={form.email} onChange={set('email')} type="email" required autoComplete="email" /></label>
          </div>
          <div className="row2">
            <label>Phone<input value={form.phone} onChange={set('phone')} type="tel" autoComplete="tel" /></label>
            <label>Company<input value={form.company} onChange={set('company')} autoComplete="organization" /></label>
          </div>
          <label>What do you need?
            <select value={form.service} onChange={set('service')}>
              <option>Web app development</option>
              <option>CRM tool</option>
              <option>PMS for hotels or hospitals</option>
              <option>Shopify app or store</option>
              <option>iOS or Android app</option>
              <option>SEO and digital marketing</option>
              <option>Affiliate program</option>
              <option>Global expansion</option>
              <option>Something else</option>
            </select>
          </label>
          <label>Project details<textarea value={form.message} onChange={set('message')} rows={4} /></label>
          <label className="hp" aria-hidden="true">Leave this empty
            <input value={form.website} onChange={set('website')} tabIndex={-1} autoComplete="off" />
          </label>
          <button className="btn" type="submit" disabled={busy}>{busy ? 'Sending…' : 'Send inquiry'}</button>
          <p className={`form-msg ${msg.ok === true ? 'ok' : msg.ok === false ? 'err' : ''}`} role="status">{msg.text}</p>
        </Reveal>
      </div>
    </section>
  );
}
