/* Atelier Corium — API Client (Cloudflare Pages Functions + D1 with seamless local fallback) */
(function () {
  const LOCAL_OVERRIDE_KEY = 'atelier_cms_local_data_v1';
  const LOCAL_INQUIRIES_KEY = 'atelier_local_inquiries_v1';

  let cachedContent = null;
  let liveApiAvailable = false;

  function cloneSeed() {
    return JSON.parse(JSON.stringify(window.ATELIER_SEED));
  }

  function getLocalData() {
    try {
      const raw = localStorage.getItem(LOCAL_OVERRIDE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return cloneSeed();
  }

  function saveLocalData(data) {
    try { localStorage.setItem(LOCAL_OVERRIDE_KEY, JSON.stringify(data)); } catch (_) {}
    cachedContent = data;
  }

  async function fetchContent(forceRefresh = false) {
    if (cachedContent && !forceRefresh) return cachedContent;

    try {
      const url = forceRefresh ? `/api/content?_t=${Date.now()}` : '/api/content';
      const res = await fetch(url, { headers: { Accept: 'application/json' }, cache: forceRefresh ? 'no-store' : 'default' });
      if (res.ok) {
        const ct = res.headers.get('content-type') || '';
        if (ct.includes('application/json')) {
          const data = await res.json();
          if (data && data.settings && Array.isArray(data.products)) {
            liveApiAvailable = true;
            cachedContent = data;
            return data;
          }
        }
      }
    } catch (_) {
      /* Static preview fallback */
    }

    liveApiAvailable = false;
    cachedContent = getLocalData();
    return cachedContent;
  }

  async function submitInquiry(payload) {
    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        const data = await res.json();
        return { ok: true, mode: 'd1', data };
      }
    } catch (_) {}

    /* Fallback save for local static preview */
    try {
      const list = JSON.parse(localStorage.getItem(LOCAL_INQUIRIES_KEY) || '[]');
      list.unshift({
        id: Date.now(),
        ...payload,
        status: 'nou',
        created_at: new Date().toISOString()
      });
      localStorage.setItem(LOCAL_INQUIRIES_KEY, JSON.stringify(list));
    } catch (_) {}
    return { ok: true, mode: 'local' };
  }

  async function submitTestimonial(payload) {
    try {
      const res = await fetch('/api/testimonials', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        const data = await res.json();
        cachedContent = null;
        return { ok: true, mode: 'd1', data };
      }
      const errData = await res.json().catch(() => ({}));
      if (res.status >= 400 && res.status < 500) {
        return { ok: false, error: errData.error || 'Date invalide.' };
      }
    } catch (_) {}

    /* Fallback save for local static preview */
    const local = getLocalData();
    const item = {
      id: Date.now(),
      first_name: payload.first_name,
      avatar_seed: (payload.first_name || 'A').charAt(0).toUpperCase(),
      bag_model: payload.bag_model,
      quote_ro: payload.quote_ro,
      quote_en: '',
      image_url: payload.image_url || '',
      sort_order: 0
    };
    local.testimonials = [item, ...(local.testimonials || [])];
    saveLocalData(local);
    return { ok: true, mode: 'local', data: item };
  }

  function isLiveApi() {
    return liveApiAvailable;
  }

  window.AtelierAPI = {
    fetchContent,
    submitInquiry,
    submitTestimonial,
    getLocalData,
    saveLocalData,
    isLiveApi,
    LOCAL_INQUIRIES_KEY
  };
})();
