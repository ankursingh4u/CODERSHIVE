'use client';
import { useEffect, useRef, useState } from 'react';

/* Hive admin: upload, edit and delete the team gallery ("Moments") cards.
 * Protected by the admin key (ADMIN_KEY in .env.local). */

export default function AdminPage() {
  const [key, setKey] = useState('');
  const [entered, setEntered] = useState(false);
  const [list, setList] = useState([]);
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);
  const [editing, setEditing] = useState(null); // id being edited
  const addForm = useRef(null);

  useEffect(() => {
    const saved = localStorage.getItem('hive-admin-key');
    if (saved) { setKey(saved); setEntered(true); }
    refresh();
  }, []);

  async function refresh() {
    const r = await fetch('/api/moments', { cache: 'no-store' });
    setList(await r.json());
  }

  function enter(e) {
    e.preventDefault();
    if (!key.trim()) return;
    localStorage.setItem('hive-admin-key', key.trim());
    setEntered(true);
  }
  function lock() {
    localStorage.removeItem('hive-admin-key');
    setKey(''); setEntered(false);
  }

  async function send(method, body, query = '') {
    setBusy(true); setMsg('');
    try {
      const r = await fetch('/api/moments' + query, {
        method, headers: { 'x-admin-key': key.trim() }, body
      });
      const data = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(data.error || 'Something went wrong.');
      await refresh();
      return true;
    } catch (e) {
      setMsg(e.message);
      if (/wrong admin key/i.test(e.message)) lock();
      return false;
    } finally { setBusy(false); }
  }

  async function onAdd(e) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    if (await send('POST', fd)) {
      addForm.current?.reset();
      setMsg('Uploaded. It is live on the team page.');
    }
  }

  async function onEdit(e, id) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    fd.set('id', id);
    if (await send('PUT', fd)) { setEditing(null); setMsg('Saved.'); }
  }

  async function onDelete(m) {
    if (!confirm(`Delete "${m.k}"? This cannot be undone.`)) return;
    if (await send('DELETE', null, `?id=${encodeURIComponent(m.id)}`)) setMsg('Deleted.');
  }

  if (!entered) {
    return (
      <main className="admin">
        <div className="wrap admin-gate">
          <span className="tag">Hive admin</span>
          <h1>Enter the admin key.</h1>
          <form onSubmit={enter} className="admin-gate-form">
            <input type="password" value={key} onChange={(e) => setKey(e.target.value)}
              placeholder="Admin key" autoFocus />
            <button className="btn" type="submit">Enter</button>
          </form>
        </div>
      </main>
    );
  }

  return (
    <main className="admin">
      <div className="wrap">
        <div className="admin-head">
          <div>
            <span className="tag">Hive admin</span>
            <h1>Moments gallery</h1>
            <p className="lede">Upload, edit or delete the cards shown on the team page.</p>
          </div>
          <button className="btn ghost small" type="button" onClick={lock}>Lock</button>
        </div>

        <form className="form admin-add" onSubmit={onAdd} ref={addForm}>
          <h3>Add a new moment</h3>
          <div className="row2">
            <label>Title (mono label, e.g. JAN 2027 / TEAM TRIP)
              <input name="k" required maxLength={80} placeholder="JAN 2027 / TEAM TRIP" />
            </label>
            <label>Image
              <input name="file" type="file" accept="image/jpeg,image/png,image/webp,image/gif" required />
            </label>
          </div>
          <label>Caption
            <input name="t" required maxLength={200} placeholder="One line about this moment." />
          </label>
          <button className="btn" disabled={busy} type="submit">{busy ? 'Working…' : 'Upload moment'}</button>
          <p className="form-msg" role="status">{msg}</p>
        </form>

        <div className="moments admin-grid">
          {list.map((m) => (
            <article className="moment" key={m.id}>
              <figure><img src={m.img} alt={m.t} /></figure>
              {editing === m.id ? (
                <form className="admin-edit" onSubmit={(e) => onEdit(e, m.id)}>
                  <input name="k" defaultValue={m.k} maxLength={80} required />
                  <input name="t" defaultValue={m.t} maxLength={200} required />
                  <label className="admin-file">Replace image (optional)
                    <input name="file" type="file" accept="image/jpeg,image/png,image/webp,image/gif" />
                  </label>
                  <div className="admin-row">
                    <button className="btn small" disabled={busy} type="submit">{busy ? 'Saving…' : 'Save'}</button>
                    <button className="btn ghost small" type="button" onClick={() => setEditing(null)}>Cancel</button>
                  </div>
                  {/* errors must be visible HERE, not only in the add form at the top */}
                  {msg && <p className="form-msg err" role="status">{msg}</p>}
                </form>
              ) : (
                <>
                  <em>{m.k}</em>
                  <p>{m.t}</p>
                  <div className="admin-row">
                    <button className="btn ghost small" type="button" onClick={() => setEditing(m.id)}>Edit</button>
                    <button className="btn ghost small admin-del" type="button" onClick={() => onDelete(m)}>Delete</button>
                  </div>
                </>
              )}
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
