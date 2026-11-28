/* /api/testimonials — Public client & Admin testimonial creation + Admin-only deletion in Cloudflare D1 */
import { requireAdmin, json } from './_lib/auth-lib.js';

function sanitizeImageUrl(raw) {
  const val = String(raw || '').trim();
  if (!val) return '';
  if (val.startsWith('/assets/') && val.length < 300) return val;
  if (/^https:\/\/[^\s"'<>]+$/i.test(val) && val.length < 500) return val;
  if (/^data:image\/(jpeg|jpg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(val) && val.length <= 450000) {
    return val;
  }
  return null;
}

export async function onRequestGet({ env }) {
  if (!env || !env.DB) return json({ error: 'D1 not bound' }, 503);
  const { results } = await env.DB.prepare(
    'SELECT * FROM testimonials WHERE active = 1 ORDER BY id DESC'
  ).all();
  return json({ testimonials: results || [] });
}

export async function onRequestPost({ request, env }) {
  if (!env || !env.DB) return json({ error: 'D1 not bound' }, 503);
  const b = await request.json().catch(() => ({}));

  const firstName = String(b.first_name || '').trim();
  const bagModel = String(b.bag_model || '').trim();
  const quote = String(b.quote_ro || '').trim();

  if (!firstName || firstName.length > 60) {
    return json({ error: 'Prenumele este obligatoriu (maxim 60 caractere).' }, 400);
  }
  if (!bagModel || bagModel.length > 120) {
    return json({ error: 'Modelul genții este obligatoriu (maxim 120 caractere).' }, 400);
  }
  if (!quote || quote.length > 500) {
    return json({ error: 'Testimonialul este obligatoriu și poate avea maxim 500 de caractere.' }, 400);
  }

  const imageUrl = sanitizeImageUrl(b.image_url);
  if (imageUrl === null) {
    return json({ error: 'Imagine invalidă sau prea mare (acceptăm JPG, PNG, WebP).' }, 400);
  }

  const res = await env.DB.prepare(
    `INSERT INTO testimonials (first_name, avatar_seed, quote_ro, quote_en, bag_model, image_url, sort_order)
     VALUES (?, ?, ?, '', ?, ?, 0)`
  ).bind(
    firstName,
    firstName.charAt(0).toUpperCase(),
    quote,
    bagModel,
    imageUrl
  ).run();

  return json({ ok: true, id: res.meta.last_row_id }, 201);
}

export async function onRequestDelete({ request, env }) {
  const admin = await requireAdmin(request, env);
  if (!admin) return json({ error: 'Neautorizat' }, 401);
  const id = Number(new URL(request.url).searchParams.get('id'));
  if (!id) return json({ error: 'ID invalid.' }, 400);
  await env.DB.prepare('DELETE FROM testimonials WHERE id = ?').bind(id).run();
  return json({ ok: true });
}
