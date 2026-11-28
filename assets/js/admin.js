/* Atelier Corium — Client-Friendly Bilingual CMS Admin Panel (/admin)
   Works seamlessly against Cloudflare Pages Functions + D1 AND gracefully in local preview mode */
(function () {
  const esc = window.AtelierUI.esc;
  const showToast = window.AtelierUI.showToast;
  const EMOJIS = ['👜', '🪡', '🧵', '✨', '🤎', '🌿', '🍷', '🖤', '💛', '☀️', '🎁', '☕', '📜', '📍'];

  let state = {
    mode: 'local', // 'd1' or 'local'
    authenticated: false,
    activeTab: 'dashboard',
    data: null,
    inquiries: [],
    editingProductId: null,
    editingPostId: null
  };

  async function apiReq(url, options = {}) {
    const res = await fetch(url, {
      headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
      ...options
    });
    const ct = res.headers.get('content-type') || '';
    const json = ct.includes('application/json') ? await res.json() : {};
    if (!res.ok) throw new Error(json.error || `HTTP ${res.status}`);
    return json;
  }

  async function detectModeAndAuth() {
    try {
      const res = await fetch('/api/auth', { headers: { Accept: 'application/json' } });
      if (res.ok && (res.headers.get('content-type') || '').includes('application/json')) {
        const j = await res.json();
        if (j.mode !== 'no-db') {
          state.mode = 'd1';
          state.authenticated = Boolean(j.authenticated);
          return;
        }
      }
    } catch (_) {}
    state.mode = 'local';
    state.authenticated = sessionStorage.getItem('atelier_local_admin') === '1';
  }

  async function loadAllData() {
    state.data = await window.AtelierAPI.fetchContent(true);
    if (state.mode === 'd1') {
      try {
        const res = await apiReq('/api/inquiries');
        state.inquiries = res.inquiries || [];
      } catch (_) {
        state.inquiries = [];
      }
    } else {
      try {
        state.inquiries = JSON.parse(localStorage.getItem(window.AtelierAPI.LOCAL_INQUIRIES_KEY) || '[]');
      } catch (_) {
        state.inquiries = [];
      }
    }
  }

  function renderLogin() {
    const root = document.getElementById('admin-root');
    root.innerHTML = `
      <div class="admin-login-wrap">
        <div class="stitched-card admin-login-card">
          <span class="eyebrow">Atelier Corium · CMS</span>
          <h1>Autentificare Atelier 🪡</h1>
          <p>Administrează fără cod textele site-ului, gențile, articolele de blog, testimonialele și comenzile clienților.</p>
          <p class="admin-mode-badge" style="margin-bottom:18px;">
            ${state.mode === 'd1' ? '☁️ Conectat la Cloudflare D1' : '💻 Mod Previzualizare Locală (D1 pregătit pentru Cloudflare Pages)'}
          </p>

          <form id="login-form">
            <div class="form-field">
              <label for="u-name">Utilizator</label>
              <input id="u-name" name="username" type="text" value="admin" required />
            </div>
            <div class="form-field">
              <label for="u-pass">Parolă</label>
              <input id="u-pass" name="password" type="password" value="" placeholder="Parola de administrare" required />
            </div>
            ${state.mode === 'local' ? `<p style="font-size:0.95rem;color:var(--ink-soft);">Previzualizare locală: <code>admin</code> / <code>AtelierNeamt2026!</code></p>` : ''}
            <div id="login-err" style="color:#a12626;min-height:22px;margin-bottom:8px;"></div>
            <button type="submit" class="cta-bag" style="width:100%;">
              <span class="cta-clasp" aria-hidden="true"></span>
              <span>Intră în CMS</span>
            </button>
          </form>
          <p style="margin-top:18px;text-align:center;"><a href="/">← Înapoi la site</a></p>
        </div>
      </div>
    `;

    root.querySelector('#login-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const username = e.target.username.value.trim();
      const password = e.target.password.value;
      const errEl = root.querySelector('#login-err');
      errEl.textContent = '';

      if (state.mode === 'd1') {
        try {
          await apiReq('/api/auth', { method: 'POST', body: JSON.stringify({ action: 'login', username, password }) });
          state.authenticated = true;
          await loadAllData();
          renderDashboard();
        } catch (err) {
          errEl.textContent = err.message;
        }
      } else {
        if (username === 'admin' && password === 'AtelierNeamt2026!') {
          sessionStorage.setItem('atelier_local_admin', '1');
          state.authenticated = true;
          await loadAllData();
          renderDashboard();
        } else {
          errEl.textContent = 'Utilizator sau parolă incorectă (folosește admin / AtelierNeamt2026!).';
        }
      }
    });
  }

  function fileToDataUrl(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  function renderDashboard() {
    const root = document.getElementById('admin-root');
    const d = state.data;
    const s = d.settings || {};

    const tabs = [
      { id: 'dashboard', label: '📊 Tablou de Bord' },
      { id: 'settings', label: '🏡 Texte & Setări Site' },
      { id: 'products', label: `👜 Produse (${(d.products || []).length})` },
      { id: 'posts', label: `✍️ Blog (${(d.posts || []).length})` },
      { id: 'testimonials', label: `💬 Testimoniale (${(d.testimonials || []).length})` },
      { id: 'inquiries', label: `💌 Comenzi & Mesaje (${state.inquiries.length})` },
      { id: 'security', label: '🔐 Securitate Cont' }
    ];

    const editingProduct = (d.products || []).find(p => p.id === state.editingProductId) || null;
    const editingPost = (d.posts || []).find(p => p.id === state.editingPostId) || null;

    root.innerHTML = `
      <div class="admin-shell">
        <aside class="admin-sidebar">
          <div class="admin-sidebar__brand">
            <h2 style="color:var(--leather-strap-text);margin:0;">Atelier Corium</h2>
            <small style="color:var(--brass-bright);">CMS Fără Cod · D1 Cloud</small>
          </div>
          ${tabs.map(tb => `
            <button type="button" class="admin-nav-btn ${state.activeTab === tb.id ? 'is-active' : ''}" data-tab="${tb.id}">${tb.label}</button>
          `).join('')}
          <div style="margin-top:auto;padding-top:16px;border-top:1px dashed var(--stitch-light);display:flex;flex-direction:column;gap:8px;">
            <a href="/" class="admin-nav-btn" style="text-decoration:none;">🌐 Vezi site-ul live</a>
            <button type="button" class="admin-nav-btn" id="btn-logout">🚪 Deconectare</button>
          </div>
        </aside>

        <main class="admin-main">
          <div class="admin-topbar">
            <div>
              <h1 style="margin:0;">Panou Administrare Atelier 🪡</h1>
              <span class="admin-mode-badge">${state.mode === 'd1' ? '☁️ Salvare live în Cloudflare D1' : '💻 Salvare locală (browser preview) — gata de conectare D1'}</span>
            </div>
            <button type="button" class="admin-btn" id="admin-theme-btn">🌓 Schimbă Temă Light/Dark</button>
          </div>

          <!-- TAB: DASHBOARD -->
          <section class="admin-panel ${state.activeTab === 'dashboard' ? 'is-active' : ''}">
            <div class="admin-stats">
              <div class="stitched-card admin-stat-card">
                <div class="admin-stat-card__num">${(d.products || []).length}</div>
                <div>Genți în catalog</div>
              </div>
              <div class="stitched-card admin-stat-card">
                <div class="admin-stat-card__num">${(d.posts || []).length}</div>
                <div>Articole de blog</div>
              </div>
              <div class="stitched-card admin-stat-card">
                <div class="admin-stat-card__num">${(d.testimonials || []).length}</div>
                <div>Testimoniale clienți</div>
              </div>
              <div class="stitched-card admin-stat-card">
                <div class="admin-stat-card__num">${state.inquiries.length}</div>
                <div>Comenzi & Mesaje</div>
              </div>
            </div>
            <div class="stitched-card" style="padding:24px;">
              <h2>Bun venit în CMS-ul atelierului! ✨</h2>
              <p>Din meniul din stânga poți schimba toate textele de pe prima pagină (inclusiv motto-ul, cele 3 principii, datele firmei și codul Google Analytics 4), poți adăuga genți noi în pagina <strong>Produse</strong>, poți publica articole noi în <strong>Blog</strong> (cu suport complet pentru emoji-uri) și poți citi cererile trimise din pagina <strong>Contact</strong>.</p>
            </div>
          </section>

          <!-- TAB: SETTINGS -->
          <section class="admin-panel ${state.activeTab === 'settings' ? 'is-active' : ''}">
            <form id="settings-form" class="stitched-card" style="padding:24px;">
              <h2>Texte Site, Acasă, Contact & Google Analytics</h2>
              ${[
                ['brand_name', 'Nume Brand / Atelier'],
                ['brand_tagline', 'Subtitlu Logo'],
                ['hero_motto', 'Motto Prima Pagină (Hero)'],
                ['hero_intro', 'Paragraf Introducere Hero', true],
                ['principle_1_title', 'Principiul 1 — Titlu'],
                ['principle_1_desc', 'Principiul 1 — Descriere'],
                ['principle_2_title', 'Principiul 2 — Titlu'],
                ['principle_2_desc', 'Principiul 2 — Descriere'],
                ['principle_3_title', 'Principiul 3 — Titlu'],
                ['principle_3_desc', 'Principiul 3 — Descriere'],
                ['contact_company', 'Denumire Firmă / PFA'],
                ['contact_cui', 'CUI & Reg. Com.'],
                ['contact_address', 'Adresă Atelier (Neamț)'],
                ['contact_phone', 'Telefon'],
                ['contact_email', 'Email'],
                ['social_facebook', 'Link Facebook'],
                ['social_instagram', 'Link Instagram'],
                ['ga_measurement_id', 'Google Analytics 4 ID (ex: G-XXXXXXXXXX — încărcat GDPR)']
              ].map(([key, label, isLong]) => `
                <div class="form-grid" style="margin-bottom:10px;">
                  <div class="form-field">
                    <label>${esc(label)} (RO)</label>
                    ${isLong
                      ? `<textarea name="${key}__ro" rows="3">${esc(s[key]?.ro || '')}</textarea>`
                      : `<input name="${key}__ro" type="text" value="${esc(s[key]?.ro || '')}" />`}
                  </div>
                  <div class="form-field">
                    <label>${esc(label)} (EN)</label>
                    ${isLong
                      ? `<textarea name="${key}__en" rows="3">${esc(s[key]?.en || '')}</textarea>`
                      : `<input name="${key}__en" type="text" value="${esc(s[key]?.en || '')}" />`}
                  </div>
                </div>
              `).join('')}
              <button type="submit" class="admin-btn admin-btn--primary">💾 Salvează toate setările</button>
            </form>
          </section>

          <!-- TAB: PRODUCTS -->
          <section class="admin-panel ${state.activeTab === 'products' ? 'is-active' : ''}">
            <form id="product-form" class="stitched-card" style="padding:24px;margin-bottom:24px;">
              <h2>${editingProduct ? '✏️ Editează Geanta' : '➕ Adaugă o Geantă Nouă'}</h2>
              <div class="form-grid">
                <div class="form-field"><label>Titlu (RO) *</label><input name="title_ro" required value="${esc(editingProduct?.title_ro || '')}" /></div>
                <div class="form-field"><label>Titlu (EN)</label><input name="title_en" value="${esc(editingProduct?.title_en || '')}" /></div>
              </div>
              <div class="form-grid">
                <div class="form-field"><label>Descriere (RO) *</label><textarea name="description_ro" rows="3" required>${esc(editingProduct?.description_ro || '')}</textarea></div>
                <div class="form-field"><label>Descriere (EN)</label><textarea name="description_en" rows="3">${esc(editingProduct?.description_en || '')}</textarea></div>
              </div>
              <div class="form-grid">
                <div class="form-field"><label>Tip Piele (RO)</label><input name="leather_ro" value="${esc(editingProduct?.leather_ro || 'Piele naturală tăbăcită vegetal')}" /></div>
                <div class="form-field"><label>Tip Piele (EN)</label><input name="leather_en" value="${esc(editingProduct?.leather_en || 'Vegetable-tanned leather')}" /></div>
              </div>
              <div class="form-grid">
                <div class="form-field"><label>Dimensiuni</label><input name="dimensions" value="${esc(editingProduct?.dimensions || '32 × 25 × 11 cm')}" /></div>
                <div class="form-field"><label>Ore lucru manual</label><input name="stitch_hours" value="${esc(editingProduct?.stitch_hours || '15h')}" /></div>
              </div>
              <div class="form-grid">
                <div class="form-field"><label>URL Imagine *</label><input id="prod-img-url" name="image_url" required value="${esc(editingProduct?.image_url || '/assets/images/bag-01.jpg')}" /></div>
                <div class="form-field"><label>Sau încarcă o fotografie din calculator</label><input id="prod-img-file" type="file" accept="image/*" /></div>
              </div>
              <div class="admin-actions">
                <button type="submit" class="admin-btn admin-btn--primary">💾 ${editingProduct ? 'Actualizează Geanta' : 'Publică Geanta'}</button>
                ${editingProduct ? '<button type="button" class="admin-btn" id="cancel-edit-prod">Anulează</button>' : ''}
              </div>
            </form>

            <div class="admin-list">
              ${(d.products || []).map(p => `
                <div class="admin-item-row">
                  <img src="${esc(p.image_url)}" alt="${esc(p.title_ro)}" />
                  <div>
                    <strong>${esc(p.title_ro)}</strong>
                    <div style="font-size:0.95rem;color:var(--ink-soft);">${esc(p.leather_ro)} · ${esc(p.dimensions)}</div>
                  </div>
                  <div class="admin-actions">
                    <button type="button" class="admin-btn" data-edit-prod="${p.id}">✏️ Editează</button>
                    <button type="button" class="admin-btn admin-btn--danger" data-del-prod="${p.id}">🗑️ Șterge</button>
                  </div>
                </div>
              `).join('')}
            </div>
          </section>

          <!-- TAB: BLOG POSTS -->
          <section class="admin-panel ${state.activeTab === 'posts' ? 'is-active' : ''}">
            <form id="post-form" class="stitched-card" style="padding:24px;margin-bottom:24px;">
              <h2>${editingPost ? '✏️ Editează Articolul' : '➕ Publică un Articol Nou pe Blog'}</h2>
              <div class="emoji-bar" aria-label="Inserare emoji în articol">
                ${EMOJIS.map(em => `<button type="button" class="emoji-btn" data-post-emoji="${em}">${em}</button>`).join('')}
              </div>
              <div class="form-grid">
                <div class="form-field"><label>Titlu Articol (RO) *</label><input name="title_ro" required value="${esc(editingPost?.title_ro || '')}" /></div>
                <div class="form-field"><label>Titlu Articol (EN)</label><input name="title_en" value="${esc(editingPost?.title_en || '')}" /></div>
              </div>
              <div class="form-grid">
                <div class="form-field"><label>Autor</label><input name="author" value="${esc(editingPost?.author || 'Elena M.')}" /></div>
                <div class="form-field"><label>Data publicării</label><input name="published_date" type="date" value="${esc(editingPost?.published_date || new Date().toISOString().slice(0, 10))}" /></div>
              </div>
              <div class="form-grid">
                <div class="form-field"><label>Rezumat scurt (RO)</label><textarea name="excerpt_ro" rows="2">${esc(editingPost?.excerpt_ro || '')}</textarea></div>
                <div class="form-field"><label>Rezumat scurt (EN)</label><textarea name="excerpt_en" rows="2">${esc(editingPost?.excerpt_en || '')}</textarea></div>
              </div>
              <div class="form-grid">
                <div class="form-field"><label>Conținut complet (RO) * (folosește ### pentru subtitluri și > pentru citate)</label><textarea id="post-content-ro" name="content_ro" rows="6" required>${esc(editingPost?.content_ro || '')}</textarea></div>
                <div class="form-field"><label>Conținut complet (EN)</label><textarea name="content_en" rows="6">${esc(editingPost?.content_en || '')}</textarea></div>
              </div>
              <div class="form-grid">
                <div class="form-field"><label>URL Imagine Articol</label><input id="post-img-url" name="image_url" value="${esc(editingPost?.image_url || '/assets/images/blog-01.jpg')}" /></div>
                <div class="form-field"><label>Sau încarcă o fotografie</label><input id="post-img-file" type="file" accept="image/*" /></div>
              </div>
              <div class="admin-actions">
                <button type="submit" class="admin-btn admin-btn--primary">💾 ${editingPost ? 'Actualizează Articolul' : 'Publică Articolul'}</button>
                ${editingPost ? '<button type="button" class="admin-btn" id="cancel-edit-post">Anulează</button>' : ''}
              </div>
            </form>

            <div class="admin-list">
              ${(d.posts || []).map(p => `
                <div class="admin-item-row">
                  <img src="${esc(p.image_url)}" alt="${esc(p.title_ro)}" />
                  <div>
                    <strong>${esc(p.title_ro)}</strong>
                    <div style="font-size:0.95rem;color:var(--ink-soft);">✍️ ${esc(p.author)} · 📅 ${esc(p.published_date)}</div>
                  </div>
                  <div class="admin-actions">
                    <button type="button" class="admin-btn" data-edit-post="${p.id}">✏️ Editează</button>
                    <button type="button" class="admin-btn admin-btn--danger" data-del-post="${p.id}">🗑️ Șterge</button>
                  </div>
                </div>
              `).join('')}
            </div>
          </section>

          <!-- TAB: TESTIMONIALS -->
          <section class="admin-panel ${state.activeTab === 'testimonials' ? 'is-active' : ''}">
            <form id="testimonial-form" class="stitched-card" style="padding:24px;margin-bottom:24px;">
              <h2>➕ Adaugă Testimonial Client</h2>
              <div class="form-grid">
                <div class="form-field"><label>Prenume client *</label><input name="first_name" maxlength="60" required placeholder="ex: Laura" /></div>
                <div class="form-field"><label>Model geantă *</label><input name="bag_model" maxlength="120" required placeholder="ex: Pera Aurelia — Cognac" /></div>
              </div>
              <div class="form-field">
                <label>Testimonial (maxim 500 caractere, fără traducere EN) *</label>
                <textarea name="quote_ro" rows="4" maxlength="500" required></textarea>
              </div>
              <div class="form-grid">
                <div class="form-field"><label>URL Fotografie (opțional, 1 imagine)</label><input id="test-img-url" name="image_url" placeholder="/assets/images/bag-01.jpg" /></div>
                <div class="form-field"><label>Sau încarcă o fotografie</label><input id="test-img-file" type="file" accept="image/jpeg,image/png,image/webp" /></div>
              </div>
              <button type="submit" class="admin-btn admin-btn--primary">💾 Adaugă Testimonial</button>
            </form>

            <div class="admin-list">
              ${(d.testimonials || []).map(t => `
                <div class="admin-item-row" style="grid-template-columns:${t.image_url ? '76px ' : ''}1fr auto;">
                  ${t.image_url ? `<img src="${esc(t.image_url)}" alt="${esc(t.bag_model)}" />` : ''}
                  <div>
                    <strong>${esc(t.first_name)}</strong> <span style="color:var(--brass);">· ${esc(t.bag_model)}</span>
                    <p style="margin:4px 0 0;">„${esc(t.quote_ro)}”</p>
                  </div>
                  <button type="button" class="admin-btn admin-btn--danger" data-del-test="${t.id}">🗑️ Șterge</button>
                </div>
              `).join('')}
            </div>
          </section>

          <!-- TAB: INQUIRIES -->
          <section class="admin-panel ${state.activeTab === 'inquiries' ? 'is-active' : ''}">
            <div class="admin-list">
              ${state.inquiries.length === 0
                ? '<div class="stitched-card" style="padding:24px;">Nu există încă mesaje sau cereri de comandă. Testează formularul din pagina <a href="/contact">Contact</a>! 💌</div>'
                : state.inquiries.map(iq => `
                  <div class="stitched-card" style="padding:18px 20px;">
                    <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
                      <strong>${esc(iq.name)} (${esc(iq.email)}) ${iq.phone ? '· ' + esc(iq.phone) : ''}</strong>
                      <span class="admin-mode-badge">Status: ${esc(iq.status || 'nou')} · ${esc(iq.type || 'contact')}</span>
                    </div>
                    ${iq.preferred_leather || iq.preferred_model
                      ? `<div style="font-size:0.95rem;color:var(--brass);margin-bottom:6px;">👜 ${esc(iq.preferred_model || '-')} · 🌿 ${esc(iq.preferred_leather || '-')}</div>`
                      : ''}
                    <p style="margin-bottom:10px;">${esc(iq.message)}</p>
                    <button type="button" class="admin-btn admin-btn--danger" data-del-inq="${iq.id}">🗑️ Șterge</button>
                  </div>
                `).join('')}
            </div>
          </section>

          <!-- TAB: SECURITY -->
          <section class="admin-panel ${state.activeTab === 'security' ? 'is-active' : ''}">
            <form id="pass-form" class="stitched-card" style="padding:24px;max-width:520px;">
              <h2>🔐 Schimbă Parola CMS</h2>
              <div class="form-field"><label>Parola curentă</label><input name="currentPassword" type="password" required /></div>
              <div class="form-field"><label>Parola nouă (minim 8 caractere)</label><input name="newPassword" type="password" minlength="8" required /></div>
              <button type="submit" class="admin-btn admin-btn--primary">Actualizează parola</button>
            </form>
          </section>
        </main>
      </div>
    `;

    /* Bind sidebar tabs */
    root.querySelectorAll('[data-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.activeTab = btn.dataset.tab;
        renderDashboard();
      });
    });

    root.querySelector('#admin-theme-btn').addEventListener('click', () => window.AtelierTheme.toggleTheme());

    root.querySelector('#btn-logout').addEventListener('click', async () => {
      if (state.mode === 'd1') {
        await apiReq('/api/auth', { method: 'POST', body: JSON.stringify({ action: 'logout' }) }).catch(() => {});
      } else {
        sessionStorage.removeItem('atelier_local_admin');
      }
      state.authenticated = false;
      renderLogin();
    });

    /* Settings submit */
    root.querySelector('#settings-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const nextSettings = {};
      for (const [k, v] of fd.entries()) {
        const [key, lang] = k.split('__');
        nextSettings[key] = nextSettings[key] || { ro: '', en: '' };
        nextSettings[key][lang] = String(v);
      }
      if (state.mode === 'd1') {
        await apiReq('/api/settings', { method: 'PUT', body: JSON.stringify({ settings: nextSettings }) });
      } else {
        state.data.settings = { ...state.data.settings, ...nextSettings };
        window.AtelierAPI.saveLocalData(state.data);
      }
      showToast('Setările au fost salvate! ✨');
      await loadAllData();
      renderDashboard();
    });

    /* Image file upload helpers */
    const prodFile = root.querySelector('#prod-img-file');
    if (prodFile) {
      prodFile.addEventListener('change', async () => {
        if (prodFile.files[0]) {
          root.querySelector('#prod-img-url').value = await fileToDataUrl(prodFile.files[0]);
        }
      });
    }
    const postFile = root.querySelector('#post-img-file');
    if (postFile) {
      postFile.addEventListener('change', async () => {
        if (postFile.files[0]) {
          root.querySelector('#post-img-url').value = await fileToDataUrl(postFile.files[0]);
        }
      });
    }

    /* Product submit */
    root.querySelector('#product-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const payload = Object.fromEntries(fd.entries());
      if (state.mode === 'd1') {
        if (state.editingProductId) {
          await apiReq('/api/products', { method: 'PUT', body: JSON.stringify({ ...payload, id: state.editingProductId }) });
        } else {
          await apiReq('/api/products', { method: 'POST', body: JSON.stringify(payload) });
        }
      } else {
        if (state.editingProductId) {
          state.data.products = state.data.products.map(p => p.id === state.editingProductId ? { ...p, ...payload } : p);
        } else {
          state.data.products.unshift({ id: Date.now(), slug: 'prod-' + Date.now(), ...payload });
        }
        window.AtelierAPI.saveLocalData(state.data);
      }
      state.editingProductId = null;
      showToast('Produs salvat cu succes! 👜');
      await loadAllData();
      renderDashboard();
    });

    const cancelProd = root.querySelector('#cancel-edit-prod');
    if (cancelProd) cancelProd.onclick = () => { state.editingProductId = null; renderDashboard(); };

    root.querySelectorAll('[data-edit-prod]').forEach(b => {
      b.onclick = () => { state.editingProductId = Number(b.dataset.editProd); renderDashboard(); window.scrollTo({ top: 0, behavior: 'smooth' }); };
    });

    root.querySelectorAll('[data-del-prod]').forEach(b => {
      b.onclick = async () => {
        const id = Number(b.dataset.delProd);
        if (state.mode === 'd1') await apiReq(`/api/products?id=${id}`, { method: 'DELETE' });
        else { state.data.products = state.data.products.filter(p => p.id !== id); window.AtelierAPI.saveLocalData(state.data); }
        showToast('Produs șters.');
        await loadAllData();
        renderDashboard();
      };
    });

    /* Emoji buttons for blog editor */
    root.querySelectorAll('[data-post-emoji]').forEach(b => {
      b.onclick = () => {
        const ta = root.querySelector('#post-content-ro');
        ta.value += b.dataset.postEmoji;
        ta.focus();
      };
    });

    /* Blog submit */
    root.querySelector('#post-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const payload = Object.fromEntries(fd.entries());
      if (state.mode === 'd1') {
        if (state.editingPostId) {
          await apiReq('/api/posts', { method: 'PUT', body: JSON.stringify({ ...payload, id: state.editingPostId }) });
        } else {
          await apiReq('/api/posts', { method: 'POST', body: JSON.stringify(payload) });
        }
      } else {
        if (state.editingPostId) {
          state.data.posts = state.data.posts.map(p => p.id === state.editingPostId ? { ...p, ...payload } : p);
        } else {
          state.data.posts.unshift({ id: Date.now(), slug: 'post-' + Date.now(), reading_minutes: 4, ...payload });
        }
        window.AtelierAPI.saveLocalData(state.data);
      }
      state.editingPostId = null;
      showToast('Articol salvat! ✍️');
      await loadAllData();
      renderDashboard();
    });

    const cancelPost = root.querySelector('#cancel-edit-post');
    if (cancelPost) cancelPost.onclick = () => { state.editingPostId = null; renderDashboard(); };

    root.querySelectorAll('[data-edit-post]').forEach(b => {
      b.onclick = () => { state.editingPostId = Number(b.dataset.editPost); renderDashboard(); window.scrollTo({ top: 0, behavior: 'smooth' }); };
    });

    root.querySelectorAll('[data-del-post]').forEach(b => {
      b.onclick = async () => {
        const id = Number(b.dataset.delPost);
        if (state.mode === 'd1') await apiReq(`/api/posts?id=${id}`, { method: 'DELETE' });
        else { state.data.posts = state.data.posts.filter(p => p.id !== id); window.AtelierAPI.saveLocalData(state.data); }
        showToast('Articol șters.');
        await loadAllData();
        renderDashboard();
      };
    });

    /* Testimonial image file upload + submit & delete */
    const testFile = root.querySelector('#test-img-file');
    if (testFile) {
      testFile.addEventListener('change', async () => {
        if (testFile.files[0]) {
          root.querySelector('#test-img-url').value = await fileToDataUrl(testFile.files[0]);
        }
      });
    }

    root.querySelector('#testimonial-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const payload = Object.fromEntries(new FormData(e.target).entries());
      if (state.mode === 'd1') await apiReq('/api/testimonials', { method: 'POST', body: JSON.stringify(payload) });
      else {
        state.data.testimonials.unshift({
          id: Date.now(),
          avatar_seed: (payload.first_name || 'A')[0].toUpperCase(),
          quote_en: '',
          ...payload
        });
        window.AtelierAPI.saveLocalData(state.data);
      }
      showToast('Testimonial adăugat! 💬');
      await loadAllData();
      renderDashboard();
    });

    root.querySelectorAll('[data-del-test]').forEach(b => {
      b.onclick = async () => {
        const id = Number(b.dataset.delTest);
        if (state.mode === 'd1') await apiReq(`/api/testimonials?id=${id}`, { method: 'DELETE' });
        else { state.data.testimonials = state.data.testimonials.filter(t => t.id !== id); window.AtelierAPI.saveLocalData(state.data); }
        showToast('Testimonial șters.');
        await loadAllData();
        renderDashboard();
      };
    });

    /* Inquiries delete */
    root.querySelectorAll('[data-del-inq]').forEach(b => {
      b.onclick = async () => {
        const id = Number(b.dataset.delInq);
        if (state.mode === 'd1') await apiReq(`/api/inquiries?id=${id}`, { method: 'DELETE' });
        else {
          state.inquiries = state.inquiries.filter(i => i.id !== id);
          localStorage.setItem(window.AtelierAPI.LOCAL_INQUIRIES_KEY, JSON.stringify(state.inquiries));
        }
        showToast('Mesaj șters.');
        await loadAllData();
        renderDashboard();
      };
    });

    /* Password update */
    root.querySelector('#pass-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const payload = Object.fromEntries(new FormData(e.target).entries());
      if (state.mode === 'd1') {
        try {
          await apiReq('/api/auth', { method: 'POST', body: JSON.stringify({ action: 'change_password', ...payload }) });
          showToast('Parola a fost actualizată în Cloudflare D1! 🔐');
          e.target.reset();
        } catch (err) {
          showToast(err.message);
        }
      } else {
        showToast('Schimbarea parolei se activează automat după conectarea la Cloudflare D1.');
      }
    });
  }

  document.addEventListener('DOMContentLoaded', async () => {
    await detectModeAndAuth();
    if (state.authenticated) {
      await loadAllData();
      renderDashboard();
    } else {
      renderLogin();
    }
  });
})();
