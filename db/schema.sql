-- Atelier Corium — Cloudflare D1 SQLite Schema
-- Complete bilingual (RO/EN) CMS & inquiry persistence

CREATE TABLE IF NOT EXISTS site_settings (
  key TEXT PRIMARY KEY,
  value_ro TEXT NOT NULL DEFAULT '',
  value_en TEXT NOT NULL DEFAULT '',
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS products (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug TEXT UNIQUE NOT NULL,
  title_ro TEXT NOT NULL,
  title_en TEXT NOT NULL,
  description_ro TEXT NOT NULL,
  description_en TEXT NOT NULL,
  leather_ro TEXT NOT NULL DEFAULT 'Piele naturală tăbăcită vegetal',
  leather_en TEXT NOT NULL DEFAULT 'Vegetable-tanned full-grain leather',
  dimensions TEXT NOT NULL DEFAULT '32 × 26 × 12 cm',
  stitch_hours TEXT NOT NULL DEFAULT '14h',
  image_url TEXT NOT NULL,
  image_alt_ro TEXT NOT NULL DEFAULT '',
  image_alt_en TEXT NOT NULL DEFAULT '',
  featured INTEGER NOT NULL DEFAULT 0,
  sort_order INTEGER NOT NULL DEFAULT 0,
  active INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS process_steps (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  roman_numeral TEXT NOT NULL,
  title_ro TEXT NOT NULL,
  title_en TEXT NOT NULL,
  subtitle_ro TEXT NOT NULL DEFAULT '',
  subtitle_en TEXT NOT NULL DEFAULT '',
  body_ro TEXT NOT NULL,
  body_en TEXT NOT NULL,
  artisan_note_ro TEXT NOT NULL DEFAULT '',
  artisan_note_en TEXT NOT NULL DEFAULT '',
  tools_ro TEXT NOT NULL DEFAULT '',
  tools_en TEXT NOT NULL DEFAULT '',
  image_url TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS blog_posts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug TEXT UNIQUE NOT NULL,
  title_ro TEXT NOT NULL,
  title_en TEXT NOT NULL,
  excerpt_ro TEXT NOT NULL,
  excerpt_en TEXT NOT NULL,
  content_ro TEXT NOT NULL,
  content_en TEXT NOT NULL,
  author TEXT NOT NULL,
  published_date TEXT NOT NULL,
  image_url TEXT NOT NULL,
  reading_minutes INTEGER NOT NULL DEFAULT 4,
  published INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS testimonials (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  first_name TEXT NOT NULL,
  avatar_seed TEXT NOT NULL DEFAULT 'A',
  quote_ro TEXT NOT NULL,
  quote_en TEXT NOT NULL DEFAULT '',
  bag_model TEXT NOT NULL DEFAULT '',
  image_url TEXT NOT NULL DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 0,
  active INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS inquiries (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  type TEXT NOT NULL DEFAULT 'contact',
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT DEFAULT '',
  preferred_leather TEXT DEFAULT '',
  preferred_model TEXT DEFAULT '',
  message TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'nou',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS admin_users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  password_salt TEXT NOT NULL,
  display_name TEXT NOT NULL DEFAULT 'Atelier Admin',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS admin_sessions (
  token_hash TEXT PRIMARY KEY,
  user_id INTEGER NOT NULL,
  expires_at TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (user_id) REFERENCES admin_users(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_products_order ON products(active, sort_order, id);
CREATE INDEX IF NOT EXISTS idx_posts_date ON blog_posts(published, published_date DESC, id DESC);
CREATE INDEX IF NOT EXISTS idx_testimonials_order ON testimonials(active, sort_order, id);
CREATE INDEX IF NOT EXISTS idx_inquiries_created ON inquiries(created_at DESC);
