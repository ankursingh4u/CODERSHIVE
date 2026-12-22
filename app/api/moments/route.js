import { promises as fs } from 'fs';
import path from 'path';

/* Gallery CMS backend: list is public, writes need the admin key.
 * Everything lives under /storage (a persistent volume in production):
 * images in storage/uploads — served by app/uploads/[name]/route.js, because
 * Next only serves public/ files that existed at build time — and metadata in
 * storage/moments.json, seeded from data/moments.json on first run.
 * Set ADMIN_KEY in .env.local (falls back to a dev default). */

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const STORE = path.join(process.cwd(), 'storage');
const DATA = path.join(STORE, 'moments.json');
const SEED = path.join(process.cwd(), 'data', 'moments.json');
const UPLOADS = path.join(STORE, 'uploads');
const KEY = process.env.ADMIN_KEY || 'hive-admin-2026';
const EXTS = ['jpg', 'jpeg', 'png', 'webp', 'gif'];

async function readAll() {
  try { return JSON.parse(await fs.readFile(DATA, 'utf8')); }
  catch {
    // fresh volume: fall back to the seed shipped in the repo
    try { return JSON.parse(await fs.readFile(SEED, 'utf8')); } catch { return []; }
  }
}
async function writeAll(list) {
  await fs.mkdir(STORE, { recursive: true });
  await fs.writeFile(DATA, JSON.stringify(list, null, 2));
}
const authed = (req) => req.headers.get('x-admin-key') === KEY;
const newId = () => 'm' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

async function saveImage(file, id) {
  const ext = (file.name.split('.').pop() || 'jpg').toLowerCase().replace(/[^a-z0-9]/g, '');
  if (!EXTS.includes(ext)) throw new Error('Use a jpg, png, webp or gif image.');
  await fs.mkdir(UPLOADS, { recursive: true });
  const rel = `/uploads/${id}.${ext}`;
  await fs.writeFile(path.join(UPLOADS, `${id}.${ext}`), Buffer.from(await file.arrayBuffer()));
  return rel;
}
async function removeImage(img) {
  if (!img?.startsWith('/uploads/')) return; // never touch seeded gallery assets
  try { await fs.unlink(path.join(UPLOADS, path.basename(img))); } catch {}
}

export async function GET() {
  return Response.json(await readAll());
}

export async function POST(request) {
  if (!authed(request)) return Response.json({ error: 'Wrong admin key.' }, { status: 401 });
  const fd = await request.formData();
  const k = String(fd.get('k') || '').trim().slice(0, 80);
  const t = String(fd.get('t') || '').trim().slice(0, 200);
  const file = fd.get('file');
  if (!k || !t || !file || typeof file === 'string') {
    return Response.json({ error: 'Image, title and caption are all required.' }, { status: 400 });
  }
  const id = newId();
  let img;
  try { img = await saveImage(file, id); } catch (e) { return Response.json({ error: e.message }, { status: 400 }); }
  const list = await readAll();
  const entry = { id, img, k, t };
  list.unshift(entry);
  await writeAll(list);
  return Response.json(entry);
}

export async function PUT(request) {
  if (!authed(request)) return Response.json({ error: 'Wrong admin key.' }, { status: 401 });
  const fd = await request.formData();
  const id = String(fd.get('id') || '');
  const list = await readAll();
  const entry = list.find((m) => m.id === id);
  if (!entry) return Response.json({ error: 'Moment not found.' }, { status: 404 });
  const k = String(fd.get('k') || '').trim().slice(0, 80);
  const t = String(fd.get('t') || '').trim().slice(0, 200);
  if (k) entry.k = k;
  if (t) entry.t = t;
  const file = fd.get('file');
  if (file && typeof file !== 'string' && file.size > 0) {
    try {
      await removeImage(entry.img);
      entry.img = await saveImage(file, id + '-' + Date.now().toString(36));
    } catch (e) { return Response.json({ error: e.message }, { status: 400 }); }
  }
  await writeAll(list);
  return Response.json(entry);
}

export async function DELETE(request) {
  if (!authed(request)) return Response.json({ error: 'Wrong admin key.' }, { status: 401 });
  const id = new URL(request.url).searchParams.get('id');
  const list = await readAll();
  const entry = list.find((m) => m.id === id);
  if (!entry) return Response.json({ error: 'Moment not found.' }, { status: 404 });
  await removeImage(entry.img);
  await writeAll(list.filter((m) => m.id !== id));
  return Response.json({ ok: true });
}
