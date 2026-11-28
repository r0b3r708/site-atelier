-- Atelier Corium — Phase I Seed Data (Latin placeholder copy + curated atelier imagery)

INSERT OR IGNORE INTO site_settings (key, value_ro, value_en) VALUES
  ('brand_name', 'Atelier Corium', 'Atelier Corium'),
  ('brand_tagline', 'Ars Corii · Neamț', 'Ars Corii · Neamț'),
  ('hero_motto', 'Manus quae corium tangit, historiam aeternam consuit. 🧵', 'Manus quae corium tangit, historiam aeternam consuit. 🧵'),
  ('hero_intro', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum vitae sapien in lacus varius dignissim. Quisque porta, magna a rhoncus cursus, neque ligula facilisis enim, ut tempus arcu velit ac libero. Singulae perae manu nostra finguntur, cum patientia et reverentia erga materiam nobilem.', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum vitae sapien in lacus varius dignissim. Quisque porta, magna a rhoncus cursus, neque ligula facilisis enim, ut tempus arcu velit ac libero. Every bespoke piece is cut, stitched, and finished wholly by hand.'),
  ('principle_1_title', 'I. Unica Singulis', 'I. Unica Singulis'),
  ('principle_1_desc', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla duo exemplaria umquam eadem sunt. ✨', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. No two handcrafted pieces are ever identical. ✨'),
  ('principle_2_title', 'II. Sutura Manualis', 'II. Sutura Manualis'),
  ('principle_2_desc', 'Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Duabus acubus et filo cerato consuta. 🪡', 'Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Two-needle waxed linen saddle stitching. 🪡'),
  ('principle_3_title', 'III. Corium Nobile', 'III. Corium Nobile'),
  ('principle_3_desc', 'Ut enim ad minim veniam, quis nostrud exercitation. Materia naturalis quae cum annis pulchrior fit. 🌿', 'Ut enim ad minim veniam, quis nostrud exercitation. Vegetable-tanned leather that deepens in patina with time. 🌿'),
  ('home_products_title', 'Opus & Creatio — Colecția Unicat', 'Opus & Creatio — Bespoke Collection'),
  ('home_products_text', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero. Sed cursus ante dapibus diam. Sed nisi. Nulla quis sem at nibh elementum imperdiet. Duis sagittis ipsum praesent mauris fusce nec tellus sed augue semper porta.', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero. Sed cursus ante dapibus diam. Each silhouette begins as a conversation and matures into a lifelong companion.'),
  ('home_process_title', 'Ars Manuum — Meșteșugul Nostru', 'Ars Manuum — The Handmade Process'),
  ('home_process_text', 'Curabitur sodales ligula in libero. Sed dignissim lacinia nunc. Curabitur tortor. Pellentesque nibh. Aenean quam. In scelerisque sem at dolor. Maecenas mattis sed convallis tristique sem proin ut ligula vel nunc egestas porttitor.', 'Curabitur sodales ligula in libero. Sed dignissim lacinia nunc. From raw vegetable-tanned hides and kraft patterns to beeswax-burnished edges, every gesture is unhurried.'),
  ('home_blog_title', 'Diarium Officinae — Jurnal de Atelier', 'Diarium Officinae — Atelier Journal'),
  ('home_blog_text', 'Morbi lectus risus, iaculis vel, suscipit quis, luctus non, massa. Fusce ac turpis quis ligula lacinia aliquet.', 'Morbi lectus risus, iaculis vel, suscipit quis, luctus non, massa. Stories of leather, patina, tools, and slow craftsmanship.'),
  ('home_testimonials_title', 'Voces Clientium — Povești Purtate', 'Voces Clientium — Carried Stories'),
  ('contact_company', 'PFA Atelier Corium Artizanat', 'PFA Atelier Corium Craft Studio'),
  ('contact_cui', 'CUI: RO00000000 · Reg. Com.: F27/000/2026', 'VAT: RO00000000 · Reg.: F27/000/2026'),
  ('contact_address', 'Str. Meșteșugarilor nr. 14, Piatra-Neamț, Jud. Neamț, România', '14 Meșteșugarilor St., Piatra-Neamț, Neamț County, Romania'),
  ('contact_phone', '+40 740 000 000', '+40 740 000 000'),
  ('contact_email', 'atelier@corium-neamt.ro', 'atelier@corium-neamt.ro'),
  ('contact_hours', 'Luni – Vineri: 09:30 – 18:00 · Sâmbătă: cu programare', 'Mon – Fri: 09:30 – 18:00 · Saturday: by appointment'),
  ('social_facebook', 'https://facebook.com/', 'https://facebook.com/'),
  ('social_instagram', 'https://instagram.com/', 'https://instagram.com/'),
  ('ga_measurement_id', '', '');

