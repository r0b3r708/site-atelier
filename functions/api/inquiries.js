/* /api/inquiries — Public contact/order submission + Admin inbox in Cloudflare D1 */
import { requireAdmin, json } from './_lib/auth-lib.js';

export async function onRequestPost({ request, env }) {
  if (!env || !env.DB) return json({ error: 'D1 not bound' }, 503);
  const b = await request.json().catch(() => ({}));
  const name = String(b.name || '').trim().slice(0, 120);
  const email = String(b.email || '').trim().slice(0, 160);
  const message = String(b.message || '').trim().slice(0, 3000);
  if (!name || !email || !message) {
    return json({ error: 'Numele, emailul și mesajul sunt obligatorii.' }, 400);
  }

  const res = await env.DB.prepare(
    `INSERT INTO inquiries (type, name, email, phone, preferred_leather, preferred_model, message, status)
     VALUES (?, ?, ?, ?, ?, ?, ?, 'nou')`
  ).bind(
    String(b.type || 'contact').slice(0, 32),
    name,
    email,
    String(b.phone || '').slice(0, 40),
    String(b.preferred_leather || '').slice(0, 80),
    String(b.preferred_model || '').slice(0, 120),
    message
  ).run();

  return json({ ok: true, id: res.meta.last_row_id }, 201);
}

export async function onRequestGet({ request, env }) {
  const admin = await requireAdmin(request, env);
  if (!admin) return json({ error: 'Neautorizat' }, 401);
  const { results } = await env.DB.prepare('SELECT * FROM inquiries ORDER BY created_at DESC LIMIT 100').all();
  return json({ inquiries: results || [] });
}

export async function onRequestPut({ request, env }) {
  const admin = await requireAdmin(request, env);
  if (!admin) return json({ error: 'Neautorizat' }, 401);
  const b = await request.json().catch(() => ({}));
  if (!b.id || !b.status) return json({ error: 'Date incomplete.' }, 400);
  await env.DB.prepare('UPDATE inquiries SET status = ? WHERE id = ?').bind(String(b.status).slice(0, 30), Number(b.id)).run();
  return json({ ok: true });
}

export async function onRequestDelete({ request, env }) {
  const admin = await requireAdmin(request, env);
  if (!admin) return json({ error: 'Neautorizat' }, 401);
  const id = Number(new URL(request.url).searchParams.get('id'));
  if (!id) return json({ error: 'ID invalid.' }, 400);
  await env.DB.prepare('DELETE FROM inquiries WHERE id = ?').bind(id).run();
  return json({ ok: true });
}
