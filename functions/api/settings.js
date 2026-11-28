/* PUT /api/settings — Update bilingual site settings in Cloudflare D1 */
import { requireAdmin, json } from './_lib/auth-lib.js';

export async function onRequestPut({ request, env }) {
  const admin = await requireAdmin(request, env);
  if (!admin) return json({ error: 'Neautorizat' }, 401);

  const body = await request.json().catch(() => ({}));
  const entries = Object.entries(body.settings || {});
  if (!entries.length) return json({ error: 'Nu există date de salvat.' }, 400);

  const stmts = entries.map(([key, val]) => {
    const ro = typeof val === 'string' ? val : String(val.ro ?? '');
    const en = typeof val === 'string' ? val : String(val.en ?? ro);
    return env.DB.prepare(
      `INSERT INTO site_settings (key, value_ro, value_en, updated_at)
       VALUES (?, ?, ?, datetime('now'))
       ON CONFLICT(key) DO UPDATE SET value_ro = excluded.value_ro, value_en = excluded.value_en, updated_at = datetime('now')`
    ).bind(key, ro, en);
  });

  await env.DB.batch(stmts);
  return json({ ok: true });
}