INSERT OR IGNORE INTO products (id, slug, title_ro, title_en, description_ro, description_en, leather_ro, leather_en, dimensions, stitch_hours, image_url, image_alt_ro, image_alt_en, featured, sort_order) VALUES
  (1, 'pera-aurelia-cognac', 'Pera Aurelia — Cognac', 'Pera Aurelia — Cognac',
   'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed posuere consectetur est at lobortis. Aenean lacinia bibendum nulla sed consectetur. Cusută integral manual cu ață cerată de in și fitinguri din alamă periată. ✨',
   'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed posuere consectetur est at lobortis. Hand-stitched throughout with waxed linen thread and brushed solid brass hardware. ✨',
   'Piele tăbăcită vegetal · Cognac', 'Vegetable-tanned · Cognac', '34 × 27 × 13 cm', '16h', '/assets/images/bag-01.jpg', 'Geantă tote din piele naturală cognac cusută manual', 'Handmade cognac vegetable-tanned leather tote bag', 1, 1),
  (2, 'satchel-vespera-espresso', 'Vespera Satchel — Espresso', 'Vespera Satchel — Espresso',
   'Maecenas faucibus mollis interdum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Baretă împletită cu lanț fin de alamă și închidere clasică lucrată manual pentru purtare zilnică rafinată. 🤎',
   'Maecenas faucibus mollis interdum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Braided leather-and-brass strap with solid turn-lock clasp for effortless daily wear. 🤎',
   'Piele plină · Espresso', 'Full-grain leather · Espresso', '26 × 20 × 9 cm', '14h', '/assets/images/bag-02.jpg', 'Geantă crossbody espresso cu baretă lanț și piele', 'Handmade espresso crossbody leather satchel bag', 1, 2),
  (3, 'clutch-rubina-bordeaux', 'Rubina Envelope — Bordeaux', 'Rubina Envelope — Bordeaux',
   'Donec id elit non mi porta gravida at eget metus. Fusce dapibus, tellus ac cursus commodo, tortor mauris condimentum nibh. Marginea ceruită manual cu ceară de albine conferă un luciu cald și durabil. 🍷',
   'Donec id elit non mi porta gravida at eget metus. Fusce dapibus, tellus ac cursus commodo. Hand-burnished beeswax edges deliver a warm tactile sheen built to last generations. 🍷',
   'Piele vițel · Bordeaux', 'Calfskin leather · Burgundy', '25 × 15 × 4 cm', '9h', '/assets/images/bag-03.jpg', 'Plic de seară bordeaux lucrat manual din piele naturală', 'Handmade burgundy leather envelope clutch', 1, 3),
  (4, 'urna-silva-masliniu', 'Silva Bucket — Măsliniu', 'Silva Bucket — Olive',
   'Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor. Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Bază dublă întărită manual și șnur împletit din aceeași piele. 🌿',
   'Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor. Reinforced double-stitched base with hand-braided drawstring cord and solid brass eyelets. 🌿',
   'Piele vegetală · Măsliniu', 'Vegetable leather · Olive', '24 × 28 × 15 cm', '15h', '/assets/images/bag-04.jpg', 'Geantă tip sac măslinie din piele naturală', 'Handmade olive green leather bucket bag', 1, 4),
  (5, 'viator-melleus-caramel', 'Viator Rucsac — Caramel', 'Viator Backpack — Honey',
   'Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Catarame din alamă masivă, mâner superior modelat la cald și compartiment interior căptușit cu in nealbit. 🎒',
   'Cum sociis natoque penatibus et magnis dis parturient montes. Solid brass roller buckles, hand-molded top handle, and unbleached linen interior lining. 🎒',
   'Piele groasă șa · Caramel', 'Bridle saddle leather · Honey', '30 × 37 × 12 cm', '22h', '/assets/images/bag-05.jpg', 'Rucsac artizanal din piele caramel lucrat manual', 'Handmade honey-caramel leather artisan backpack', 1, 5),
  (6, 'noctua-minimal-carbune', 'Noctua Minimal — Cărbune', 'Noctua Minimal — Charcoal',
   'Etiam porta sem malesuada magna mollis euismod. Nullam quis risus eget urna mollis ornare vel eu leo. Contrast subtil între pielea mată neagră și cusătura manuală cu fir de in ecru. 🖤',
   'Etiam porta sem malesuada magna mollis euismod. Crisp contrast between matte charcoal leather and hand-sewn unbleached ecru linen thread. 🖤',
   'Piele mată · Negru Cărbune', 'Matte full-grain · Charcoal', '29 × 22 × 10 cm', '13h', '/assets/images/bag-06.jpg', 'Geantă neagră minimalistă cu cusătură contrast', 'Handmade matte charcoal minimalist leather bag', 1, 6),
  (7, 'atelier-magna-cognac', 'Magna Atelier — Ediție Unicat', 'Magna Atelier — Bespoke Edition',
   'Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Integer posuere erat a ante venenatis dapibus posuere velit aliquet. Realizată exclusiv pe dimensiunile și preferințele interioare ale clienteii. 🪡',
   'Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Tailored entirely around your daily essentials, interior pocket layout, and custom monogram. 🪡',
   'Piele tăbăcită vegetal · Cognac Cald', 'Vegetable-tanned · Warm Cognac', '36 × 29 × 14 cm', '19h', '/assets/images/hero-bag.jpg', 'Geantă structurată cognac de atelier pe masă de stejar', 'Bespoke structured cognac leather handbag on oak bench', 0, 7),
  (8, 'clara-tote-natural', 'Clara Tote — Nisipiu', 'Clara Tote — Natural Tan',
   'Aenean eu leo quam. Pellentesque ornare sem lacinia quam venenatis vestibulum. Cras mattis consectetur purus sit amet fermentum. O piesă senină, ușoară și rezistentă, cu patină care înflorește la soare. ☀️',
   'Aenean eu leo quam. Pellentesque ornare sem lacinia quam venenatis vestibulum. Effortlessly light yet heirloom-strong, developing a honeyed patina in sunlight. ☀️',
   'Piele naturală · Nisipiu', 'Natural veg-tan · Sand', '35 × 28 × 12 cm', '15h', '/assets/images/bag-01.jpg', 'Geantă tote naturală din piele lucrată manual', 'Natural sand leather handmade tote bag', 0, 8),
  (9, 'serena-crossbody-castaniu', 'Serena Crossbody — Castaniu', 'Serena Crossbody — Chestnut',
   'Duis mollis, est non commodo luctus, nisi erat porttitor ligula, eget lacinia odio sem nec elit. Forma compactă păstrează eleganța atemporală a marochinăriei europene clasice. 👜',
   'Duis mollis, est non commodo luctus, nisi erat porttitor ligula. Compact silhouette honoring classic European hand-stitched saddlecraft. 👜',
   'Piele naturală · Castaniu', 'Full-grain · Chestnut', '23 × 18 × 8 cm', '12h', '/assets/images/bag-02.jpg', 'Geantă crossbody castanie lucrată manual', 'Handmade chestnut crossbody leather bag', 0, 9),
  (10, 'aurora-evening-vin', 'Aurora Clutch — Vin Roșu', 'Aurora Clutch — Deep Wine',
   'Sed posuere consectetur est at lobortis. Vestibulum id ligula porta felis euismod semper. Cusută cu pas fin de 3mm și ștanțată subtil cu inițialele proprietarei la interior. 🌙',
   'Sed posuere consectetur est at lobortis. Fine 3mm stitch pitch with discreet blind-debossed owner initials tucked inside the flap. 🌙',
   'Piele fină · Vin Roșu', 'Fine calfskin · Deep Wine', '24 × 14 × 4 cm', '10h', '/assets/images/bag-03.jpg', 'Geantă plic vin roșu cu detalii din alamă', 'Handmade deep wine leather clutch with brass detail', 0, 10);

