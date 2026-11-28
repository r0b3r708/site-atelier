/* Atelier Corium — Blog Page Controller (/blog)
   Intro paragraph, list (image left, preview + author + date + CTA right), 5/page pagination,
   independent-scroll pop-up article modal */
(function () {
  const PER_PAGE = 5;
  let currentPage = 1;

  function renderBlog(data) {
    const main = document.getElementById('main-content');
    if (!main) return;
    const { t, pick } = window.AtelierI18n;
    const { esc, bagCTA, formatDate } = window.AtelierUI;

    const posts = data.posts || [];
    const totalPages = Math.max(1, Math.ceil(posts.length / PER_PAGE));
    if (currentPage > totalPages) currentPage = totalPages;

    const start = (currentPage - 1) * PER_PAGE;
    const pagePosts = posts.slice(start, start + PER_PAGE);

    main.innerHTML = `
      <section class="page-hero">
        <div class="container page-hero__inner">
          <span class="eyebrow">${esc(t('blog_eyebrow'))}</span>
          <h1>${esc(t('blog_title'))}</h1>
          <p class="page-hero__lead">${esc(t('blog_intro'))}</p>
        </div>
      </section>

      <section class="container">
        <div class="blog-list">
          ${pagePosts.map((post, idx) => `
            <article class="stitched-card blog-list-item reveal">
              <img
                class="blog-list-item__img clickable"
                src="${esc(post.image_url)}"
                alt="${esc(pick(post, 'title'))}"
                width="1200"
                height="670"
                loading="${idx === 0 ? 'eager' : 'lazy'}"
                data-open-post="${post.id}"
              />
              <div>
                <div class="blog-list-item__meta">
                  <span>✍️ ${esc(t('by_author'))} ${esc(post.author)}</span>
                  <span>📅 ${esc(formatDate(post.published_date))}</span>
                  <span>⏱️ ${esc(post.reading_minutes || 4)} ${esc(t('min_read'))}</span>
                </div>
                <h2 class="blog-list-item__title">${esc(pick(post, 'title'))}</h2>
                <p>${esc(pick(post, 'excerpt'))}</p>
                <div class="card-cta-end">
                  ${bagCTA(t('cta_read_article'), '', 'cta-bag--sm', `data-open-post="${post.id}"`)}
                </div>
              </div>
            </article>
          `).join('')}
        </div>

        ${totalPages > 1 ? `
          <nav class="pagination" aria-label="Paginare blog">
            <button type="button" class="page-btn" data-page="${currentPage - 1}" ${currentPage === 1 ? 'disabled' : ''}>${esc(t('prev_page'))}</button>
            ${Array.from({ length: totalPages }, (_, i) => i + 1).map(p => `
              <button type="button" class="page-btn ${p === currentPage ? 'is-active' : ''}" data-page="${p}" aria-current="${p === currentPage ? 'page' : 'false'}">${p}</button>
            `).join('')}
            <button type="button" class="page-btn" data-page="${currentPage + 1}" ${currentPage === totalPages ? 'disabled' : ''}>${esc(t('next_page'))}</button>
          </nav>
        ` : ''}
      </section>
    `;

    main.querySelectorAll('[data-open-post]').forEach(el => {
      el.addEventListener('click', () => {
        const post = posts.find(p => String(p.id) === String(el.dataset.openPost));
        if (post) window.AtelierUI.openBlogModal(post);
      });
    });

    main.querySelectorAll('[data-page]').forEach(btn => {
      btn.addEventListener('click', () => {
        const next = Number(btn.dataset.page);
        if (next >= 1 && next <= totalPages && next !== currentPage) {
          currentPage = next;
          renderBlog(data);
          window.AtelierUI.initReveals();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      });
    });

    /* Deep link support ?post=<slug> */
    const params = new URLSearchParams(location.search);
    const slug = params.get('post');
    if (slug && !window.__openedDeepPost) {
      const target = posts.find(p => p.slug === slug);
      if (target) {
        window.__openedDeepPost = true;
        window.AtelierUI.openBlogModal(target);
      }
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    window.AtelierUI.bootShell(renderBlog);
  });
})();
