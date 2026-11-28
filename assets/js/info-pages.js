/* Atelier Corium — Utility Info Pages Controller (Comandă, Livrare, Termeni) */
(function () {
  const CONTENT = {
    comanda: {
      eyebrow: { ro: 'Comandă Personalizată', en: 'Bespoke Commission' },
      title: { ro: 'Cum comanzi geanta ta unicat 👜', en: 'How to commission your one-of-a-kind bag 👜' },
      lead: {
        ro: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fiecare comandă începe printr-un dialog personal, astfel încât geanta ta să fie croită exact după nevoile și stilul tău.',
        en: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Every order starts with a personal conversation so your bag is tailored around your daily life.'
      },
      sections: [
        {
          h_ro: '1. Alegem împreună modelul și pielea 🎨', h_en: '1. Choosing silhouette & leather 🎨',
          p_ro: 'Vestibulum vitae sapien in lacus varius dignissim. Poți porni de la unul dintre modelele din pagina Produse sau de la o idee nouă. Îți trimitem fotografii reale cu pieile disponibile la lumină naturală.',
          p_en: 'Vestibulum vitae sapien in lacus varius dignissim. Start from any piece in our Products catalog or share a fresh idea. We send natural-daylight photos of available hides.'
        },
        {
          h_ro: '2. Personalizare interioară & monogramă ✨', h_en: '2. Interior layout & monogram ✨',
          p_ro: 'Quisque porta, magna a rhoncus cursus, neque ligula facilisis enim. Stabilim lungimea baretei, buzunarele interioare și ștanțarea discretă a inițialelor tale.',
          p_en: 'Quisque porta, magna a rhoncus cursus. We tailor strap drop, interior pockets, and discreet blind-debossed initials.'
        },
        {
          h_ro: '3. Execuție 100% manuală în atelierul din Neamț 🪡', h_en: '3. 100% handmade in our Neamț atelier 🪡',
          p_ro: 'Durata de realizare este de regulă 7–14 zile lucrătoare, în funcție de complexitatea cusăturilor. Îți trimitem imagini din timpul lucrului.',
          p_en: 'Typical crafting time is 7–14 business days depending on hand-stitching complexity. We gladly share workbench progress photos.'
        }
      ],
      cta_ro: 'Începe comanda ta', cta_en: 'Start your order', cta_href: '/contact?comanda=unicat'
    },
    livrare: {
      eyebrow: { ro: 'Expediere & Ambalare', en: 'Packaging & Shipping' },
      title: { ro: 'Livrare cu grijă din Neamț oriunde în lume 📦', en: 'Careful delivery from Neamț everywhere 📦' },
      lead: {
        ro: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fiecare geantă pleacă din atelierul nostru protejată într-un săculeț de in natural și cutie rigidă reciclată.',
        en: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Every bag leaves our workshop nestled in a hand-sewn linen dust bag and sturdy kraft box.'
      },
      sections: [
        {
          h_ro: 'Livrare în România 🇷🇴', h_en: 'Delivery across Romania 🇷🇴',
          p_ro: 'Expediem prin curier rapid cu verificare la livrare (24–48 ore de la finalizarea genții). Livrarea este gratuită pentru toate gențile unicat realizate la comandă.',
          p_en: 'Shipped via express courier (24–48h once completed). Complimentary shipping on all bespoke handcrafted bags within Romania.'
        },
        {
          h_ro: 'Livrare în Uniunea Europeană & Internațional 🌍', h_en: 'EU & International Shipping 🌍',
          p_ro: 'Integer posuere erat a ante venenatis dapibus posuere velit aliquet. Expediem asigurat în întreaga Europă, cu număr de urmărire (AWB) oferit imediat după expediere.',
          p_en: 'Integer posuere erat a ante venenatis dapibus. Insured tracked shipping throughout the European Union and worldwide.'
        },
        {
          h_ro: 'Ridicare personală din atelier ☕', h_en: 'Personal Atelier Pickup ☕',
          p_ro: 'Dacă ești în zona județului Neamț, ne face o bucurie deosebită să ne cunoaștem personal și să îți înmânăm geanta direct în atelier.',
          p_en: 'If you are in Neamț County, we would be delighted to welcome you to our family workshop in person.'
        }
      ],
      cta_ro: 'Întreabă-ne despre livrare', cta_en: 'Ask about shipping', cta_href: '/contact'
    },
    termeni: {
      eyebrow: { ro: 'Transparență & GDPR', en: 'Transparency & GDPR' },
      title: { ro: 'Termeni, condiții și protecția datelor (GDPR) 📜', en: 'Terms, Conditions & GDPR Privacy 📜' },
      lead: {
        ro: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Respectăm în totalitate intimitatea și datele personale ale fiecărui vizitator conform Regulamentului (UE) 2016/679 (GDPR).',
        en: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. We strictly respect your privacy in compliance with EU Regulation 2016/679 (GDPR).'
      },
      sections: [
        {
          h_ro: '1. Produse lucrate manual la comandă', h_en: '1. Bespoke handmade pieces',
          p_ro: 'Datorită caracterului unic al pielii naturale tăbăcite vegetal și execuției 100% manuale, micile variații de granulație sau nuanță reprezintă amprenta autenticității.',
          p_en: 'Because vegetable-tanned leather is a natural material worked 100% by hand, subtle variations in grain and tone attest to true authenticity.'
        },
        {
          h_ro: '2. Protecția datelor cu caracter personal (GDPR)', h_en: '2. Personal Data Protection (GDPR)',
          p_ro: 'Datele transmise prin formularul de contact (nume, email, telefon, detalii comandă) sunt utilizate exclusiv pentru a răspunde solicitării tale și nu sunt vândute niciodată terților. Ai dreptul de acces, rectificare și ștergere în orice moment.',
          p_en: 'Data submitted via our contact form is used solely to respond to your inquiry and is never sold to third parties. You may request access, correction, or deletion at any time.'
        },
        {
          h_ro: '3. Cookie-uri și Google Analytics', h_en: '3. Cookies & Google Analytics',
          p_ro: 'Site-ul folosește cookie-uri esențiale (temă, limbă) și încarcă Google Analytics 4 DOAR după exprimarea consimțământului tău explicit în bannerul de cookie-uri. Poți schimba preferințele oricând din subsolul paginii.',
          p_en: 'This website uses strictly essential storage for theme/language and loads Google Analytics 4 ONLY after your explicit consent. You may update your choice anytime from the footer.'
        }
      ],
      cta_ro: 'Contactează-ne pentru detalii', cta_en: 'Contact us for details', cta_href: '/contact'
    }
  };

  function renderInfo() {
    const main = document.getElementById('main-content');
    if (!main) return;
    const key = document.body.dataset.infoPage || 'comanda';
    const doc = CONTENT[key] || CONTENT.comanda;
    const lang = window.AtelierI18n.getLang();
    const { esc, bagCTA } = window.AtelierUI;

    main.innerHTML = `
      <section class="page-hero">
        <div class="container page-hero__inner">
          <span class="eyebrow">${esc(doc.eyebrow[lang])}</span>
          <h1>${esc(doc.title[lang])}</h1>
          <p class="page-hero__lead">${esc(doc.lead[lang])}</p>
        </div>
      </section>
      <section class="container prose-section">
        <div class="stitched-card prose-card">
          ${doc.sections.map(s => `
            <h2>${esc(s[`h_${lang}`])}</h2>
            <p>${esc(s[`p_${lang}`])}</p>
          `).join('')}
          <div style="margin-top:26px;">
            ${bagCTA(doc[`cta_${lang}`], doc.cta_href)}
          </div>
        </div>
      </section>
    `;
  }

  document.addEventListener('DOMContentLoaded', () => {
    window.AtelierUI.bootShell(renderInfo);
  });
})();
