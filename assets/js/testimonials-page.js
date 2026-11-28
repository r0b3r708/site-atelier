/* Atelier Corium — Dedicated Testimonials Page (/testimoniale)
   Clients & Admin can publish testimonials (first name, bag model, max 500 chars, optional 1 image, no EN translation required) */
(function () {
  const MAX_CHARS = 500;
  let uploadedImageDataUrl = '';

  function avatarSVG() {
    return `
      <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <rect x="3" y="3" width="26" height="26" rx="4" stroke="currentColor" stroke-width="1.4" stroke-dasharray="2 2"/>
        <circle cx="16" cy="12.5" r="4.2" stroke="currentColor" stroke-width="1.6"/>
        <path d="M8.5 24.5C9.8 20.5 12.6 18.8 16 18.8C19.4 18.8 22.2 20.5 23.5 24.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
      </svg>`;
  }

  function compressImageFile(file) {
    return new Promise((resolve, reject) => {
      if (!file || !file.type.startsWith('image/')) {
        reject(new Error('Selectează un fișier imagine valid (JPG, PNG, WebP).'));
        return;
      }
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('Nu am putut citi imaginea.'));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error('Imagine invalidă.'));
        img.onload = () => {
          const maxDim = 900;
          let w = img.width;
          let h = img.height;
          if (w > maxDim || h > maxDim) {
            if (w >= h) { h = Math.round(h * (maxDim / w)); w = maxDim; }
            else { w = Math.round(w * (maxDim / h)); h = maxDim; }
          }
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, w, h);
          const dataUrl = canvas.toDataURL('image/jpeg', 0.82);
          resolve(dataUrl);
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function renderTestimonials(data) {
    const main = document.getElementById('main-content');
    if (!main) return;
    const { t } = window.AtelierI18n;
    const { esc, bagCTA, showToast } = window.AtelierUI;

    const testimonials = data.testimonials || [];
    const bagSuggestions = (data.products || []).map(p => p.title_ro).filter(Boolean);

    main.innerHTML = `
      <section class="page-hero">
        <div class="container page-hero__inner">
          <span class="eyebrow">${esc(t('testimonials_eyebrow'))}</span>
          <h1>${esc(t('testimonials_title'))}</h1>
          <p class="page-hero__lead">${esc(t('testimonials_intro'))}</p>
        </div>
      </section>

      <section class="container">
        <div class="testimonials-page-layout">
          <!-- LEFT: Testimonials list -->
          <div class="testimonials-stack" id="testimonials-list">
            ${testimonials.map(item => `
              <article class="stitched-card testimonial-card reveal">
                <div class="testimonial-card__head">
                  <div class="testimonial-avatar" aria-hidden="true">${avatarSVG()}</div>
                  <div>
                    <h2 class="testimonial-card__name">${esc(item.first_name)}</h2>
                    <div class="testimonial-card__bag">👜 ${esc(item.bag_model)}</div>
                  </div>
                </div>
                <p class="testimonial-card__quote">„${esc(item.quote_ro)}”</p>
                ${item.image_url ? `
                  <button type="button" class="testimonial-photo-btn" data-lightbox-src="${esc(item.image_url)}" data-lightbox-title="${esc(item.first_name)} — ${esc(item.bag_model)}" aria-label="${esc(t('zoom_hint'))}">
                    <img src="${esc(item.image_url)}" alt="${esc(item.bag_model)}" loading="lazy" />
                  </button>
                ` : ''}
              </article>
            `).join('')}
          </div>

          <!-- RIGHT: Client submission form -->
          <aside class="stitched-card testimonial-form-card">
            <h2>${esc(t('test_form_title'))}</h2>
            <form id="client-testimonial-form" novalidate>
              <div class="form-field">
                <label for="t-name">${esc(t('test_field_name'))}</label>
                <input id="t-name" name="first_name" type="text" maxlength="60" required placeholder="ex: Elena" />
              </div>

              <div class="form-field">
                <label for="t-model">${esc(t('test_field_model'))}</label>
                <input id="t-model" name="bag_model" type="text" list="bag-models-list" maxlength="120" required placeholder="ex: Pera Aurelia — Cognac" />
                <datalist id="bag-models-list">
                  ${bagSuggestions.map(m => `<option value="${esc(m)}"></option>`).join('')}
                </datalist>
              </div>

              <div class="form-field">
                <label for="t-quote">${esc(t('test_field_quote'))}</label>
                <div class="emoji-bar" aria-label="Inserare emoji">
                  ${['👜', '🪡', '✨', '🤎', '🌿', '💛', '🥰'].map(em => `<button type="button" class="emoji-btn" data-t-emoji="${em}">${em}</button>`).join('')}
                </div>
                <textarea id="t-quote" name="quote_ro" rows="5" maxlength="${MAX_CHARS}" required placeholder="Scrie impresia ta despre geanta lucrată manual..."></textarea>
                <div class="char-counter" id="t-char-counter">
                  <span>Maxim ${MAX_CHARS} caractere</span>
                  <span id="t-char-num">0 / ${MAX_CHARS}</span>
                </div>
              </div>

              <div class="form-field">
                <label for="t-photo">${esc(t('test_field_photo'))}</label>
                <input id="t-photo" name="photo" type="file" accept="image/jpeg,image/png,image/webp" />
                <div class="upload-preview-wrap" id="t-photo-preview" style="display:none;">
                  <img id="t-photo-img" alt="Previzualizare fotografie testimonial" />
                  <button type="button" class="gdpr-btn" id="t-photo-remove">${esc(t('test_remove_photo'))}</button>
                </div>
              </div>

              <div id="t-feedback" role="status" style="min-height:24px;margin-bottom:8px;color:var(--leather);"></div>

              <div class="card-cta-end">
                ${bagCTA(t('test_submit_btn'), '', '', 'type="submit"')}
              </div>
            </form>
          </aside>
        </div>
      </section>
    `;

    main.querySelectorAll('[data-lightbox-src]').forEach(btn => {
      btn.addEventListener('click', () => {
        window.AtelierUI.openLightbox(btn.dataset.lightboxSrc, btn.dataset.lightboxTitle);
      });
    });

    const quoteEl = main.querySelector('#t-quote');
    const counterBox = main.querySelector('#t-char-counter');
    const counterNum = main.querySelector('#t-char-num');
    const syncCount = () => {
      const len = quoteEl.value.length;
      counterNum.textContent = `${len} / ${MAX_CHARS}`;
      counterBox.classList.toggle('is-limit', len >= MAX_CHARS);
    };
    quoteEl.addEventListener('input', syncCount);

    main.querySelectorAll('[data-t-emoji]').forEach(btn => {
      btn.addEventListener('click', () => {
        if ((quoteEl.value + btn.dataset.tEmoji).length <= MAX_CHARS) {
          quoteEl.value += btn.dataset.tEmoji;
          syncCount();
        }
        quoteEl.focus();
      });
    });

    const photoInput = main.querySelector('#t-photo');
    const previewWrap = main.querySelector('#t-photo-preview');
    const previewImg = main.querySelector('#t-photo-img');
    const removeBtn = main.querySelector('#t-photo-remove');
    const fbEl = main.querySelector('#t-feedback');

    photoInput.addEventListener('change', async () => {
      fbEl.textContent = '';
      if (!photoInput.files || !photoInput.files[0]) return;
      try {
        uploadedImageDataUrl = await compressImageFile(photoInput.files[0]);
        previewImg.src = uploadedImageDataUrl;
        previewWrap.style.display = 'flex';
      } catch (err) {
        uploadedImageDataUrl = '';
        previewWrap.style.display = 'none';
        fbEl.textContent = err.message;
      }
    });

    removeBtn.addEventListener('click', () => {
      uploadedImageDataUrl = '';
      photoInput.value = '';
      previewWrap.style.display = 'none';
    });

    main.querySelector('#client-testimonial-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const first_name = e.target.first_name.value.trim();
      const bag_model = e.target.bag_model.value.trim();
      const quote_ro = e.target.quote_ro.value.trim();

      if (!first_name || !bag_model || !quote_ro || quote_ro.length > MAX_CHARS) {
        fbEl.textContent = t('test_sent_err');
        return;
      }

      const res = await window.AtelierAPI.submitTestimonial({
        first_name,
        bag_model,
        quote_ro,
        image_url: uploadedImageDataUrl
      });

      if (res.ok) {
        uploadedImageDataUrl = '';
        const fresh = await window.AtelierAPI.fetchContent(true);
        renderTestimonials(fresh);
        window.AtelierUI.initReveals();
        const freshFb = document.getElementById('t-feedback');
        if (freshFb) freshFb.textContent = t('test_sent_ok');
        showToast(t('test_sent_ok'));
      } else {
        fbEl.textContent = res.error || t('test_sent_err');
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    window.AtelierUI.bootShell(renderTestimonials);
  });
})();
