/* Atelier Corium — Homepage Controller (Acasă) */
(function () {
  function avatarSVG() {
    return `
      <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <rect x="3" y="3" width="26" height="26" rx="4" stroke="currentColor" stroke-width="1.4" stroke-dasharray="2 2"/>
        <circle cx="16" cy="12.5" r="4.2" stroke="currentColor" stroke-width="1.6"/>
        <path d="M8.5 24.5C9.8 20.5 12.6 18.8 16 18.8C19.4 18.8 22.2 20.5 23.5 24.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
      </svg>`;
  }

  function renderHome(data) {
    const main = document.getElementById('main-content');
    if (!main) return;
    const { t, pick, setting } = window.AtelierI18n;
    const { esc, bagCTA, zipperHTML, formatDate } = window.AtelierUI;
    const s = data.settings;

    const featuredBags = (data.products || []).slice(0, 5);
    const latestPosts = (data.posts || []).slice(0, 4);
    const testimonials = (data.testimonials || []).slice(0, 4);

    main.innerHTML = `
      <!-- FULL-SCREEN HERO PRESENTATION -->
      <section class="home-hero" aria-labelledby="hero-motto">
        <div class="container">
          <div class="home-hero__grid">
            <div class="home-hero__media">
              <img
                class="home-hero__img"
                src="/assets/images/hero-bag.jpg"
                alt="${esc(setting(s, 'brand_name'))} — ${esc(t('hero_badge'))}"
                width="896"
                height="1200"
                fetchpriority="high"
              />
              <span class="home-hero__tag">🪡 ${esc(t('hero_badge'))}</span>
            </div>

            <div class="home-hero__copy">
              <span class="eyebrow">${esc(setting(s, 'brand_tagline'))}</span>
              <h1 class="home-hero__motto" id="hero-motto">${esc(setting(s, 'hero_motto'))}</h1>
              <p class="home-hero__intro">${esc(setting(s, 'hero_intro'))}</p>

              <div class="principles-grid">
                <article class="stitched-card principle-card">
                  <h2 class="principle-card__title">${esc(setting(s, 'principle_1_title'))}</h2>
                  <p class="principle-card__desc">${esc(setting(s, 'principle_1_desc'))}</p>
                </article>
                <article class="stitched-card principle-card">
                  <h2 class="principle-card__title">${esc(setting(s, 'principle_2_title'))}</h2>
                  <p class="principle-card__desc">${esc(setting(s, 'principle_2_desc'))}</p>
                </article>
                <article class="stitched-card principle-card">
                  <h2 class="principle-card__title">${esc(setting(s, 'principle_3_title'))}</h2>
                  <p class="principle-card__desc">${esc(setting(s, 'principle_3_desc'))}</p>
                </article>
              </div>

              <div class="section-cta-end">
                ${bagCTA(t('cta_explore_products'), '/produse')}
              </div>
            </div>
          </div>
        </div>

        <a href="#sectiune-produse" class="hero-scroll-cue">
          <span class="hero-scroll-cue__arrow" aria-hidden="true">↓</span>
          <span>${esc(t('hero_scroll'))}</span>
        </a>
      </section>

      <!-- ZIPPER 1 (LEFT TO RIGHT) -->
      ${zipperHTML('ltr')}

      <!-- SECTION 1: PRODUCTS GALLERY (CTA "Vezi toate gențile" to the RIGHT of text) -->
      <section class="home-section reveal" id="sectiune-produse" aria-labelledby="home-prod-heading">
        <div class="container">
          <div class="section-header">
            <div class="section-header__copy">
              <span class="eyebrow">${esc(t('eyebrow_products'))}</span>
              <h2 id="home-prod-heading">${esc(setting(s, 'home_products_title'))}</h2>
              <p>${esc(setting(s, 'home_products_text'))}</p>
            </div>
            <div>
              ${bagCTA(t('cta_explore_products'), '/produse')}
            </div>
          </div>

          <div class="home-products-gallery">
            ${featuredBags.map(bag => `
              <figure class="gallery-plate clickable" data-lightbox-src="${esc(bag.image_url)}" data-lightbox-title="${esc(pick(bag, 'title'))}" tabindex="0" role="button" aria-label="${esc(pick(bag, 'title'))}">
                <img src="${esc(bag.image_url)}" alt="${esc(pick(bag, 'image_alt') || pick(bag, 'title'))}" width="1200" height="896" loading="lazy" />
                <figcaption class="gallery-plate__label">${esc(pick(bag, 'title'))}</figcaption>
              </figure>
            `).join('')}
          </div>
        </div>
      </section>

      <!-- ZIPPER 2 (RIGHT TO LEFT) -->
      ${zipperHTML('rtl')}

      <!-- SECTION 2: ARTISAN PROCESS (CTA "Descoperă procesul" below paragraph, aligned RIGHT) -->
      <section class="home-section reveal" id="sectiune-proces" aria-labelledby="home-proc-heading">
        <div class="container">
          <div class="craft-split">
            <div>
              <span class="eyebrow">${esc(t('eyebrow_process'))}</span>
              <h2 id="home-proc-heading">${esc(setting(s, 'home_process_title'))}</h2>
              <p>${esc(setting(s, 'home_process_text'))}</p>
              <div class="card-cta-end" style="margin-top:22px;">
                ${bagCTA(t('cta_explore_process'), '/proces')}
              </div>
            </div>

            <div class="craft-slider-wrap">
              <div class="craft-collage" id="craft-slider-track" aria-label="${esc(t('eyebrow_process'))}">
                <figure class="craft-collage__frame">
                  <img src="/assets/images/process-01.jpg" alt="Schițare tipar manual" width="1200" height="896" loading="lazy" />
                  <figcaption class="craft-collage__caption">I. Dialogus & Schița ✏️</figcaption>
                </figure>
                <figure class="craft-collage__frame">
                  <img src="/assets/images/process-02.jpg" alt="Cusătură manuală cu două ace" width="1200" height="896" loading="lazy" />
                  <figcaption class="craft-collage__caption">II. Sutura Manualis 🪡</figcaption>
                </figure>
                <figure class="craft-collage__frame">
                  <img src="/assets/images/process-03.jpg" alt="Unelte de marochinărie tradițională" width="1200" height="896" loading="lazy" />
                  <figcaption class="craft-collage__caption">III. Unelte & Ceară de Albine 🍯</figcaption>
                </figure>
              </div>
              <nav class="craft-slider-nav" id="craft-slider-nav" aria-label="Navigare galerie meșteșug">
                <button type="button" class="craft-slider-btn" data-craft-prev aria-label="Imaginea anterioară">←</button>
                <div class="craft-slider-dots" role="tablist">
                  <button type="button" class="craft-slider-dot is-active" data-craft-go="0" role="tab" aria-selected="true">I</button>
                  <button type="button" class="craft-slider-dot" data-craft-go="1" role="tab" aria-selected="false">II</button>
                  <button type="button" class="craft-slider-dot" data-craft-go="2" role="tab" aria-selected="false">III</button>
                </div>
                <button type="button" class="craft-slider-btn" data-craft-next aria-label="Imaginea următoare">→</button>
              </nav>
            </div>
          </div>
        </div>
      </section>

      <!-- ZIPPER 3 (LEFT TO RIGHT) -->
      ${zipperHTML('ltr')}

      <!-- SECTION 3: LATEST 4 BLOG ARTICLES (Blog CTA top-right aligned with Jurnal & povești; "Citește articolul" CTAs centered) -->
      <section class="home-section reveal" id="sectiune-blog" aria-labelledby="home-blog-heading">
        <div class="container">
          <div class="section-header" style="align-items: center;">
            <div class="section-header__copy">
              <span class="eyebrow">${esc(t('eyebrow_blog'))}</span>
              <h2 id="home-blog-heading">${esc(setting(s, 'home_blog_title'))}</h2>
              <p>${esc(setting(s, 'home_blog_text'))}</p>
            </div>
            <div>
              ${bagCTA(t('nav_blog'), '/blog', 'cta-bag--subtle')}
            </div>
          </div>

          <div class="home-blog-grid">
            ${latestPosts.map(post => `
              <article class="stitched-card blog-mini-card">
                <img class="blog-mini-card__img" src="${esc(post.image_url)}" alt="${esc(pick(post, 'title'))}" width="1200" height="670" loading="lazy" />
                <div class="blog-mini-card__meta">✍️ ${esc(post.author)} · ${esc(formatDate(post.published_date))}</div>
                <h3 class="blog-mini-card__title">${esc(pick(post, 'title'))}</h3>
                <p class="blog-mini-card__excerpt">${esc(pick(post, 'excerpt'))}</p>
                <div class="card-cta-center">
                  ${bagCTA(t('cta_read_article'), '', 'cta-bag--sm', `data-open-post="${post.id}"`)}
                </div>
              </article>
            `).join('')}
          </div>
        </div>
      </section>

      <!-- ZIPPER 4 (RIGHT TO LEFT) -->
      ${zipperHTML('rtl')}

      <!-- SECTION 4: CLIENT TESTIMONIALS (CTA "Vezi toate Testimonialele" CENTERED) -->
      <section class="home-section reveal" id="sectiune-testimoniale" aria-labelledby="home-test-heading">
        <div class="container">
          <div class="section-header">
            <div class="section-header__copy">
              <span class="eyebrow">${esc(t('eyebrow_testimonials'))}</span>
              <h2 id="home-test-heading">${esc(setting(s, 'home_testimonials_title'))}</h2>
            </div>
          </div>

          <div class="testimonials-grid">
            ${testimonials.map(item => `
              <article class="stitched-card testimonial-card">
                <div class="testimonial-card__head">
                  <div class="testimonial-avatar" aria-hidden="true">${avatarSVG()}</div>
                  <div>
                    <h3 class="testimonial-card__name">${esc(item.first_name)}</h3>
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

          <div class="section-cta-center">
            ${bagCTA(t('cta_testimonials_page'), '/testimoniale')}
          </div>
        </div>
      </section>
    `;

    main.querySelectorAll('[data-lightbox-src]').forEach(el => {
      const open = () => window.AtelierUI.openLightbox(el.dataset.lightboxSrc, el.dataset.lightboxTitle);
      el.addEventListener('click', open);
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
      });
    });

    main.querySelectorAll('[data-open-post]').forEach(btn => {
      btn.addEventListener('click', () => {
        const post = latestPosts.find(p => String(p.id) === String(btn.dataset.openPost));
        if (post) window.AtelierUI.openBlogModal(post);
      });
    });

    /* Mobile Craft Gallery Slider Controls */
    const track = main.querySelector('#craft-slider-track');
    const nav = main.querySelector('#craft-slider-nav');
    if (track && nav) {
      const slides = Array.from(track.querySelectorAll('.craft-collage__frame'));
      const dots = Array.from(nav.querySelectorAll('[data-craft-go]'));
      let current = 0;

      const setActive = (idx) => {
        current = Math.max(0, Math.min(slides.length - 1, idx));
        dots.forEach((d, i) => {
          const active = i === current;
          d.classList.toggle('is-active', active);
          d.setAttribute('aria-selected', String(active));
        });
      };

      const goTo = (idx) => {
        const target = Math.max(0, Math.min(slides.length - 1, idx));
        const slide = slides[target];
        if (slide) {
          track.scrollTo({ left: slide.offsetLeft - track.offsetLeft, behavior: 'smooth' });
        }
        setActive(target);
      };

      nav.querySelector('[data-craft-prev]').addEventListener('click', () => {
        goTo((current - 1 + slides.length) % slides.length);
      });
      nav.querySelector('[data-craft-next]').addEventListener('click', () => {
        goTo((current + 1) % slides.length);
      });
      dots.forEach(dot => {
        dot.addEventListener('click', () => goTo(Number(dot.dataset.craftGo)));
      });

      let scrollTick = false;
      track.addEventListener('scroll', () => {
        if (!scrollTick) {
          scrollTick = true;
          requestAnimationFrame(() => {
            const w = track.clientWidth || 1;
            const idx = Math.round(track.scrollLeft / w);
            setActive(idx);
            scrollTick = false;
          });
        }
      }, { passive: true });
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    window.AtelierUI.bootShell(renderHome);
  });
})();
