/* Atelier Corium — Bilingual RO/EN Internationalization */
(function () {
  const STORAGE_KEY = 'atelier_lang';

  const DICT = {
    ro: {
      skip_to_content: 'Sari la conținut',
      nav_home: 'Acasă',
      nav_products: 'Produse',
      nav_process: 'Proces',
      nav_blog: 'Blog',
      nav_contact: 'Contact',
      nav_testimonials: 'Testimoniale',
      menu_open: 'Deschide meniul',
      theme_switch_dark: 'Comută pe modul întunecat',
      theme_switch_light: 'Comută pe modul luminos',
      hero_badge: '100% Lucrat Manual · Neamț',
      hero_scroll: 'Descoperă atelierul',
      cta_explore_products: 'Vezi toate gențile',
      cta_explore_process: 'Descoperă procesul',
      cta_read_article: 'Citește articolul',
      cta_order_bag: 'Comandă',
      cta_start_story: 'Începe povestea genții tale',
      cta_testimonials_page: 'Vezi toate testimonialele',
      process_hero_badge: '🪡 Atelier de familie · 100% manual',
      testimonials_eyebrow: 'Voces Clientium',
      testimonials_title: 'Gânduri și povești de la clienții noștri 💬',
      testimonials_intro: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fiecare geantă pleacă din atelierul nostru cu o poveste și se întoarce prin cuvintele celor care o poartă zi de zi. Dacă ai deja o geantă realizată de noi, ne-ar bucura nespus să lași un gând mai jos! ✨',
      test_form_title: 'Lasă un testimonial 💛',
      test_field_name: 'Prenumele tău *',
      test_field_model: 'Modelul genții *',
      test_field_quote: 'Testimonialul tău (maxim 500 caractere) *',
      test_field_photo: 'Adaugă o fotografie cu geanta ta (opțional, 1 imagine)',
      test_remove_photo: 'Elimină fotografia',
      test_submit_btn: 'Publică testimonialul',
      test_sent_ok: 'Mulțumim din suflet! Testimonialul tău a fost publicat. ✨',
      test_sent_err: 'Te rugăm să completezi prenumele, modelul genții și testimonialul (maxim 500 caractere).',
      eyebrow_products: 'Colecție artizanală',
      eyebrow_process: 'Meșteșug manual',
      eyebrow_blog: 'Jurnal & povești',
      eyebrow_testimonials: 'Gânduri de la clienți',
      footer_col1: 'Informații utile',
      footer_order: 'Comandă',
      footer_process: 'Proces realizare',
      footer_delivery: 'Livrare',
      footer_terms: 'Termeni și condiții',
      footer_contact: 'Contact',
      footer_col2: 'Urmărește-ne pe',
      footer_col3: 'Despre noi',
      footer_map_badge: '📍 Județul Neamț, România',
      footer_cookies: 'Setări Cookie-uri (GDPR)',
      footer_admin: 'CMS Atelier',
      footer_rights: 'Toate drepturile rezervate · Lucrat 100% manual în Neamț.',
      products_eyebrow: 'Catalog Unicat',
      products_title: 'Genți create pe măsura poveștii tale',
      products_intro: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum vitae sapien in lacus varius dignissim. Fiecare model de mai jos poate fi personalizat în nuanța de piele, dimensiunea și compartimentarea dorită — click pe orice fotografie pentru a o admira mărită. 👜',
      zoom_hint: '🔍 Mărește',
      spec_hours: 'lucru manual',
      prev_page: '← Înapoi',
      next_page: 'Înainte →',
      process_eyebrow: 'Firul Poveștii',
      process_title: 'De la o bucată de piele nobilă la geanta ta pentru o viață',
      process_intro: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Derulează încet și urmărește acul cu ață de in cerată prin fiecare etapă a atelierului nostru din Neamț — fără mașini industriale, doar răbdare, mâini calde și unelte cu suflet. 🪡',
      swatch_heading: 'Atinge nuanțele noastre de piele tăbăcită vegetal:',
      artisan_note_label: 'Notă din atelier:',
      tools_label: 'Unelte folosite:',
      process_cta_title: 'Fiecare geantă începe cu o conversație caldă ✨',
      process_cta_desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Spune-ne ce visezi să porți zilnic și vom schița împreună tiparul tău unic.',
      blog_eyebrow: 'Diarium Officinae',
      blog_title: 'Jurnal de piele, ață cerată și meșteșug tihnit',
      blog_intro: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus posuere velit aliquet. Aici adunăm povești din atelier, sfaturi pentru îngrijirea pielii naturale și crâmpeie din viața micii noastre afaceri de familie. ✍️',
      by_author: 'De',
      min_read: 'min citire',
      contact_eyebrow: 'Atelierul din Neamț',
      contact_title: 'Hai să povestim despre geanta ta unicat 💌',
      contact_intro: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fie că ai deja o schiță în minte sau vrei doar să ne cunoști și să atingi eșantioanele de piele, ne bucurăm nespus să ne scrii.',
      atelier_open_badge: '🧵 Atelier de familie · Răspundem cu drag',
      copy_btn: 'Copiază',
      copied_toast: 'Copiat în clipboard! ✨',
      composer_title: 'Compune mesajul sau schițează ideea genții tale',
      field_topic: 'Despre ce dorești să vorbim?',
      topic_order: 'Comandă geantă unicat 👜',
      topic_question: 'Întrebare generală ✉️',
      topic_visit: 'Programare vizită atelier ☕',
      field_leather: 'Nuanță de piele preferată (opțional)',
      field_model: 'Siluetă orientativă (opțional)',
      field_name: 'Numele tău *',
      field_email: 'Adresa de email *',
      field_phone: 'Telefon (opțional)',
      field_message: 'Povestește-ne ideea sau întrebarea ta *',
      btn_send_inquiry: 'Trimite mesajul către atelier',
      inquiry_sent: 'Mulțumim din suflet! Mesajul tău a ajuns în atelierul nostru. 💛',
      inquiry_error: 'Te rugăm să completezi numele, emailul și mesajul.',
      gdpr_title: 'Confidențialitate & Cookie-uri (GDPR) 🍪',
      gdpr_desc: 'Folosim cookie-uri strict esențiale pentru funcționarea site-ului și, doar cu acordul tău explicit, Google Analytics pentru a înțelege cum îmbunătățim experiența în atelierul nostru online.',
      gdpr_accept_all: 'Acceptă tot',
      gdpr_essential_only: 'Doar esențiale',
      gdpr_customize: 'Personalizează',
      gdpr_save: 'Salvează preferințele',
      gdpr_cat_essential: 'Cookie-uri strict esențiale (temă, limbă, securitate)',
      gdpr_cat_analytics: 'Google Analytics 4 (statistici anonimizate de vizitare)',
      always_active: 'Mereu active'
    },
    en: {
      skip_to_content: 'Skip to content',
      nav_home: 'Home',
      nav_products: 'Products',
      nav_process: 'Process',
      nav_blog: 'Blog',
      nav_contact: 'Contact',
      nav_testimonials: 'Testimonials',
      menu_open: 'Open menu',
      theme_switch_dark: 'Switch to dark mode',
      theme_switch_light: 'Switch to light mode',
      hero_badge: '100% Handmade · Neamț, RO',
      hero_scroll: 'Explore the atelier',
      cta_explore_products: 'Explore all bags',
      cta_explore_process: 'Discover the craft',
      cta_read_article: 'Read full story',
      cta_order_bag: 'Order now',
      cta_start_story: 'Start your bag’s story',
      cta_testimonials_page: 'See all testimonials',
      process_hero_badge: '🪡 Family atelier · 100% handmade',
      testimonials_eyebrow: 'Voces Clientium',
      testimonials_title: 'Carried stories & words from our clients 💬',
      testimonials_intro: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Every handmade bag carries its owner’s story. If you already carry one of our bespoke creations, share your thoughts and an optional photo below! ✨',
      test_form_title: 'Leave a testimonial 💛',
      test_field_name: 'Your first name *',
      test_field_model: 'Bag model *',
      test_field_quote: 'Your testimonial (max 500 characters) *',
      test_field_photo: 'Add a photo of your bag (optional, 1 image)',
      test_remove_photo: 'Remove photo',
      test_submit_btn: 'Publish testimonial',
      test_sent_ok: 'Thank you warmly! Your testimonial has been published. ✨',
      test_sent_err: 'Please fill in your first name, bag model, and testimonial (max 500 characters).',
      eyebrow_products: 'Artisan Collection',
      eyebrow_process: 'Handmade Craft',
      eyebrow_blog: 'Journal & Stories',
      eyebrow_testimonials: 'Words from Clients',
      footer_col1: 'Useful Information',
      footer_order: 'Order',
      footer_process: 'Craft Process',
      footer_delivery: 'Delivery',
      footer_terms: 'Terms & Conditions',
      footer_contact: 'Contact',
      footer_col2: 'Follow Us',
      footer_col3: 'About Us',
      footer_map_badge: '📍 Neamț County, Romania',
      footer_cookies: 'Cookie Settings (GDPR)',
      footer_admin: 'Atelier CMS',
      footer_rights: 'All rights reserved · 100% handmade in Neamț, Romania.',
      products_eyebrow: 'Bespoke Catalog',
      products_title: 'Bags tailored around your story',
      products_intro: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum vitae sapien in lacus varius dignissim. Every silhouette below can be tailored in leather shade, dimensions, and interior pockets — click any photograph to inspect it up close. 👜',
      zoom_hint: '🔍 Enlarge',
      spec_hours: 'handcrafted',
      prev_page: '← Previous',
      next_page: 'Next →',
      process_eyebrow: 'The Artisan’s Thread',
      process_title: 'From a noble hide to your lifelong companion',
      process_intro: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Scroll slowly and follow our waxed linen thread stitch by stitch through our Neamț family workshop — no industrial machines, only patience and warm hands. 🪡',
      swatch_heading: 'Inspect our vegetable-tanned leather shades:',
      artisan_note_label: 'Atelier note:',
      tools_label: 'Tools used:',
      process_cta_title: 'Every bespoke bag begins with a warm conversation ✨',
      process_cta_desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Tell us what you carry each day and we will draft a one-of-a-kind pattern just for you.',
      blog_eyebrow: 'Diarium Officinae',
      blog_title: 'Journal of leather, waxed thread & slow craft',
      blog_intro: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus posuere velit aliquet. Stories from our workbench, leather care rituals, and quiet moments from our family business. ✍️',
      by_author: 'By',
      min_read: 'min read',
      contact_eyebrow: 'Neamț Atelier',
      contact_title: 'Let’s talk about your bespoke bag 💌',
      contact_intro: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Whether you already have a sketch in mind or simply wish to explore our vegetable-tanned swatches, we’d love to hear from you.',
      atelier_open_badge: '🧵 Family atelier · Warm replies guaranteed',
      copy_btn: 'Copy',
      copied_toast: 'Copied to clipboard! ✨',
      composer_title: 'Compose your note or sketch your bag idea',
      field_topic: 'What would you like to talk about?',
      topic_order: 'Commission a bespoke bag 👜',
      topic_question: 'General question ✉️',
      topic_visit: 'Book an atelier visit ☕',
      field_leather: 'Preferred leather shade (optional)',
      field_model: 'Preferred silhouette (optional)',
      field_name: 'Your name *',
      field_email: 'Email address *',
      field_phone: 'Phone (optional)',
      field_message: 'Share your idea or question *',
      btn_send_inquiry: 'Send message to atelier',
      inquiry_sent: 'Thank you warmly! Your message has reached our atelier. 💛',
      inquiry_error: 'Please fill in your name, email, and message.',
      gdpr_title: 'Privacy & Cookies (GDPR) 🍪',
      gdpr_desc: 'We use strictly essential cookies for core site preferences and, only with your explicit consent, Google Analytics to understand how to improve our online atelier.',
      gdpr_accept_all: 'Accept all',
      gdpr_essential_only: 'Essential only',
      gdpr_customize: 'Customize',
      gdpr_save: 'Save preferences',
      gdpr_cat_essential: 'Strictly essential cookies (theme, language, security)',
      gdpr_cat_analytics: 'Google Analytics 4 (anonymized visit analytics)',
      always_active: 'Always active'
    }
  };

  function getLang() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'ro') return saved;
    } catch (_) {}
    return 'ro';
  }

  function setLang(lang) {
    const clean = lang === 'en' ? 'en' : 'ro';
    try { localStorage.setItem(STORAGE_KEY, clean); } catch (_) {}
    document.documentElement.lang = clean;
    document.dispatchEvent(new CustomEvent('atelier:langchange', { detail: { lang: clean } }));
  }

  function t(key) {
    const lang = getLang();
    return (DICT[lang] && DICT[lang][key]) || DICT.ro[key] || key;
  }

  function pick(obj, baseField) {
    if (!obj) return '';
    const lang = getLang();
    return obj[`${baseField}_${lang}`] || obj[`${baseField}_ro`] || obj[baseField] || '';
  }

  function setting(settingsObj, key) {
    if (!settingsObj || !settingsObj[key]) return '';
    const lang = getLang();
    const entry = settingsObj[key];
    if (typeof entry === 'string') return entry;
    return entry[lang] || entry.ro || '';
  }

  document.documentElement.lang = getLang();
  window.AtelierI18n = { getLang, setLang, t, pick, setting };
})();
