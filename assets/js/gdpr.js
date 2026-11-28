/* Atelier Corium — GDPR Cookie Consent + Google Analytics 4 (Consent Mode v2) */
(function () {
  const CONSENT_KEY = 'atelier_gdpr_consent_v1';
  let gaLoaded = false;

  function getConsent() {
    try {
      const raw = localStorage.getItem(CONSENT_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return null;
  }

  function saveConsent(analyticsAllowed) {
    const record = {
      essential: true,
      analytics: Boolean(analyticsAllowed),
      timestamp: new Date().toISOString(),
      version: 1
    };
    try { localStorage.setItem(CONSENT_KEY, JSON.stringify(record)); } catch (_) {}
    applyConsentToGA(record);
    return record;
  }

  function applyConsentToGA(consent) {
    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    window.gtag = window.gtag || gtag;

    if (!consent || !consent.analytics) {
      gtag('consent', 'default', {
        analytics_storage: 'denied',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied'
      });
      return;
    }

    gtag('consent', 'update', {
      analytics_storage: 'granted',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied'
    });

    const gaId = window.__ATELIER_GA_ID__;
    if (gaId && /^G-[A-Z0-9]+$/i.test(gaId) && !gaLoaded) {
      gaLoaded = true;
      const script = document.createElement('script');
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
      document.head.appendChild(script);
      gtag('js', new Date());
      gtag('config', gaId, { anonymize_ip: true });
    }
  }

  function renderBanner(forceOpen = false) {
    const t = window.AtelierI18n.t;
    let el = document.getElementById('gdpr-banner');
    if (!el) {
      el = document.createElement('aside');
      el.id = 'gdpr-banner';
      el.className = 'gdpr-banner';
      el.setAttribute('role', 'dialog');
      el.setAttribute('aria-label', t('gdpr_title'));
      document.body.appendChild(el);
    }

    const existing = getConsent();
    const analyticsChecked = existing ? existing.analytics : false;

    el.innerHTML = `
      <div class="gdpr-banner__text">
        <h3>${t('gdpr_title')}</h3>
        <p>${t('gdpr_desc')}</p>
      </div>
      <div class="gdpr-banner__actions">
        <button type="button" class="gdpr-btn gdpr-btn--primary" id="gdpr-accept-all">${t('gdpr_accept_all')}</button>
        <button type="button" class="gdpr-btn" id="gdpr-essential-only">${t('gdpr_essential_only')}</button>
        <button type="button" class="gdpr-btn" id="gdpr-customize-btn">${t('gdpr_customize')}</button>
      </div>
      <div class="gdpr-prefs" id="gdpr-prefs-panel">
        <div class="gdpr-toggle-row">
          <span>${t('gdpr_cat_essential')}</span>
          <strong>${t('always_active')}</strong>
        </div>
        <label class="gdpr-toggle-row">
          <span>${t('gdpr_cat_analytics')}</span>
          <input type="checkbox" id="gdpr-analytics-check" ${analyticsChecked ? 'checked' : ''} />
        </label>
        <div>
          <button type="button" class="gdpr-btn gdpr-btn--primary" id="gdpr-save-prefs">${t('gdpr_save')}</button>
        </div>
      </div>
    `;

    el.querySelector('#gdpr-accept-all').onclick = () => {
      saveConsent(true);
      el.classList.remove('is-visible');
    };
    el.querySelector('#gdpr-essential-only').onclick = () => {
      saveConsent(false);
      el.classList.remove('is-visible');
    };
    el.querySelector('#gdpr-customize-btn').onclick = () => {
      el.querySelector('#gdpr-prefs-panel').classList.toggle('is-open');
    };
    el.querySelector('#gdpr-save-prefs').onclick = () => {
      const checked = el.querySelector('#gdpr-analytics-check').checked;
      saveConsent(checked);
      el.classList.remove('is-visible');
    };

    if (forceOpen || !existing) {
      el.classList.add('is-visible');
    } else {
      el.classList.remove('is-visible');
    }
  }

  function initGDPR(gaMeasurementId) {
    window.__ATELIER_GA_ID__ = (gaMeasurementId || '').trim();
    const consent = getConsent();
    applyConsentToGA(consent);
    renderBanner(false);
  }

  window.AtelierGDPR = {
    init: initGDPR,
    openPreferences: () => renderBanner(true)
  };

  document.addEventListener('atelier:langchange', () => {
    const el = document.getElementById('gdpr-banner');
    if (el) {
      const wasVisible = el.classList.contains('is-visible');
      renderBanner(wasVisible);
    }
  });
})();
