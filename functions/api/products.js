/* /api/products — CRUD for handmade bags in Cloudflare D1 */
import { requireAdmin, json } from './_lib/auth-lib.js';

function slugify(text) {
  return String(text || 'produs')
    .toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') + '-' + Date.now().toString(36).slice(-4);
}

export async function onRequestGet({ env }) {
  if (!env || !env.DB) return json({ error: 'D1 not bound' }, 503);
  const { results } = await env.DB.prepare('SELECT * FROM products WHERE active = 1 ORDER BY sort_order ASC, id ASC').all();
  return json({ products: results || [] });
}

export async function onRequestPost({ request, env }) {
  const admin = await requireAdmin(request, env);
  if (!admin) return json({ error: 'Neautorizat' }, 401);
  const b = await request.json().catch(() => ({}));
  if (!b.title_ro || !b.image_url) return json({ error: 'Titlul și imaginea sunt obligatorii.' }, 400);

  const slug = b.slug || slugify(b.title_ro);
  const res = await env.DB.prepare(
    `INSERT INTO products (slug, title_ro, title_en, description_ro, description_en, leather_ro, leather_en, dimensions, stitch_hours, image_url, image_alt_ro, image_alt_en, featured, sort_order)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  ).bind(
    slug,
    b.title_ro,
    b.title_en || b.title_ro,
    b.description_ro || '',
    b.description_en || b.description_ro || '',
    b.leather_ro || 'Piele naturală tăbăcită vegetal',
    b.leather_en || 'Vegetable-tanned leather',
    b.dimensions || '30 × 24 × 10 cm',
    b.stitch_hours || '14h',
    b.image_url,
    b.image_alt_ro || b.title_ro,
    b.image_alt_en || b.title_en || b.title_ro,
    b.featured ? 1 : 0,
    Number(b.sort_order || 10)
  ).run();

  return json({ ok: true, id: res.meta.last_row_id });
}

export async function onRequestPut({ request, env }) {
  const admin = await requireAdmin(request, env);
  if (!admin) return json({ error: 'Neautorizat' }, 401);
  const b = await request.json().catch(() => ({}));
  if (!b.id) return json({ error: 'Lipsește ID-ul produsului.' }, 400);

  await env.DB.prepare(
    `UPDATE products SET
      title_ro = ?, title_en = ?, description_ro = ?, description_en = ?,
      leather_ro = ?, leather_en = ?, dimensions = ?, stitch_hours = ?,
      image_url = ?, featured = ?, sort_order = ?, updated_at = datetime('now')
     WHERE id = ?`
  ).bind(
    b.title_ro, b.title_en || b.title_ro, b.description_ro || '', b.description_en || b.description_ro || '',
    b.leather_ro || '', b.leather_en || '', b.dimensions || '', b.stitch_hours || '',
    b.image_url, b.featured ? 1 : 0, Number(b.sort_order || 10), Number(b.id)
  ).run();

  return json({ ok: true });
}

export async function onRequestDelete({ request, env }) {
  const admin = await requireAdmin(request, env);
  if (!admin) return json({ error: 'Neautorizat' }, 401);
  const url = new URL(request.url);
  const id = Number(url.searchParams.get('id'));
  if (!id) return json({ error: 'ID invalid.' }, 400);
  await env.DB.prepare('DELETE FROM products WHERE id = ?').bind(id).run();
  return json({ ok: true });
}
