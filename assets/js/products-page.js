/* Atelier Corium — Products Page Controller (/produse)
   Alternating left/right layout starting LEFT, 5 items/page pagination, click-to-enlarge Lightbox */
(function () {
  const PER_PAGE = 5;
  let currentPage = 1;

  function renderProducts(data) {
    const main = document.getElementById('main-content');
    if (!main) return;
    const { t, pick } = window.AtelierI18n;
    const { esc, bagCTA } = window.AtelierUI;

    const all = data.products || [];
    const totalPages = Math.max(1, Math.ceil(all.length / PER_PAGE));
    if (currentPage > totalPages) currentPage = totalPages;

    const start = (currentPage - 1) * PER_PAGE;
    const items = all.slice(start, start + PER_PAGE);

    main.innerHTML = `
      <section class="page-hero">
        <div class="container page-hero__inner">
          <span class="eyebrow">${esc(t('products_eyebrow'))}</span>
          <h1>${esc(t('products_title'))}</h1>
          <p class="page-hero__lead">${esc(t('products_intro'))}</p>
        </div>
      </section>

      <section class="container">
        <div class="products-list">
          ${items.map((bag, idx) => {
            /* Starts LEFT on idx 0, alternates RIGHT on idx 1, LEFT on idx 2... */
            const isRight = idx % 2 === 1;
            const title = pick(bag, 'title');
            const desc = pick(bag, 'description');
            const leather = pick(bag, 'leather');
            const alt = pick(bag, 'image_alt') || title;
            return `
              <article class="stitched-card product-row ${isRight ? 'product-row--reverse' : ''} reveal">
                <div class="product-row__media">
                  <button
                    type="button"
                    class="product-img-trigger"
                    data-lightbox-src="${esc(bag.image_url)}"
                    data-lightbox-title="${esc(title)}"
                    aria-label="${esc(t('zoom_hint'))} — ${esc(title)}"
                  >
                    <img src="${esc(bag.image_url)}" alt="${esc(alt)}" width="1200" height="896" loading="${idx === 0 ? 'eager' : 'lazy'}" />
                    <span class="product-img-zoom-badge">${esc(t('zoom_hint'))}</span>
                  </button>
                </div>

                <div class="product-row__content">
                  <span class="eyebrow">№ ${String(start + idx + 1).padStart(2, '0')}</span>
                  <h2>${esc(title)}</h2>
                  <p>${esc(desc)}</p>
                  <ul class="product-specs">
                    <li>🌿 ${esc(leather)}</li>
                    <li>📐 ${esc(bag.dimensions)}</li>
                    <li>🪡 ${esc(bag.stitch_hours)} ${esc(t('spec_hours'))}</li>
                  </ul>
                  <div>
                    ${bagCTA(t('cta_order_bag'), `/contact?comanda=${encodeURIComponent(title)}`)}
                  </div>
                </div>
              </article>
            `;
          }).join('')}
        </div>

        ${totalPages > 1 ? `
          <nav class="pagination" aria-label="Paginare produse">
            <button type="button" class="page-btn" data-page="${currentPage - 1}" ${currentPage === 1 ? 'disabled' : ''}>${esc(t('prev_page'))}</button>
            ${Array.from({ length: totalPages }, (_, i) => i + 1).map(p => `
              <button type="button" class="page-btn ${p === currentPage ? 'is-active' : ''}" data-page="${p}" aria-current="${p === currentPage ? 'page' : 'false'}">${p}</button>
            `).join('')}
            <button type="button" class="page-btn" data-page="${currentPage + 1}" ${currentPage === totalPages ? 'disabled' : ''}>${esc(t('next_page'))}</button>
          </nav>
        ` : ''}
      </section>
    `;

    main.querySelectorAll('[data-lightbox-src]').forEach(btn => {
      btn.addEventListener('click', () => {
        window.AtelierUI.openLightbox(btn.dataset.lightboxSrc, btn.dataset.lightboxTitle);
      });
    });

    main.querySelectorAll('[data-page]').forEach(btn => {
      btn.addEventListener('click', () => {
        const next = Number(btn.dataset.page);
        if (next >= 1 && next <= totalPages && next !== currentPage) {
          currentPage = next;
          renderProducts(data);
          window.AtelierUI.initReveals();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    window.AtelierUI.bootShell(renderProducts);
  });
})();
