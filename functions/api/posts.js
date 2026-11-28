/* /api/posts — CRUD for bilingual Blog articles in Cloudflare D1 */
import { requireAdmin, json } from './_lib/auth-lib.js';

function slugify(text) {
  return String(text || 'articol')
    .toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') + '-' + Date.now().toString(36).slice(-4);
}

export async function onRequestGet({ env }) {
  if (!env || !env.DB) return json({ error: 'D1 not bound' }, 503);
  const { results } = await env.DB.prepare('SELECT * FROM blog_posts WHERE published = 1 ORDER BY published_date DESC, id DESC').all();
  return json({ posts: results || [] });
}

export async function onRequestPost({ request, env }) {
  const admin = await requireAdmin(request, env);
  if (!admin) return json({ error: 'Neautorizat' }, 401);
  const b = await request.json().catch(() => ({}));
  if (!b.title_ro || !b.content_ro) return json({ error: 'Titlul și conținutul sunt obligatorii.' }, 400);

  const slug = b.slug || slugify(b.title_ro);
  const res = await env.DB.prepare(
    `INSERT INTO blog_posts (slug, title_ro, title_en, excerpt_ro, excerpt_en, content_ro, content_en, author, published_date, image_url, reading_minutes, published)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)`
  ).bind(
    slug,
    b.title_ro,
    b.title_en || b.title_ro,
    b.excerpt_ro || b.content_ro.slice(0, 180),
    b.excerpt_en || (b.content_en || b.content_ro).slice(0, 180),
    b.content_ro,
    b.content_en || b.content_ro,
    b.author || 'Elena M.',
    b.published_date || new Date().toISOString().slice(0, 10),
    b.image_url || '/assets/images/blog-01.jpg',
    Number(b.reading_minutes || 4)
  ).run();

  return json({ ok: true, id: res.meta.last_row_id });
}

export async function onRequestPut({ request, env }) {
  const admin = await requireAdmin(request, env);
  if (!admin) return json({ error: 'Neautorizat' }, 401);
  const b = await request.json().catch(() => ({}));
  if (!b.id) return json({ error: 'ID lipsă.' }, 400);

  await env.DB.prepare(
    `UPDATE blog_posts SET
      title_ro = ?, title_en = ?, excerpt_ro = ?, excerpt_en = ?,
      content_ro = ?, content_en = ?, author = ?, published_date = ?,
      image_url = ?, reading_minutes = ?, updated_at = datetime('now')
     WHERE id = ?`
  ).bind(
    b.title_ro, b.title_en || b.title_ro, b.excerpt_ro || '', b.excerpt_en || '',
    b.content_ro || '', b.content_en || b.content_ro || '', b.author || 'Elena M.',
    b.published_date || new Date().toISOString().slice(0, 10),
    b.image_url || '/assets/images/blog-01.jpg', Number(b.reading_minutes || 4), Number(b.id)
  ).run();

  return json({ ok: true });
}

export async function onRequestDelete({ request, env }) {
  const admin = await requireAdmin(request, env);
  if (!admin) return json({ error: 'Neautorizat' }, 401);
  const id = Number(new URL(request.url).searchParams.get('id'));
  if (!id) return json({ error: 'ID invalid.' }, 400);
  await env.DB.prepare('DELETE FROM blog_posts WHERE id = ?').bind(id).run();
  return json({ ok: true });
}
