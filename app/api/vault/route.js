import nodemailer from 'nodemailer';
import { SITE } from '@/data/site';
import { sign, verify } from '@/lib/vault';

/* Private client-portfolio access ("the vault").
 *
 * POST  — a visitor requests access. We email the details to
 *         hello@codershive.in with a one-click approve link.
 * GET ?approve=<token> — the owner clicks approve. We mint a 48-hour viewer
 *         token and email the private link to the requester.
 *
 * Everything is stateless: both links carry HMAC-signed payloads (lib/vault).
 * The viewer token carries only a short display name and a masked phone for
 * the on-page watermark — never the full contact details. */

export const runtime = 'nodejs';

const BASE = 'https://codershive.in';
const APPROVE_TTL = 14 * 24 * 3600e3; // owner has 14 days to approve
const VIEW_TTL = 48 * 3600e3;         // viewer link lives 48 hours

const clean = (v, limit) => String(v ?? '').replace(/[\r\n\t]/g, ' ').trim().slice(0, limit);
const escapeHtml = (s) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function transporter() {
  const host = process.env.SMTP_HOST, user = process.env.SMTP_USER, pass = process.env.SMTP_PASS;
  if (!host || !user || !pass) return null;
  const port = Number(process.env.SMTP_PORT || 465);
  return { t: nodemailer.createTransport({ host, port, secure: port === 465, auth: { user, pass } }), user };
}

export async function POST(request) {
  let body;
  try { body = await request.json(); } catch { return Response.json({ error: 'Invalid request.' }, { status: 400 }); }

  if (clean(body.website, 200)) return Response.json({ ok: true }); // honeypot

  const name = clean(body.name, 120);
  const company = clean(body.company, 140);
  const email = clean(body.email, 160);
  const phone = clean(body.phone, 40);
  const note = clean(body.note, 1000);

  if (!name || !company || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ error: 'Please add your name, company and a valid work email.' }, { status: 400 });
  }

  const mail = transporter();
  if (!mail) return Response.json({ error: `Email is not configured. Please write to ${SITE.contact.email}.` }, { status: 503 });

  const approveToken = sign({ k: 'a', n: name, c: company, e: email, p: phone, exp: Date.now() + APPROVE_TTL });
  const approveUrl = `${BASE}/api/vault?approve=${approveToken}`;

  const rows = [['Name', name], ['Company', company], ['Email', email], ['Phone', phone], ['Note', note]].filter(([, v]) => v);
  try {
    await mail.t.sendMail({
      from: `"CodersHive website" <${mail.user}>`,
      to: SITE.contact.email,
      replyTo: email,
      subject: `Portfolio access request — ${company} — ${name}`,
      html: `
        <h2>Portfolio access request</h2>
        <table cellpadding="6" style="border-collapse:collapse">
          ${rows.map(([k, v]) => `<tr><td><strong>${escapeHtml(k)}</strong></td><td>${escapeHtml(v)}</td></tr>`).join('')}
        </table>
        <p>If this looks like a genuine business, approve it and the private link
        (valid 48 hours, watermarked with their name) is emailed to them automatically:</p>
        <p><a href="${approveUrl}" style="display:inline-block;padding:12px 22px;background:#111111;color:#fff;text-decoration:none;border-radius:6px">APPROVE &amp; SEND LINK</a></p>
        <p style="color:#777">If it does not look genuine, just ignore this email. The request expires on its own in 14 days.</p>`
    });
    return Response.json({ ok: true });
  } catch {
    return Response.json({ error: `We could not send that. Please email ${SITE.contact.email} directly.` }, { status: 502 });
  }
}

export async function GET(request) {
  const token = new URL(request.url).searchParams.get('approve');
  const p = verify(token);
  if (!p || p.k !== 'a') {
    return new Response('<h2>This approval link is invalid or has expired.</h2>', { status: 400, headers: { 'Content-Type': 'text/html' } });
  }

  const mail = transporter();
  if (!mail) return new Response('<h2>Email is not configured on this deployment.</h2>', { status: 503, headers: { 'Content-Type': 'text/html' } });

  // Watermark payload: short display name + masked phone only.
  const parts = p.n.split(/\s+/);
  const display = parts.length > 1 ? `${parts[0]} ${parts[parts.length - 1][0]}.` : parts[0];
  const masked = p.p ? `••••${p.p.slice(-4)}` : p.e.split('@')[0].slice(0, 4) + '…';
  const viewToken = sign({ k: 'v', n: display, p: masked, exp: Date.now() + VIEW_TTL });
  const viewUrl = `${BASE}/clients/view?t=${viewToken}`;

  try {
    await mail.t.sendMail({
      from: `"CodersHive" <${mail.user}>`,
      to: p.e,
      subject: 'Your private link to the CodersHive client portfolio',
      html: `
        <p>Hi ${escapeHtml(p.n)},</p>
        <p>Thanks for your interest in working with CodersHive. Here is your private
        link to our named client portfolio:</p>
        <p><a href="${viewUrl}" style="display:inline-block;padding:12px 22px;background:#111111;color:#fff;text-decoration:none;border-radius:6px">OPEN THE PORTFOLIO</a></p>
        <p>The link is personal to you and expires in 48 hours. Please do not forward
        it — every page view is marked with the requester's details.</p>
        <p>— Team CodersHive · ${SITE.contact.email}</p>`
    });
    return new Response(
      `<div style="font-family:sans-serif;max-width:40em;margin:3em auto"><h2>Approved ✓</h2>
       <p>The private portfolio link was emailed to <strong>${escapeHtml(p.n)}</strong> (${escapeHtml(p.e)}, ${escapeHtml(p.c)}).</p>
       <p>It expires in 48 hours and every view carries their name as a watermark.</p></div>`,
      { headers: { 'Content-Type': 'text/html' } }
    );
  } catch {
    return new Response('<h2>Could not send the email. Try the approve link again in a minute.</h2>', { status: 502, headers: { 'Content-Type': 'text/html' } });
  }
}