INSERT OR IGNORE INTO process_steps (id, roman_numeral, title_ro, title_en, subtitle_ro, subtitle_en, body_ro, body_en, artisan_note_ro, artisan_note_en, tools_ro, tools_en, image_url, sort_order) VALUES
  (1, 'I', 'Dialogus & Schița', 'Dialogue & Sketch', 'Începutul fiecărei genți unicat', 'Where every one-of-a-kind piece begins',
   'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Totul pornește de la o conversație tihnită: ce porți zilnic, ce nuanță îți aduce liniște, cât de lungă preferi bareta. Trasăm tiparul unic pe carton kraft gros, folosind compasul din alamă și liniarul de oțel.',
   'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Every commission opens with an unhurried conversation. We draft your dedicated pattern on heavy kraft card with brass dividers and steel rules.',
   'Niciun tipar nu este produs în serie — fiecare clientă primește proporțiile ei.',
   'No mass-produced templates — every bag is proportioned solely for you.',
   'Carton kraft, compas din alamă, creion de marochinărie',
   'Kraft board, brass dividers, artisan pencil',
   '/assets/images/process-01.jpg', 1),
  (2, 'II', 'Selectio Corii', 'Selecting the Hide', 'Alegerea pielii tăbăcite vegetal', 'Choosing vegetable-tanned leather',
   'Vestibulum id ligula porta felis euismod semper. Cercetăm fiecare bucată de piele naturală la lumină naturală de fereastră, atingându-i fibra, suplețea și granulația. Doar zonele cele mai dense și armonioase sunt alese pentru fața și bareta genții.',
   'Vestibulum id ligula porta felis euismod semper. We inspect each vegetable-tanned hide by natural window light, feeling its density, grain, and temper before selecting the finest cuts.',
   'Pielea naturală respiră și capătă o patină unică odată cu fiecare an purtat.',
   'Natural leather breathes and deepens into a signature patina over decades.',
   'Piei tăbăcite vegetal, lupă de fibră, eșantioane de culoare',
   'Vegetable-tanned hides, grain loupe, leather swatches',
   '/assets/images/blog-01.jpg', 2),
  (3, 'III', 'Sectio Manualis', 'Hand Cutting', 'Croirea cu cuțitul de marochinărie', 'Precision blade work by hand',
   'Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Fără prese industriale și fără matrițe de serie: fiecare piesă este croită cu mâna liberă, cu lamă ascuțită pe piatră fină, apoi subțiată ușor la margini pentru îmbinări elegante.',
   'Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Without industrial dies or presses, every panel is hand-cut with freshly honed Japanese steel and gently skived at the seams.',
   'O tăietură curată asigură o muchie care va rămâne netedă peste 20 de ani.',
   'A clean single-pass cut guarantees edges that stay smooth for decades.',
   'Cuțit japonez de piele, piatră de ascuțit, riglă de oțel',
   'Japanese leather knife, whetstone, steel straightedge',
   '/assets/images/process-03.jpg', 3),
  (4, 'IV', 'Sutura Equestris', 'Two-Needle Saddle Stitch', 'Cusătura manuală care nu se destramă', 'The stitch that never unravels',
   'Integer posuere erat a ante venenatis dapibus posuere velit aliquet. Prindem pielea în menghina de lemn și coasem fiecare punct manual, cu două ace și fir de in cerat. Spre deosebire de cusătura la mașină, fiecare nod este independent și indestructibil.',
   'Integer posuere erat a ante venenatis dapibus posuere velit aliquet. Clamped in our oak stitching pony, two needles pass waxed linen thread through every hand-punched hole — creating a lock-stitch stronger than any machine.',
   '~480 până la 900 de împunsături manuale pentru o singură geantă. 🪡',
   '~480 to 900 individual hand stitches go into a single bespoke bag. 🪡',
   'Menghină de lemn, sulă rombică, două ace boante, ață de in cerată',
   'Oak stitching pony, diamond awl, twin harness needles, waxed linen',
   '/assets/images/process-02.jpg', 4),
  (5, 'V', 'Finitio Marginum', 'Beeswax Edge Burnishing', 'Șlefuire și ceruire în straturi', 'Layered sanding and beeswax polishing',
   'Curabitur blandit tempus porttitor. Cras mattis consectetur purus sit amet fermentum. Marginile pielii sunt șlefuite progresiv, unse cu ceară naturală de albine din zona Neamțului și lustruite manual cu lemn de abanos până devin mătăsoase ca sticla.',
   'Curabitur blandit tempus porttitor. Every exposed edge is progressively sanded, nourished with local Neamț beeswax, and hand-burnished with ebony wood until silky smooth.',
   'Fiecare muchie trece prin cel puțin 5 etape de finisare manuală.',
   'Every edge passes through at least 5 hand-finishing passes.',
   'Ceară naturală de albine, lemn de abanos, hârtie abrazivă fină',
   'Natural beeswax, ebony burnisher, fine-grit abrasives',
   '/assets/images/process-03.jpg', 5),
  (6, 'VI', 'Sigillum & Traditio', 'Hardware & Heirloom Handoff', 'Feronerie din alamă și predare cu suflet', 'Solid brass finishing & personal delivery',
   'Donec ullamcorper nulla non metus auctor fringilla. Montăm manual niturile, cataramele și închizătorile din alamă masivă, ștanțăm subtil monograma aleasă și așezăm geanta într-un săculeț de in cusut în atelier, gata să înceapă povestea alături de tine. ✨',
   'Donec ullamcorper nulla non metus auctor fringilla. We set solid brass rivets and clasps by hand, blind-deboss your chosen monogram, and tuck the finished piece into a hand-sewn linen dust bag. ✨',
   'Fiecare geantă pleacă însoțită de certificatul de unicitate și ghidul de îngrijire.',
   'Every bag leaves with a signed uniqueness certificate and leather care guide.',
   'Feronerie alamă masivă, ștanță monogramă, săculeț din in natural',
   'Solid brass fittings, brass monogram stamp, natural linen dustbag',
   '/assets/images/hero-bag.jpg', 6);

