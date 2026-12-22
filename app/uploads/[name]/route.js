import { promises as fs } from 'fs';
import path from 'path';

/* Serves gallery images uploaded through /admin. They live in storage/uploads
 * (a persistent volume in production) rather than public/, because Next only
 * serves public/ files that existed at build time. */

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const UPLOADS = path.join(process.cwd(), 'storage', 'uploads');
const TYPES = { jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp', gif: 'image/gif' };

export async function GET(_request, { params }) {
  const { name } = await params;
  if (!/^[a-z0-9][a-z0-9.-]*$/i.test(name) || name.includes('..')) {
    return new Response('Not found', { status: 404 });
  }
  const type = TYPES[name.split('.').pop().toLowerCase()];
  if (!type) return new Response('Not found', { status: 404 });
  try {
    const buf = await fs.readFile(path.join(UPLOADS, name));
    return new Response(buf, {
      headers: { 'Content-Type': type, 'Cache-Control': 'public, max-age=31536000, immutable' }
    });
  } catch {
    return new Response('Not found', { status: 404 });
  }
}
