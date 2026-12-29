import crypto from 'crypto';

/* Stateless signed tokens for the private client portfolio ("the vault").
 * Nothing is stored server-side: the approve link and the viewer link each
 * carry their own HMAC-signed payload, so a redeploy never invalidates flows
 * mid-flight. VAULT_SECRET must be set in production (falls back to SMTP_PASS
 * so a fresh deployment is never silently unsigned). */

const SECRET = () => process.env.VAULT_SECRET || process.env.SMTP_PASS || 'dev-only-secret';

export function sign(payload) {
  const body = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const mac = crypto.createHmac('sha256', SECRET()).update(body).digest('base64url');
  return `${body}.${mac}`;
}

export function verify(token) {
  try {
    const [body, mac] = String(token || '').split('.');
    if (!body || !mac) return null;
    const expect = crypto.createHmac('sha256', SECRET()).update(body).digest();
    const got = Buffer.from(mac, 'base64url');
    if (expect.length !== got.length || !crypto.timingSafeEqual(expect, got)) return null;
    const p = JSON.parse(Buffer.from(body, 'base64url').toString());
    if (p.exp && Date.now() > p.exp) return null;
    return p;
  } catch {
    return null;
  }
}
