'use client';
import { useState } from 'react';
import { SITE } from '@/data/site';

const EMPTY = { name: '', email: '', phone: '', role: '', message: '', website: '' };

/* No roles are listed right now — the page takes open applications only. */
export default function Careers() {
  const [form, setForm] = useState(EMPTY);
  const [msg, setMsg] = useState({ text: '', ok: null });
  const [busy, setBusy] = useState(false);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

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
    <section className="band tight" id="apply">
      <div className="wrap apply-wrap">
        <div>
          <h2>Open application</h2>
          <p className="lede">We are not listing specific roles right now, but we always read applications
            from people who build. Tell us what you are good at and show us something you have made —
            a link to real work counts for more than a long CV.</p>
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
            <label>What kind of work
              <select value={form.role} onChange={set('role')}>
                <option value="">Select an area</option>
                <option>Development</option>
                <option>Marketing & SEO</option>
                <option>Design</option>
                <option>Operations</option>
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
  );
}
