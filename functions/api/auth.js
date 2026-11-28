/* /api/auth — Admin CMS Authentication (Login, Session Check, Logout, Password Change) */
import {
  ensureDefaultAdmin,
  verifyPassword,
  hashPassword,
  randomToken,
  sha256Hex,
  sessionCookieHeader,
  clearCookieHeader,
  getCookie,
  requireAdmin,
  json
} from './_lib/auth-lib.js';

export async function onRequestGet({ request, env }) {
  if (!env || !env.DB) return json({ authenticated: false, mode: 'no-db' }, 200);
  const admin = await requireAdmin(request, env);
  return json({ authenticated: Boolean(admin), user: admin || null });
}

export async function onRequestPost({ request, env }) {
  if (!env || !env.DB) return json({ error: 'D1 not bound' }, 503);
  const body = await request.json().catch(() => ({}));
  const action = body.action || 'login';

  if (action === 'logout') {
    const token = getCookie(request);
    if (token) {
      const tokenHash = await sha256Hex(token);
      await env.DB.prepare('DELETE FROM admin_sessions WHERE token_hash = ?').bind(tokenHash).run();
    }
    return json({ ok: true }, 200, { 'Set-Cookie': clearCookieHeader() });
  }

  if (action === 'change_password') {
    const admin = await requireAdmin(request, env);
    if (!admin) return json({ error: 'Neautorizat' }, 401);
    const { currentPassword, newPassword } = body;
    if (!newPassword || newPassword.length < 8) {
      return json({ error: 'Parola nouă trebuie să aibă minim 8 caractere.' }, 400);
    }
    const row = await env.DB.prepare('SELECT password_hash, password_salt FROM admin_users WHERE id = ?').bind(admin.id).first();
    const ok = await verifyPassword(currentPassword || '', row.password_hash, row.password_salt);
    if (!ok) return json({ error: 'Parola curentă este incorectă.' }, 400);
    const { hash, salt } = await hashPassword(newPassword);
    await env.DB.prepare('UPDATE admin_users SET password_hash = ?, password_salt = ? WHERE id = ?').bind(hash, salt, admin.id).run();
    return json({ ok: true });
  }

  /* Login */
  await ensureDefaultAdmin(env.DB, env);
  const username = String(body.username || '').trim();
  const password = String(body.password || '');
  if (!username || !password) return json({ error: 'Completează utilizatorul și parola.' }, 400);

  const user = await env.DB.prepare(
    'SELECT id, username, display_name, password_hash, password_salt FROM admin_users WHERE username = ?'
  ).bind(username).first();

  if (!user || !(await verifyPassword(password, user.password_hash, user.password_salt))) {
    return json({ error: 'Date de autentificare incorecte.' }, 401);
  }

  const token = randomToken();
  const tokenHash = await sha256Hex(token);
  await env.DB.prepare(
    `INSERT INTO admin_sessions (token_hash, user_id, expires_at)
     VALUES (?, ?, datetime('now', '+7 days'))`
  ).bind(tokenHash, user.id).run();

  return json(
    { ok: true, user: { id: user.id, username: user.username, display_name: user.display_name } },
    200,
    { 'Set-Cookie': sessionCookieHeader(token) }
  );
}