INSERT OR IGNORE INTO blog_posts (id, slug, title_ro, title_en, excerpt_ro, excerpt_en, content_ro, content_en, author, published_date, image_url, reading_minutes) VALUES
  (1, 'ars-patinae-cum-imbatraneste-pielea', 'Ars Patinae: De ce pielea tăbăcită vegetal devine mai frumoasă în timp ✨', 'Ars Patinae: Why Vegetable-Tanned Leather Ages Like Fine Wood ✨',
   'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum vitae sapien in lacus varius dignissim. Descoperă povestea tăbăcirii lente cu taninuri din scoarță de stejar și cum lumina soarelui scrie istoria genții tale.',
   'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Discover how slow oak-bark tanning gives your handmade bag a living patina that deepens over decades.',
   'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum vitae sapien in lacus varius dignissim. Quisque porta, magna a rhoncus cursus, neque ligula facilisis enim, ut tempus arcu velit ac libero.

„Corium verum non senescit — maturescit.” 🌿

Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Integer posuere erat a ante venenatis dapibus posuere velit aliquet. Sed posuere consectetur est at lobortis. Aenean lacinia bibendum nulla sed consectetur.

### 1. Taninuri naturale și răbdare
Maecenas sed diam eget risus varius blandit sit amet non magna. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Donec ullamcorper nulla non metus auctor fringilla.

### 2. Îngrijirea blândă cu ceară de albine
Cras mattis consectetur purus sit amet fermentum. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. O picătură de balsam natural de două ori pe an hrănește fibra și păstrează suplețea atemporală. 👜',
   'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum vitae sapien in lacus varius dignissim. Quisque porta, magna a rhoncus cursus, neque ligula facilisis enim, ut tempus arcu velit ac libero.

“True leather does not grow old — it matures.” 🌿

Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Integer posuere erat a ante venenatis dapibus posuere velit aliquet.

### 1. Natural Tannins & Patience
Maecenas sed diam eget risus varius blandit sit amet non magna. Slow vegetable tanning preserves the living character of every hide.

### 2. Gentle Beeswax Care
Cras mattis consectetur purus sit amet fermentum. Twice a year, a soft touch of natural beeswax balm keeps the grain supple for generations. 👜',
   'Elena M.', '2026-11-18', '/assets/images/blog-01.jpg', 4),
  (2, 'sutura-equestris-secretul-celor-doua-ace', 'Sutura Equestris: De ce coasem manual fiecare punct cu două ace 🪡', 'Sutura Equestris: Why We Hand-Stitch Every Seam with Two Needles 🪡',
   'Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. O privire de aproape asupra celei mai rezistente cusături din marochinăria tradițională europeană.',
   'Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. A close look at traditional two-needle saddle stitching and why it outlasts any sewing machine.',
   'Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.

Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.

### Geometria nodului dublu
Curabitur blandit tempus porttitor. Chiar dacă, după zeci de ani, un fir s-ar uza într-un punct, celelalte puncte rămân blocate ferm în piele și nu se destramă niciodată.

### Ritmul liniștit al atelierului
Nullam id dolor id nibh ultricies vehicula ut id elit. Fiecare geantă poartă în cusătura ei orele tăcute de lucru din atelierul nostru din Neamț. 🧵',
   'Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.

### The Geometry of the Double Knot
Curabitur blandit tempus porttitor. Unlike machine lock-stitches, two needles crossing in every hole create an independent, unravelling-proof seam.

### The Quiet Rhythm of the Atelier
Nullam id dolor id nibh ultricies vehicula ut id elit. Every stitch carries hours of focused handwork in our Neamț family workshop. 🧵',
   'Radu M.', '2026-11-05', '/assets/images/process-02.jpg', 5),
  (3, 'o-dimineata-in-atelierul-nostru-din-neamt', 'O dimineață în atelierul nostru de familie din Neamț ☕', 'A Morning Inside Our Family Atelier in Neamț ☕',
   'Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor. Miros de cafea, lemn de stejar, ceară de albine și sunetul ritmic al ciocanului de lemn pe masa de lucru.',
   'Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor. Coffee, aged oak, beeswax, and the quiet rhythm of handcraft in the foothills of Neamț.',
   'Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor. Praesent commodo cursus magna, vel scelerisque nisl consectetur et.

Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. În fiecare dimineață deschidem ferestrele spre lumina blândă a Neamțului și așezăm pe masa de stejar tiparele zilei.

### Mică afacere, oameni adevărați
Maecenas faucibus mollis interdum. Nu suntem o fabrică — suntem o familie care cunoaște pe nume fiecare clientă pentru care croiește o geantă. 💛',
   'Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor. Every morning we open the shutters to soft Neamț daylight and lay out the day’s bespoke patterns on the oak bench.

### Small Family, Real Hands
Maecenas faucibus mollis interdum. We are not a factory — we are a family who knows the story of every person whose bag we craft. 💛',
   'Elena M.', '2026-10-22', '/assets/images/blog-02.jpg', 3),
  (4, 'ghid-alegere-geanta-unicat-la-comanda', 'Cum să-ți imaginezi și să comanzi geanta ta unicat 🎨', 'How to Envision and Commission Your Bespoke Bag 🎨',
   'Integer posuere erat a ante venenatis dapibus posuere velit aliquet. Patru întrebări simple care transformă o idee într-o schiță perfect adaptată stilului tău de viață.',
   'Integer posuere erat a ante venenatis dapibus posuere velit aliquet. Four gentle questions that turn an everyday wish into a custom leather silhouette.',
   'Integer posuere erat a ante venenatis dapibus posuere velit aliquet. Cras justo odio, dapibus ac facilisis in, egestas eget quam.

### 1. Ce porți cu tine în fiecare zi?
De la agenda de buzunar până la laptopul subțire, proporțiile interioare se nasc din obiceiurile tale reale.

### 2. Nuanța și textura pielii
Cognac cald, espresso profund, măsliniu calm sau bordeaux nobil — îți trimitem fotografii la lumină naturală înainte de croire. ✨',
   'Integer posuere erat a ante venenatis dapibus posuere velit aliquet. Four thoughtful steps guide every commission from first sketch to linen dust bag.

### 1. What Do You Carry Daily?
From a favorite notebook to daily essentials, interior pockets are proportioned specifically around your life.

### 2. Shade & Grain
Warm cognac, deep espresso, calm olive, or noble burgundy — chosen together in natural daylight. ✨',
   'Elena M.', '2026-10-09', '/assets/images/process-01.jpg', 4),
  (5, 'uneltele-vechi-care-dau-suflet-pielii', 'Uneltele noastre: Sulă, abanos, alamă și ceară naturală 🛠️', 'Our Tools: Awl, Ebony, Solid Brass & Natural Beeswax 🛠️',
   'Aenean eu leo quam. Pellentesque ornare sem lacinia quam venenatis vestibulum. Fără automatizări reci — doar instrumente care devin prelungirea mâinii meșteșugarului.',
   'Aenean eu leo quam. Pellentesque ornare sem lacinia quam venenatis vestibulum. Why heirloom hand tools leave a warmth machines can never replicate.',
   'Aenean eu leo quam. Pellentesque ornare sem lacinia quam venenatis vestibulum. Sed posuere consectetur est at lobortis.

Fiecare unealtă de pe bancul nostru are propria ei poveste. Lemnul de abanos șlefuiește marginile fără adezivi sintetici, iar sula rombică deschide pielea delicat fără să-i rupă fibra.',
   'Aenean eu leo quam. Pellentesque ornare sem lacinia quam venenatis vestibulum. Every hand tool on our workbench is an extension of patience and craft.',
   'Radu M.', '2026-09-27', '/assets/images/process-03.jpg', 4),
  (6, 'ingrijirea-gentii-din-piele-pe-timp-de-ploaie', 'Cura Corii: Cum protejezi geanta naturală toamna și iarna 🌧️', 'Cura Corii: Caring for Handmade Leather in Rain & Winter 🌧️',
   'Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Sfaturi practice și blânde pentru uscarea naturală și păstrarea formei genții tale preferate.',
   'Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Simple, gentle rituals for natural drying and conditioning in crisp autumn weather.',
   'Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Dacă te prinde ploaia, tamponează ușor picăturile cu o cârpă moale de bumbac și lasă geanta să se usuce natural, departe de calorifer.

După uscare, un strat subțire de balsam cu ceară de albine îi redă imediat strălucirea catifelată. 🌿',
   'Morbi leo risus, porta ac consectetur ac, vestibulum at eros. If caught in the rain, gently blot with soft cotton and let your bag dry naturally away from direct heat.',
   'Elena M.', '2026-09-14', '/assets/images/bag-04.jpg', 3),
  (7, 'povestea-feroneriei-din-alama-masiva', 'De ce alegem exclusiv alamă masivă și niciodată aliaje vopsite 🔔', 'Why We Choose Only Solid Brass Over Plated Alloys 🔔',
   'Nullam quis risus eget urna mollis ornare vel eu leo. Diferența pe care o simți la fiecare atingere a cataramei și a închizătorii.',
   'Nullam quis risus eget urna mollis ornare vel eu leo. The unmistakable weight, sound, and longevity of cast solid brass.',
   'Nullam quis risus eget urna mollis ornare vel eu leo. Etiam porta sem malesuada magna mollis euismod. Alama masivă nu se cojește niciodată — în schimb, se armonizează cu patina pielii tale.',
   'Nullam quis risus eget urna mollis ornare vel eu leo. Cast solid brass never flakes or peels — it warms alongside your leather patina.',
   'Radu M.', '2026-08-30', '/assets/images/bag-02.jpg', 3),
  (8, 'cadoul-cu-monograma-stantata-manual', 'Monograma ștanțată manual: O semnătură discretă pentru o viață 💌', 'Hand-Debossed Monograms: A Quiet Signature for Life 💌',
   'Fusce dapibus, tellus ac cursus commodo, tortor mauris condimentum nibh. Cum personalizăm interiorul fiecărei genți cu inițiale sau o dată dragă.',
   'Fusce dapibus, tellus ac cursus commodo. How blind-debossed initials or a cherished date make an heirloom gift unforgettable.',
   'Fusce dapibus, tellus ac cursus commodo, tortor mauris condimentum nibh. O literă din alamă încălzită blând imprimă în pielea naturală o urmă discretă, fără cerneală, care rămâne acolo pentru totdeauna.',
   'Fusce dapibus, tellus ac cursus commodo. Gently warmed brass type presses a timeless blind impression into vegetable-tanned leather — subtle, personal, permanent.',
   'Elena M.', '2026-08-12', '/assets/images/hero-bag.jpg', 3);

