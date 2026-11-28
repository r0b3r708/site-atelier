/* GET /api/content — Public bilingual site content served from Cloudflare D1 */
import { json } from './_lib/auth-lib.js';

export async function onRequestGet({ env }) {
  if (!env || !env.DB) {
    return json({ error: 'D1 database binding DB is not configured yet.' }, 503);
  }

  try {
    const [settingsRes, productsRes, processRes, postsRes, testimonialsRes] = await Promise.all([
      env.DB.prepare('SELECT key, value_ro, value_en FROM site_settings').all(),
      env.DB.prepare('SELECT * FROM products WHERE active = 1 ORDER BY sort_order ASC, id ASC').all(),
      env.DB.prepare('SELECT * FROM process_steps ORDER BY sort_order ASC, id ASC').all(),
      env.DB.prepare('SELECT * FROM blog_posts WHERE published = 1 ORDER BY published_date DESC, id DESC').all(),
      env.DB.prepare('SELECT * FROM testimonials WHERE active = 1 ORDER BY sort_order ASC, id ASC').all()
    ]);

    const settings = {};
    for (const row of settingsRes.results || []) {
      settings[row.key] = { ro: row.value_ro, en: row.value_en };
    }

    return new Response(JSON.stringify({
      settings,
      products: productsRes.results || [],
      process_steps: processRes.results || [],
      posts: postsRes.results || [],
      testimonials: testimonialsRes.results || []
    }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'public, max-age=60, stale-while-revalidate=300'
      }
    });
  } catch (err) {
    return json({ error: 'Failed to load content from D1', detail: err.message }, 500);
  }
}
