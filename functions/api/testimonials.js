/* /api/testimonials — CRUD for client testimonials in Cloudflare D1 */
import { requireAdmin, json } from './_lib/auth-lib.js';

export async function onRequestPost({ request, env }) {
  const admin = await requireAdmin(request, env);
  if (!admin) return json({ error: 'Neautorizat' }, 401);
  const b = await request.json().catch(() => ({}));
  if (!b.first_name || !b.quote_ro) return json({ error: 'Prenumele și testimonialul sunt obligatorii.' }, 400);

  const res = await env.DB.prepare(
    `INSERT INTO testimonials (first_name, avatar_seed, quote_ro, quote_en, bag_model, sort_order)
     VALUES (?, ?, ?, ?, ?, ?)`
  ).bind(
    b.first_name,
    b.first_name.charAt(0).toUpperCase(),
    b.quote_ro,
    b.quote_en || b.quote_ro,
    b.bag_model || 'Model unicat',
    Number(b.sort_order || 10)
  ).run();

  return json({ ok: true, id: res.meta.last_row_id });
}

export async function onRequestDelete({ request, env }) {
  const admin = await requireAdmin(request, env);
  if (!admin) return json({ error: 'Neautorizat' }, 401);
  const id = Number(new URL(request.url).searchParams.get('id'));
  if (!id) return json({ error: 'ID invalid.' }, 400);
  await env.DB.prepare('DELETE FROM testimonials WHERE id = ?').bind(id).run();
  return json({ ok: true });
}
