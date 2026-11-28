/* Atelier Corium — Shared UI Shell (Leather-Strap Header, Chain Footer, Zippers, Lightbox, Blog Modal) */
(function () {
  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function flagRO() {
    return `<svg viewBox="0 0 3 2" aria-hidden="true"><rect width="1" height="2" fill="#002B7F"/><rect x="1" width="1" height="2" fill="#FCD116"/><rect x="2" width="1" height="2" fill="#CE1126"/></svg>`;
  }

  function flagEN() {
    return `<svg viewBox="0 0 60 36" aria-hidden="true"><clipPath id="gbClip"><rect width="60" height="36"/></clipPath><g clip-path="url(#gbClip)"><rect width="60" height="36" fill="#012169"/><path d="M0,0 L60,36 M60,0 L0,36" stroke="#fff" stroke-width="7"/><path d="M0,0 L60,36 M60,0 L0,36" stroke="#C8102E" stroke-width="4"/><path d="M30,0 V36 M0,18 H60" stroke="#fff" stroke-width="10"/><path d="M30,0 V36 M0,18 H60" stroke="#C8102E" stroke-width="6"/></g></svg>`;
  }

  function miniHandbagSVG() {
    return `
      <svg class="theme-toggle__bag" viewBox="0 0 28 28" aria-hidden="true">
        <path class="bag-handle" d="M9.5 11V8.5C9.5 6 11.5 4.5 14 4.5C16.5 4.5 18.5 6 18.5 8.5V11" stroke-linecap="round"/>
        <rect class="bag-body" x="4.5" y="10.5" width="19" height="13.5" rx="3.5"/>
        <path d="M4.5 15.5 H23.5" stroke="#B0843E" stroke-width="1.1" stroke-dasharray="2.2 2"/>
        <rect class="bag-clasp" x="12" y="13.8" width="4" height="3.2" rx="1"/>
      </svg>`;
  }

  function logoMarkSVG() {
    return `
      <svg width="24" height="24" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <path d="M9.5 10.5V8.2C9.5 5.8 11.4 4.2 14 4.2C16.6 4.2 18.5 5.8 18.5 8.2V10.5" stroke="#EAC47B" stroke-width="1.8" stroke-linecap="round"/>
        <rect x="4.5" y="10.5" width="19" height="13" rx="3" stroke="#FAF3E8" stroke-width="1.7"/>
        <path d="M8 17L14 14L20 17" stroke="#EAC47B" stroke-width="1.4" stroke-dasharray="2 2"/>
        <rect x="12.5" y="14.5" width="3" height="3" rx="1" fill="#EAC47B"/>
      </svg>`;
  }

  function bagCTA(label, href, extraClass = '', attrs = '') {
    if (href) {
      return `<a href="${esc(href)}" class="cta-bag ${extraClass}" ${attrs}><span class="cta-clasp" aria-hidden="true"></span><span>${esc(label)}</span></a>`;
    }
    const hasType = /\btype\s*=/i.test(attrs);
    return `<button ${hasType ? '' : 'type="button"'} class="cta-bag ${extraClass}" ${attrs}><span class="cta-clasp" aria-hidden="true"></span><span>${esc(label)}</span></button>`;
  }

  function neamtMapHTML(extraClass = '') {
    const { t } = window.AtelierI18n;
    return `
      <div class="footer-map ${extraClass}" data-neamt-map>
        <svg class="neamt-svg-map" viewBox="0 0 360 170" role="img" aria-label="Harta Județul Neamț — Piatra-Neamț">
          <rect width="360" height="170" fill="var(--bg-card)"/>
          <!-- Subtle topographic contour lines -->
          <path d="M-10 38 Q75 18 145 48 T310 34 L370 42" fill="none" stroke="var(--border)" stroke-width="1"/>
          <path d="M-10 86 Q90 62 175 94 T370 78" fill="none" stroke="var(--border)" stroke-width="1"/>
          <path d="M-10 132 Q105 112 200 138 T370 124" fill="none" stroke="var(--border)" stroke-width="1"/>
          <!-- Județul Neamț stylized silhouette -->
          <path d="M44 46 L112 24 L218 28 L302 58 L322 108 L266 146 L158 148 L72 126 L36 86 Z"
                fill="var(--bg-elevated)" stroke="var(--brass)" stroke-width="1.6" stroke-dasharray="4 3"/>
          <!-- Râul Bistrița -->
          <path d="M62 42 C108 66, 152 84, 198 102 C232 115, 266 132, 294 156"
                fill="none" stroke="var(--leather-light)" stroke-opacity="0.55" stroke-width="3.2" stroke-linecap="round"/>
          <!-- Road network -->
          <path d="M90 112 L176 92 L248 56" fill="none" stroke="var(--stitch)" stroke-width="1.3" stroke-dasharray="3 3"/>
          <path d="M176 92 L276 112" fill="none" stroke="var(--stitch)" stroke-width="1.3" stroke-dasharray="3 3"/>
          <!-- Neighboring Neamț towns -->
          <rect x="86" y="96" width="6" height="6" rx="2" fill="var(--ink-soft)"/>
          <text x="68" y="92" fill="var(--ink-soft)" font-size="11" font-family="var(--font-main)">Bicaz</text>
          <rect x="216" y="50" width="6" height="6" rx="2" fill="var(--ink-soft)"/>
          <text x="164" y="44" fill="var(--ink-soft)" font-size="11" font-family="var(--font-main)">Târgu Neamț</text>
          <rect x="274" y="109" width="6" height="6" rx="2" fill="var(--ink-soft)"/>
          <text x="284" y="116" fill="var(--ink-soft)" font-size="11" font-family="var(--font-main)">Roman</text>
          <!-- Atelier Pin: Piatra-Neamț -->
          <rect x="164" y="76" width="24" height="24" rx="5" fill="var(--leather)" stroke="var(--brass-bright)" stroke-width="1.8"/>
          <path d="M172 86 V83.5 C172 82 174 81 176 81 C178 81 180 82 180 83.5 V86" fill="none" stroke="#FAF3E8" stroke-width="1.4"/>
          <rect x="170" y="86" width="12" height="9" rx="2" fill="#FAF3E8"/>
          <text x="194" y="92" fill="var(--ink)" font-size="14" font-family="var(--font-main)">Piatra-Neamț</text>
          <text x="194" y="105" fill="var(--brass)" font-size="10.5" font-family="var(--font-main)">Județul Neamț · Atelier</text>
        </svg>
        <span class="footer-map__badge">${esc(t('footer_map_badge'))}</span>
        <button type="button" class="footer-map__live-btn" data-load-live-map aria-label="Încarcă harta interactivă">🗺️ Hartă live</button>
      </div>
    `;
  }

  function bindNeamtMaps(container) {
    (container || document).querySelectorAll('[data-load-live-map]').forEach(btn => {
      btn.addEventListener('click', () => {
        const box = btn.closest('[data-neamt-map]');
        if (!box) return;
        box.innerHTML = `
          <iframe
            title="Harta interactivă Județul Neamț"
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
            src="https://www.openstreetmap.org/export/embed.html?bbox=26.28%2C46.88%2C26.46%2C46.97&amp;layer=mapnik&amp;marker=46.9275%2C26.3708">
          </iframe>
        `;
      });
    });
  }

  function currentPageKey() {
    const p = (location.pathname || '/').toLowerCase();
    if (p.includes('produse')) return 'produse';
    if (p.includes('proces')) return 'proces';
    if (p.includes('blog')) return 'blog';
    if (p.includes('testimoniale')) return 'testimoniale';
    if (p.includes('contact')) return 'contact';
    if (p === '/' || p.endsWith('index.html')) return 'home';
    return '';
  }

  function renderHeader(settings) {
    const mount = document.getElementById('site-header-mount');
    if (!mount) return;
    const { t, getLang, setting } = window.AtelierI18n;
    const lang = getLang();
    const active = currentPageKey();
    const brand = setting(settings, 'brand_name') || 'Atelier Corium';
    const tagline = setting(settings, 'brand_tagline') || 'Ars Corii · Neamț';
    const theme = window.AtelierTheme.getTheme();
    const themeLabel = theme === 'dark' ? t('theme_switch_light') : t('theme_switch_dark');

    const navItems = [
      { key: 'home', href: '/', label: t('nav_home') },
      { key: 'produse', href: '/produse', label: t('nav_products') },
      { key: 'proces', href: '/proces', label: t('nav_process') },
      { key: 'blog', href: '/blog', label: t('nav_blog') },
      { key: 'testimoniale', href: '/testimoniale', label: t('nav_testimonials') },
      { key: 'contact', href: '/contact', label: t('nav_contact') }
    ];

    const langControls = `
      <div class="lang-switcher" role="group" aria-label="Language">
        <button type="button" class="lang-btn ${lang === 'ro' ? 'is-active' : ''}" data-set-lang="ro" aria-pressed="${lang === 'ro'}">${flagRO()}<span>RO</span></button>
        <button type="button" class="lang-btn ${lang === 'en' ? 'is-active' : ''}" data-set-lang="en" aria-pressed="${lang === 'en'}">${flagEN()}<span>EN</span></button>
      </div>
    `;

    const themeBtn = `
      <button type="button" class="theme-toggle" data-toggle-theme aria-label="${esc(themeLabel)}" title="${esc(themeLabel)}">
        ${miniHandbagSVG()}
      </button>
    `;

    mount.innerHTML = `
      <a class="skip-link" href="#main-content">${esc(t('skip_to_content'))}</a>
      <header class="site-header" role="banner">
        <span class="strap-rivet strap-rivet--left" aria-hidden="true"></span>
        <span class="strap-rivet strap-rivet--right" aria-hidden="true"></span>
        <div class="header-inner">
          <a href="/" class="site-logo" aria-label="${esc(brand)}">
            <span class="site-logo__mark">${logoMarkSVG()}</span>
            <span class="site-logo__text">
              <span class="site-logo__name">${esc(brand)}</span>
              <span class="site-logo__sub">${esc(tagline)}</span>
            </span>
          </a>

          <nav class="main-nav" aria-label="Main navigation">
            <ul class="main-nav__list">
              ${navItems.map(item => `
                <li><a class="main-nav__link" href="${item.href}" ${active === item.key ? 'aria-current="page"' : ''}>${esc(item.label)}</a></li>
              `).join('')}
            </ul>
          </nav>

          <div class="header-controls">
            ${langControls}
            ${themeBtn}
            <button type="button" class="mobile-menu-btn" id="mobile-menu-toggle" aria-expanded="false" aria-controls="mobile-drawer" aria-label="${esc(t('menu_open'))}">
              <span class="mobile-menu-btn__line"></span>
              <span class="mobile-menu-btn__line"></span>
              <span class="mobile-menu-btn__line"></span>
            </button>
          </div>
        </div>
      </header>

      <div class="mobile-drawer" id="mobile-drawer" aria-hidden="true">
        <div class="container mobile-drawer__inner">
          <ul class="mobile-drawer__nav">
            ${navItems.map(item => `
              <li><a class="mobile-drawer__link" href="${item.href}" ${active === item.key ? 'aria-current="page"' : ''}><span>${esc(item.label)}</span><span aria-hidden="true">🪡</span></a></li>
            `).join('')}
          </ul>
          <div class="mobile-drawer__tools">
            ${langControls}
            ${themeBtn}
          </div>
        </div>
      </div>
    `;

    mount.querySelectorAll('[data-set-lang]').forEach(btn => {
      btn.addEventListener('click', () => window.AtelierI18n.setLang(btn.dataset.setLang));
    });

    mount.querySelectorAll('[data-toggle-theme]').forEach(btn => {
      btn.addEventListener('click', () => {
        const next = window.AtelierTheme.toggleTheme();
        const lbl = next === 'dark' ? t('theme_switch_light') : t('theme_switch_dark');
        mount.querySelectorAll('[data-toggle-theme]').forEach(b => {
          b.setAttribute('aria-label', lbl);
          b.setAttribute('title', lbl);
        });
      });
    });

    const toggle = mount.querySelector('#mobile-menu-toggle');
    const drawer = mount.querySelector('#mobile-drawer');
    if (toggle && drawer) {
      toggle.addEventListener('click', () => {
        const open = toggle.getAttribute('aria-expanded') === 'true';
        toggle.setAttribute('aria-expanded', String(!open));
        drawer.setAttribute('aria-hidden', String(open));
        drawer.classList.toggle('is-open', !open);
      });
    }
  }

  function renderFooter(settings) {
    const mount = document.getElementById('site-footer-mount');
    if (!mount) return;
    const { t, setting } = window.AtelierI18n;
    const brand = setting(settings, 'brand_name') || 'Atelier Corium';
    const company = setting(settings, 'contact_company');
    const cui = setting(settings, 'contact_cui');
    const address = setting(settings, 'contact_address');
    const phone = setting(settings, 'contact_phone');
    const email = setting(settings, 'contact_email');
    const fb = setting(settings, 'social_facebook') || '#';
    const ig = setting(settings, 'social_instagram') || '#';
    const fbTarget = fb === '#' ? '' : ' target="_blank" rel="noopener noreferrer"';
    const igTarget = ig === '#' ? '' : ' target="_blank" rel="noopener noreferrer"';

    mount.innerHTML = `
      <div class="chain-leather-divider" aria-hidden="true">
        <div class="chain-leather-divider__track"></div>
      </div>
      <footer class="site-footer" role="contentinfo">
        <div class="footer-inner">
          <div class="footer-grid">
            <div class="footer-col">
              <h2 class="footer-col__title">${esc(t('footer_col1'))}</h2>
              <ul class="footer-links">
                <li><a href="/comanda">👜 ${esc(t('footer_order'))}</a></li>
                <li><a href="/proces">🪡 ${esc(t('footer_process'))}</a></li>
                <li><a href="/testimoniale">💬 ${esc(t('nav_testimonials'))}</a></li>
                <li><a href="/livrare">📦 ${esc(t('footer_delivery'))}</a></li>
                <li><a href="/termeni">📜 ${esc(t('footer_terms'))}</a></li>
                <li><a href="/contact">💌 ${esc(t('footer_contact'))}</a></li>
              </ul>
            </div>

            <div class="footer-col">
              <h2 class="footer-col__title">${esc(t('footer_col2'))}</h2>
              <div class="footer-socials">
                <a class="social-pill" href="${esc(fb)}"${fbTarget}>
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.6c0-.9.3-1.6 1.6-1.6h1.7V3.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2v2.4H7.5v3.2h2.7V21h3.3z"/></svg>
                  <span>Facebook</span>
                </a>
                <a class="social-pill" href="${esc(ig)}"${igTarget}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>
                  <span>Instagram</span>
                </a>
              </div>
            </div>

            <div class="footer-col footer-col--about">
              <h2 class="footer-col__title">${esc(t('footer_col3'))}</h2>
              <ul class="footer-contact-list">
                <li><strong>${esc(company)}</strong></li>
                <li>${esc(cui)}</li>
                <li>📍 ${esc(address)}</li>
                <li>📞 <a href="tel:${esc(phone.replace(/\s+/g, ''))}">${esc(phone)}</a> · ✉️ <a href="mailto:${esc(email)}">${esc(email)}</a></li>
              </ul>
              ${neamtMapHTML()}
            </div>
          </div>

          <div class="footer-bottom">
            <span>© ${new Date().getFullYear()} ${esc(brand)} — ${esc(t('footer_rights'))}</span>
            <div class="footer-bottom__actions">
              <button type="button" class="footer-text-btn" id="open-gdpr-footer">${esc(t('footer_cookies'))}</button>
            </div>
          </div>
        </div>
      </footer>
    `;

    bindNeamtMaps(mount);

    const gdprBtn = mount.querySelector('#open-gdpr-footer');
    if (gdprBtn) {
      gdprBtn.addEventListener('click', () => window.AtelierGDPR && window.AtelierGDPR.openPreferences());
    }
  }

  /* Animated Alternating Zipper Divider HTML */
  function zipperHTML(dir = 'ltr') {
    return `
      <div class="zipper-divider" data-zipper data-dir="${dir}" aria-hidden="true">
        <div class="zipper-track">
          <div class="zipper-tape">
            <div class="zipper-teeth-top"></div>
            <div class="zipper-teeth-bottom"></div>
            <div class="zipper-gap"></div>
          </div>
          <div class="zipper-slider">
            <span class="zipper-slider__body"></span>
            <span class="zipper-slider__tab"></span>
          </div>
        </div>
      </div>
    `;
  }

  let zipperScrollBound = false;
  function initZippers() {
    const update = () => {
      const vh = window.innerHeight || 800;
      document.querySelectorAll('[data-zipper]').forEach(el => {
        const rect = el.getBoundingClientRect();
        const raw = (vh * 0.88 - rect.top) / (vh * 0.72);
        const clamped = Math.max(0.02, Math.min(0.98, raw));
        el.style.setProperty('--zip-p', clamped.toFixed(4));
      });
    };

    if (!zipperScrollBound) {
      zipperScrollBound = true;
      let ticking = false;
      window.addEventListener('scroll', () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(() => {
            update();
            ticking = false;
          });
        }
      }, { passive: true });
      window.addEventListener('resize', update, { passive: true });
    }
    update();
  }

  function initReveals() {
    const nodes = document.querySelectorAll('.reveal');
    if (!nodes.length) return;
    if (!('IntersectionObserver' in window)) {
      nodes.forEach(n => n.classList.add('is-visible'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
    nodes.forEach(n => io.observe(n));
  }

  /* Lightbox with X close button */
  function openLightbox(src, caption) {
    let box = document.getElementById('atelier-lightbox');
    if (!box) {
      box = document.createElement('div');
      box.id = 'atelier-lightbox';
      box.className = 'lightbox-backdrop';
      box.setAttribute('role', 'dialog');
      box.setAttribute('aria-modal', 'true');
      box.innerHTML = `
        <div class="lightbox-dialog">
          <button type="button" class="modal-close-btn" id="lightbox-close" aria-label="Închide">×</button>
          <img class="lightbox-dialog__img" id="lightbox-img" alt="" />
          <div class="lightbox-dialog__caption"><span id="lightbox-caption"></span></div>
        </div>
      `;
      document.body.appendChild(box);
      box.addEventListener('click', (e) => {
        if (e.target === box || e.target.id === 'lightbox-close') closeLightbox();
      });
    }
    box.querySelector('#lightbox-img').src = src;
    box.querySelector('#lightbox-img').alt = caption || '';
    box.querySelector('#lightbox-caption').textContent = caption || '';
    box.classList.add('is-open');
    document.body.classList.add('modal-open');
    box.querySelector('#lightbox-close').focus();
  }

  function closeLightbox() {
    const box = document.getElementById('atelier-lightbox');
    if (box) box.classList.remove('is-open');
    if (!document.querySelector('.blog-modal-backdrop.is-open')) {
      document.body.classList.remove('modal-open');
    }
  }

  /* Format lightweight blog markdown safely */
  function formatArticleBody(text) {
    const blocks = String(text || '').split(/\n{2,}/);
    return blocks.map(raw => {
      const block = raw.trim();
      if (!block) return '';
      if (block.startsWith('### ')) {
        return `<h3>${esc(block.slice(4))}</h3>`;
      }
      if (block.startsWith('> ')) {
        return `<blockquote>${esc(block.slice(2))}</blockquote>`;
      }
      return `<p>${esc(block).replace(/\n/g, '<br>')}</p>`;
    }).join('');
  }

  /* Blog Pop-Up Modal with independent scroll */
  function openBlogModal(post) {
    const { t, pick } = window.AtelierI18n;
    let backdrop = document.getElementById('atelier-blog-modal');
    if (!backdrop) {
      backdrop = document.createElement('div');
      backdrop.id = 'atelier-blog-modal';
      backdrop.className = 'blog-modal-backdrop';
      backdrop.setAttribute('role', 'dialog');
      backdrop.setAttribute('aria-modal', 'true');
      backdrop.innerHTML = `
        <article class="blog-modal">
          <div class="blog-modal__header">
            <div class="blog-modal__meta" id="bm-meta"></div>
            <h2 class="blog-modal__title" id="bm-title"></h2>
            <button type="button" class="modal-close-btn" id="bm-close" aria-label="Închide">×</button>
          </div>
          <div class="blog-modal__scroll" id="bm-scroll" tabindex="0">
            <img class="blog-modal__cover" id="bm-cover" alt="" />
            <div class="blog-modal__body" id="bm-body"></div>
          </div>
        </article>
      `;
      document.body.appendChild(backdrop);
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop || e.target.id === 'bm-close') closeBlogModal();
      });
    }

    const title = pick(post, 'title');
    const content = pick(post, 'content');
    const dateFormatted = formatDate(post.published_date);

    backdrop.querySelector('#bm-meta').innerHTML = `
      <span>✍️ ${esc(t('by_author'))} ${esc(post.author)}</span>
      <span>📅 ${esc(dateFormatted)}</span>
      <span>⏱️ ${esc(post.reading_minutes || 4)} ${esc(t('min_read'))}</span>
    `;
    backdrop.querySelector('#bm-title').textContent = title;
    const cover = backdrop.querySelector('#bm-cover');
    cover.src = post.image_url;
    cover.alt = title;
    backdrop.querySelector('#bm-body').innerHTML = formatArticleBody(content);
    const scrollBox = backdrop.querySelector('#bm-scroll');
    scrollBox.scrollTop = 0;

    backdrop.classList.add('is-open');
    document.body.classList.add('modal-open');
    backdrop.querySelector('#bm-close').focus();
  }

  function closeBlogModal() {
    const backdrop = document.getElementById('atelier-blog-modal');
    if (backdrop) backdrop.classList.remove('is-open');
    if (!document.querySelector('.lightbox-backdrop.is-open')) {
      document.body.classList.remove('modal-open');
    }
  }

  function formatDate(iso) {
    if (!iso) return '';
    try {
      const lang = window.AtelierI18n.getLang() === 'en' ? 'en-GB' : 'ro-RO';
      return new Intl.DateTimeFormat(lang, { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(iso));
    } catch (_) {
      return iso;
    }
  }

  function showToast(message) {
    let toast = document.getElementById('atelier-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'atelier-toast';
      toast.className = 'toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove('is-visible'), 3200);
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeLightbox();
      closeBlogModal();
    }
  });

  async function bootShell(onReady) {
    const data = await window.AtelierAPI.fetchContent();
    const render = () => {
      renderHeader(data.settings);
      renderFooter(data.settings);
      if (typeof onReady === 'function') onReady(data);
      initZippers();
      initReveals();
    };
    render();
    const gaId = window.AtelierI18n.setting(data.settings, 'ga_measurement_id');
    window.AtelierGDPR.init(gaId);
    document.addEventListener('atelier:langchange', render);
  }

  window.AtelierUI = {
    esc,
    bagCTA,
    neamtMapHTML,
    bindNeamtMaps,
    zipperHTML,
    initZippers,
    initReveals,
    openLightbox,
    closeLightbox,
    openBlogModal,
    closeBlogModal,
    formatDate,
    showToast,
    bootShell
  };
})();
