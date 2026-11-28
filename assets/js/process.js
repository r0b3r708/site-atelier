/* Atelier Corium — Process Storytelling Page (/proces)
   "Firul Poveștii": live scroll-stitched waxed thread + interactive leather swatch deck */
(function () {
  const SWATCHES = [
    {
      id: 'cognac', color: '#9C5B2E',
      ro: 'Cognac Cald', en: 'Warm Cognac',
      note_ro: 'Piele tăbăcită vegetal în tanin de castan — capătă în timp o patină aurie-miere irepetabilă. ✨',
      note_en: 'Chestnut-bark vegetable-tanned hide — matures into an unrepeatable honey-amber patina. ✨'
    },
    {
      id: 'espresso', color: '#3E271C',
      ro: 'Espresso Profund', en: 'Deep Espresso',
      note_ro: 'Nuanță intensă de boabă prăjită, cu fibră plină și reflexii calde sub cusătura de in ecru. ☕',
      note_en: 'Rich roasted-bean tone with full grain depth and warm contrast against ecru linen thread. ☕'
    },
    {
      id: 'bordeaux', color: '#6E2530',
      ro: 'Bordeaux Nobil', en: 'Noble Burgundy',
      note_ro: 'Eleganță discretă inspirată de vinurile vechi — ideală pentru plicuri și genți structurate. 🍷',
      note_en: 'Quiet vintage-wine elegance — ideal for evening clutches and structured silhouettes. 🍷'
    },
    {
      id: 'olive', color: '#4E5838',
      ro: 'Măsliniu de Pădure', en: 'Forest Olive',
      note_ro: 'Ton liniștit inspirat de codrii Neamțului, surprinzător de versatil în orice anotimp. 🌿',
      note_en: 'Calm tone inspired by the forests of Neamț, effortlessly versatile across all seasons. 🌿'
    },
    {
      id: 'charcoal', color: '#211F1E',
      ro: 'Cărbune Mat', en: 'Matte Charcoal',
      note_ro: 'Negru profund mat, finisat cu ceară naturală — clasic, sobru și atemporal. 🖤',
      note_en: 'Deep matte charcoal finished with pure beeswax — sober, classic, and timeless. 🖤'
    }
  ];

  let activeSwatch = SWATCHES[0].id;
  let threadBound = false;

  function updateThreadProgress() {
    const story = document.getElementById('process-story-wrap');
    const fill = document.getElementById('story-thread-fill');
    const needle = document.getElementById('story-thread-needle');
    if (!story || !fill || !needle) return;
    const rect = story.getBoundingClientRect();
    const vh = window.innerHeight || 800;
    const progress = Math.max(0, Math.min(1, (vh * 0.55 - rect.top) / Math.max(1, rect.height - 80)));
    const pct = (progress * 100).toFixed(2) + '%';
    fill.style.height = pct;
    needle.style.top = pct;
  }

  function renderProcess(data) {
    const main = document.getElementById('main-content');
    if (!main) return;
    const { t, pick, getLang } = window.AtelierI18n;
    const { esc, bagCTA } = window.AtelierUI;
    const lang = getLang();

    const steps = data.process_steps || [];
    const currentSwatch = SWATCHES.find(s => s.id === activeSwatch) || SWATCHES[0];

    main.innerHTML = `
      <section class="page-hero">
        <div class="container">
          <div class="process-hero-grid">
            <div class="page-hero__inner">
              <span class="eyebrow">${esc(t('process_eyebrow'))}</span>
              <h1>${esc(t('process_title'))}</h1>
              <p class="page-hero__lead">${esc(t('process_intro'))}</p>
            </div>
            <div class="process-hero-media">
              <img src="/assets/images/blog-02.jpg" alt="${esc(t('process_title'))}" width="1200" height="670" fetchpriority="high" />
              <span class="process-hero-media__tag">${esc(t('process_hero_badge'))}</span>
            </div>
          </div>

          <!-- Interactive Leather Swatch Bar -->
          <div class="stitched-card process-swatch-bar">
            <div>
              <strong>${esc(t('swatch_heading'))}</strong>
              <p class="swatch-detail" id="swatch-detail-text">${esc(currentSwatch[`note_${lang}`])}</p>
            </div>
            <div class="swatch-group" role="group" aria-label="${esc(t('swatch_heading'))}">
              ${SWATCHES.map(sw => `
                <button type="button" class="swatch-btn ${sw.id === activeSwatch ? 'is-active' : ''}" data-swatch="${sw.id}">
                  <span class="swatch-chip" style="background:${sw.color};"></span>
                  <span>${esc(sw[lang])}</span>
                </button>
              `).join('')}
            </div>
          </div>
        </div>
      </section>

      <section class="container process-story" id="process-story-wrap">
        <div class="story-thread" aria-hidden="true">
          <div class="story-thread__track"></div>
          <div class="story-thread__fill" id="story-thread-fill"></div>
          <div class="story-thread__needle" id="story-thread-needle">🪡</div>
        </div>

        <div class="story-chapters">
          ${steps.map((step, idx) => {
            const altClass = idx % 2 === 1 ? 'story-chapter--alt' : '';
            return `
              <article class="story-chapter ${altClass} reveal">
                <div class="story-chapter__media">
                  <img src="${esc(step.image_url)}" alt="${esc(pick(step, 'title'))}" width="1200" height="896" loading="${idx === 0 ? 'eager' : 'lazy'}" />
                </div>

                <div class="story-chapter__seal" aria-hidden="true">${esc(step.roman_numeral)}</div>

                <div class="stitched-card story-chapter__content">
                  <h2>${esc(pick(step, 'title'))}</h2>
                  <div class="story-chapter__subtitle">${esc(pick(step, 'subtitle'))}</div>
                  <p>${esc(pick(step, 'body'))}</p>
                  <div class="story-chapter__note">
                    <strong>${esc(t('artisan_note_label'))}</strong> ${esc(pick(step, 'artisan_note'))}
                  </div>
                  <div class="story-chapter__tools">
                    🛠️ <strong>${esc(t('tools_label'))}</strong> ${esc(pick(step, 'tools'))}
                  </div>
                </div>
              </article>
            `;
          }).join('')}
        </div>

        <div class="stitched-card process-cta-box reveal">
          <h2>${esc(t('process_cta_title'))}</h2>
          <p style="max-width:60ch;margin:0 auto 22px;">${esc(t('process_cta_desc'))}</p>
          <div style="display:flex;justify-content:center;gap:16px;flex-wrap:wrap;">
            ${bagCTA(t('cta_start_story'), '/contact?comanda=unicat')}
            ${bagCTA(t('cta_explore_products'), '/produse', 'cta-bag--subtle')}
          </div>
        </div>
      </section>
    `;

    main.querySelectorAll('[data-swatch]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeSwatch = btn.dataset.swatch;
        const found = SWATCHES.find(s => s.id === activeSwatch);
        main.querySelectorAll('[data-swatch]').forEach(b => b.classList.toggle('is-active', b.dataset.swatch === activeSwatch));
        if (found) {
          main.querySelector('#swatch-detail-text').textContent = found[`note_${getLang()}`];
        }
      });
    });

    if (!threadBound) {
      threadBound = true;
      let ticking = false;
      window.addEventListener('scroll', () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(() => {
            updateThreadProgress();
            ticking = false;
          });
        }
      }, { passive: true });
    }
    updateThreadProgress();
  }

  document.addEventListener('DOMContentLoaded', () => {
    window.AtelierUI.bootShell(renderProcess);
  });
})();