INSERT OR IGNORE INTO testimonials (id, first_name, avatar_seed, quote_ro, quote_en, bag_model, sort_order) VALUES
  (1, 'Ioana', 'I', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Când am deschis săculețul de in, mirosul de piele naturală și finețea fiecărei cusături m-au emoționat profund. Este cu adevărat geanta mea pentru o viață! ✨', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Opening the linen dustbag and seeing every hand stitch took my breath away. Truly a bag for life! ✨', 'Pera Aurelia — Cognac', 1),
  (2, 'Andreea', 'A', 'Vestibulum vitae sapien in lacus varius dignissim. Am ales împreună culoarea și buzunarul interior pentru agendă. Comunicare caldă, ca între prieteni, și o execuție absolut impecabilă. 🤎', 'Vestibulum vitae sapien in lacus varius dignissim. We chose the shade and interior pockets together. Warm family communication and flawless handcraft. 🤎', 'Vespera Satchel — Espresso', 2),
  (3, 'Maria', 'M', 'Curabitur blandit tempus porttitor. După doi ani de purtare zilnică, pielea arată și mai nobil decât în prima zi. Primesc complimente oriunde merg și povestesc mereu de atelierul din Neamț! 👜', 'Curabitur blandit tempus porttitor. After two years of daily wear, the patina looks even richer than day one. Everyone asks where it was made! 👜', 'Silva Bucket — Măsliniu', 3),
  (4, 'Cristina', 'C', 'Integer posuere erat a ante venenatis dapibus. Un cadou cu inițialele mele ștanțate discret în interior — se simte din prima clipă că nu a atins-o nicio mașină industrială. 🧵', 'Integer posuere erat a ante venenatis dapibus. My monogram debossed inside makes it deeply personal — you can feel the human craft in every detail. 🧵', 'Rubina Envelope — Bordeaux', 4);
