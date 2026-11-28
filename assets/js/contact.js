/* Atelier Corium — Interactive Contact & Bespoke Commission Studio (/contact) */
(function () {
  const LEATHERS = ['Cognac Cald', 'Espresso', 'Bordeaux', 'Măsliniu', 'Cărbune Mat', 'Nu m-am decis încă ✨'];
  const MODELS = ['Tote', 'Crossbody / Satchel', 'Clutch / Plic', 'Bucket / Sac', 'Rucsac', 'Model complet personalizat 🪡'];

  function renderContact(data) {
    const main = document.getElementById('main-content');
    if (!main) return;
    const { t, setting } = window.AtelierI18n;
    const { esc, bagCTA, showToast } = window.AtelierUI;
    const s = data.settings;

    const params = new URLSearchParams(location.search);
    const preOrder = params.get('comanda') || '';

    const company = setting(s, 'contact_company');
    const cui = setting(s, 'contact_cui');
    const address = setting(s, 'contact_address');
    const phone = setting(s, 'contact_phone');
    const email = setting(s, 'contact_email');
    const hours = setting(s, 'contact_hours');
    const fb = setting(s, 'social_facebook') || '#';
    const ig = setting(s, 'social_instagram') || '#';
    const fbTarget = fb === '#' ? '' : ' target="_blank" rel="noopener noreferrer"';
    const igTarget = ig === '#' ? '' : ' target="_blank" rel="noopener noreferrer"';

    let selectedTopic = preOrder ? 'order' : 'order';
    let selectedLeather = LEATHERS[0];
    let selectedModel = preOrder && preOrder !== 'unicat' ? preOrder : MODELS[0];

    main.innerHTML = `
      <section class="page-hero">
        <div class="container page-hero__inner">
          <span class="eyebrow">${esc(t('contact_eyebrow'))}</span>
          <h1>${esc(t('contact_title'))}</h1>
          <p class="page-hero__lead">${esc(t('contact_intro'))}</p>
        </div>
      </section>

      <section class="container">
        <div class="contact-grid">
          <!-- LEFT COLUMN: Interactive Leather Business Card + Social Atelier Cards + Neamț Map -->
          <div>
            <div class="atelier-card" id="interactive-atelier-card">
              <span class="atelier-card__status">${esc(t('atelier_open_badge'))}</span>
              <h2 style="margin-bottom:6px;">${esc(company)}</h2>
              <p style="opacity:0.85;margin-bottom:16px;">${esc(cui)}</p>

              <div class="contact-copy-row">
                <span>📞 <a href="tel:${esc(phone.replace(/\s+/g, ''))}">${esc(phone)}</a></span>
                <button type="button" class="copy-mini-btn" data-copy="${esc(phone)}">${esc(t('copy_btn'))}</button>
              </div>

              <div class="contact-copy-row">
                <span>✉️ <a href="mailto:${esc(email)}">${esc(email)}</a></span>
                <button type="button" class="copy-mini-btn" data-copy="${esc(email)}">${esc(t('copy_btn'))}</button>
              </div>

              <p style="margin-top:14px;">📍 ${esc(address)}</p>
              <p style="opacity:0.9;">🕒 ${esc(hours)}</p>
            </div>

            <div class="stitched-card" style="padding:20px;">
              <h3 style="margin-bottom:12px;">${esc(t('footer_col2'))} ✨</h3>
              <div class="footer-socials">
                <a class="social-pill" href="${esc(fb)}"${fbTarget}>
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.6c0-.9.3-1.6 1.6-1.6h1.7V3.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2v2.4H7.5v3.2h2.7V21h3.3z"/></svg>
                  <span>Facebook — Povești & piese gata din atelier</span>
                </a>
                <a class="social-pill" href="${esc(ig)}"${igTarget}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>
                  <span>Instagram — Culisele cusăturii manuale 🪡</span>
                </a>
              </div>

              ${window.AtelierUI.neamtMapHTML('contact-map-large')}
            </div>
          </div>

          <!-- RIGHT COLUMN: Interactive Bespoke Bag & Contact Composer -->
          <div class="stitched-card contact-composer">
            <h2>${esc(t('composer_title'))}</h2>
            <form id="contact-form" novalidate>
              <div class="form-field">
                <label>${esc(t('field_topic'))}</label>
                <div class="choice-chips" id="topic-chips">
                  <button type="button" class="choice-chip is-selected" data-topic="order">${esc(t('topic_order'))}</button>
                  <button type="button" class="choice-chip" data-topic="question">${esc(t('topic_question'))}</button>
                  <button type="button" class="choice-chip" data-topic="visit">${esc(t('topic_visit'))}</button>
                </div>
              </div>

              <div class="form-field">
                <label>${esc(t('field_leather'))}</label>
                <div class="choice-chips" id="leather-chips">
                  ${LEATHERS.map((l, i) => `
                    <button type="button" class="choice-chip ${i === 0 ? 'is-selected' : ''}" data-leather="${esc(l)}">${esc(l)}</button>
                  `).join('')}
                </div>
              </div>

              <div class="form-field">
                <label>${esc(t('field_model'))}</label>
                <div class="choice-chips" id="model-chips">
                  ${(preOrder && preOrder !== 'unicat' ? [preOrder, ...MODELS] : MODELS).map((m, i) => `
                    <button type="button" class="choice-chip ${i === 0 ? 'is-selected' : ''}" data-model="${esc(m)}">${esc(m)}</button>
                  `).join('')}
                </div>
              </div>

              <div class="form-grid">
                <div class="form-field">
                  <label for="c-name">${esc(t('field_name'))}</label>
                  <input id="c-name" name="name" type="text" required autocomplete="name" placeholder="ex: Elena Popescu" />
                </div>
                <div class="form-field">
                  <label for="c-email">${esc(t('field_email'))}</label>
                  <input id="c-email" name="email" type="email" required autocomplete="email" placeholder="elena@exemplu.ro" />
                </div>
              </div>

              <div class="form-field">
                <label for="c-phone">${esc(t('field_phone'))}</label>
                <input id="c-phone" name="phone" type="tel" autocomplete="tel" placeholder="+40 7xx xxx xxx" />
              </div>

              <div class="form-field">
                <label for="c-message">${esc(t('field_message'))}</label>
                <div class="emoji-bar" aria-label="Inserare emoji">
                  ${['👜', '🪡', '✨', '🤎', '🌿', '🎁', '💛'].map(em => `<button type="button" class="emoji-btn" data-insert-emoji="${em}">${em}</button>`).join('')}
                </div>
                <textarea id="c-message" name="message" rows="5" required placeholder="Lorem ipsum dolor sit amet...">${preOrder && preOrder !== 'unicat' ? esc(`Bună! Mi-ar plăcea o geantă inspirată de modelul „${preOrder}”. `) : ''}</textarea>
              </div>

              <div id="contact-feedback" role="status" style="min-height:24px;margin-bottom:8px;color:var(--leather);"></div>

              <div>
                ${bagCTA(t('btn_send_inquiry'), '', '', 'type="submit"')}
              </div>
            </form>
          </div>
        </div>
      </section>
    `;

    window.AtelierUI.bindNeamtMaps(main);

    /* Subtle tactile tilt on leather business card */
    const card = main.querySelector('#interactive-atelier-card');
    if (card && window.matchMedia('(hover: hover)').matches) {
      card.addEventListener('mousemove', (e) => {
        const r = card.getBoundingClientRect();
        const rx = ((e.clientY - r.top) / r.height - 0.5) * -5;
        const ry = ((e.clientX - r.left) / r.width - 0.5) * 6;
        card.style.transform = `perspective(700px) rotateX(${rx.toFixed(1)}deg) rotateY(${ry.toFixed(1)}deg)`;
      });
      card.addEventListener('mouseleave', () => { card.style.transform = ''; });
    }

    main.querySelectorAll('[data-copy]').forEach(btn => {
      btn.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(btn.dataset.copy);
          showToast(t('copied_toast'));
        } catch (_) {
          showToast(btn.dataset.copy);
        }
      });
    });

    main.querySelectorAll('[data-topic]').forEach(btn => {
      btn.addEventListener('click', () => {
        selectedTopic = btn.dataset.topic;
        main.querySelectorAll('[data-topic]').forEach(b => b.classList.toggle('is-selected', b === btn));
      });
    });

    main.querySelectorAll('[data-leather]').forEach(btn => {
      btn.addEventListener('click', () => {
        selectedLeather = btn.dataset.leather;
        main.querySelectorAll('[data-leather]').forEach(b => b.classList.toggle('is-selected', b === btn));
      });
    });

    main.querySelectorAll('[data-model]').forEach(btn => {
      btn.addEventListener('click', () => {
        selectedModel = btn.dataset.model;
        main.querySelectorAll('[data-model]').forEach(b => b.classList.toggle('is-selected', b === btn));
      });
    });

    main.querySelectorAll('[data-insert-emoji]').forEach(btn => {
      btn.addEventListener('click', () => {
        const ta = main.querySelector('#c-message');
        ta.value += btn.dataset.insertEmoji;
        ta.focus();
      });
    });

    const form = main.querySelector('#contact-form');
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = form.name.value.trim();
      const emailVal = form.email.value.trim();
      const phoneVal = form.phone.value.trim();
      const message = form.message.value.trim();
      const fbBox = main.querySelector('#contact-feedback');

      if (!name || !emailVal || !message) {
        fbBox.textContent = t('inquiry_error');
        return;
      }

      const result = await window.AtelierAPI.submitInquiry({
        type: selectedTopic,
        name,
        email: emailVal,
        phone: phoneVal,
        preferred_leather: selectedLeather,
        preferred_model: selectedModel,
        message
      });

      if (result.ok) {
        fbBox.textContent = t('inquiry_sent');
        showToast(t('inquiry_sent'));
        form.reset();
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    window.AtelierUI.bootShell(renderContact);
  });
})();
