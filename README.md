# Atelier Corium — Website Artizanal Genți Unicat + CMS Cloudflare D1

Website de prezentare creat pentru un atelier de familie din județul Neamț care confecționează genți din piele naturală 100% manual, la comandă.

## Arhitectură & Avantaje
- **Zero-Build Native Stack** (HTML5 semantic + CSS modular + ES6 JavaScript): scor excelent PageSpeed pe desktop și mobile.
- **Cloudflare Pages + Pages Functions (`/functions/api/*`) + Cloudflare D1 (`/db/schema.sql`, `/db/seed.sql`)**: salvare 100% în cloud fără servere de întreținut.
- **CMS integrat fără cod (`/admin`)**: clientul poate edita textele (RO & EN), adăuga/modifica produse, publica articole de blog cu emoji-uri, gestiona testimoniale și citi comenzile/mesajele primite.
- **Securitate**: CSP, HSTS, X-Frame-Options, PBKDF2-SHA256 + cookie-uri HttpOnly/Secure/SameSite=Strict, interogări SQL parametrizate.
- **SEO & GEO**: Schema.org JSON-LD (`LocalBusiness`, `CollectionPage`, `HowTo`, `Blog`, `ContactPage`), `robots.txt` (inclusiv crawlere AI), `sitemap.xml`, `llms.txt`.
- **GDPR & Google Analytics 4**: Google Consent Mode v2 — GA4 se încarcă strict după acordul explicit al utilizatorului.

## Structură Fișiere
```text
├── index.html, produse.html, proces.html, blog.html, contact.html
├── comanda.html, livrare.html, termeni.html
├── admin/index.html           # CMS fără cod pentru client
├── assets/
│   ├── css/                   # tokens, base, layout, components, pages, admin
│   ├── js/                    # theme, i18n, api, gdpr, ui, page controllers, admin
│   └── images/                # Fotografii optimizate PageSpeed
├── functions/
│   ├── _middleware.js         # Headere de securitate globale
│   └── api/                   # Endpoint-uri D1: content, auth, settings, products, posts, testimonials, inquiries
├── db/
│   ├── schema.sql             # Schema tabelelor D1
│   └── seed.sql               # Date inițiale Faza I (text Latin + imagini atelier)
├── _headers, _redirects, robots.txt, sitemap.xml, llms.txt, wrangler.toml
```

## Conectare Cloudflare Pages + D1
1. Încarcă repository-ul pe GitHub și conectează-l în **Cloudflare Pages** (Framework preset: `None`, Build command: gol, Output directory: `.`).
2. În Cloudflare Pages → **Settings → Functions → D1 database bindings**, leagă baza de date `atelier-corium-db` cu numele de variabilă **`DB`**.
3. Rulează `db/schema.sql` și `db/seed.sql` în consola D1 (sau cu Wrangler).
4. Accesează `/admin` (utilizator inițial: `admin`, parolă inițială: `AtelierNeamt2026!`) și schimbă parola din tab-ul **Securitate Cont**.
