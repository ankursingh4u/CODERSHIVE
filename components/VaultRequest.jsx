'use client';
import { useState } from 'react';
import Reveal from './Reveal';
import { SITE } from '@/data/site';

const EMPTY = { name: '', company: '', email: '', phone: '', note: '', website: '' };

/** Request-access form for the private client portfolio. Mirrors the contact
 *  form's behaviour, including the honeypot field. */
export default function VaultRequest() {
  const [form, setForm] = useState(EMPTY);
  const [msg, setMsg] = useState({ text: '', ok: null });
  const [busy, setBusy] = useState(false);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  async function onSubmit(e) {
    e.preventDefault();
    if (!form.name.trim() || !form.company.trim() || !/^\S+@\S+\.\S+$/.test(form.email)) {
      setMsg({ text: 'Please add your name, company and a valid work email.', ok: false });
      return;
    }
    setBusy(true);
    setMsg({ text: '', ok: null });
    try {
      const res = await fetch('/api/vault', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'failed');
      setMsg({ text: 'Request sent. If it checks out, your private link arrives by email within one working day.', ok: true });
      setForm(EMPTY);
    } catch (err) {
      setMsg({ text: err.message === 'failed' ? `Something went wrong. Please email ${SITE.contact.email}.` : err.message, ok: false });
    } finally {
      setBusy(false);
    }
  }

  return (
    <Reveal as="form" className="form vault-form" onSubmit={onSubmit} noValidate>
      <div className="row2">
        <label>Full name<input value={form.name} onChange={set('name')} required autoComplete="name" /></label>
        <label>Company<input value={form.company} onChange={set('company')} required autoComplete="organization" /></label>
      </div>
      <div className="row2">
        <label>Work email<input value={form.email} onChange={set('email')} type="email" required autoComplete="email" /></label>
        <label>Phone / WhatsApp<input value={form.phone} onChange={set('phone')} autoComplete="tel" /></label>
      </div>
      <label>What are you looking to build? (optional)
        <textarea value={form.note} onChange={set('note')} rows={3} />
      </label>
      {/* honeypot — humans never see or fill this */}
      <label className="hp" aria-hidden="true" tabIndex={-1}>Website
        <input value={form.website} onChange={set('website')} tabIndex={-1} autoComplete="off" />
      </label>
      <button className="btn" disabled={busy}>{busy ? 'Sending…' : 'Request access'}</button>
      {msg.text && <p className={`form-msg ${msg.ok ? 'ok' : 'err'}`} role="status">{msg.text}</p>}
    </Reveal>
  );
}
