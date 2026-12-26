const { DatabaseSync } = require('node:sqlite');
const fs = require('node:fs');
const path = require('node:path');

const dataDir = path.join(__dirname, '..', 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const dbPath = path.join(dataDir, 'dineohub.db');
const db = new DatabaseSync(dbPath);

db.exec('PRAGMA journal_mode = WAL;');
db.exec('PRAGMA foreign_keys = ON;');

function initSchema() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'staff' CHECK (role IN ('owner', 'kitchen', 'staff')),
      created_at TEXT NOT NULL DEFAULT (datetime('now', 'localtime'))
    );

    CREATE TABLE IF NOT EXISTS settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL,
      updated_at TEXT NOT NULL DEFAULT (datetime('now', 'localtime'))
    );

    CREATE TABLE IF NOT EXISTS categories (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      group_type TEXT NOT NULL DEFAULT 'food',
      description TEXT DEFAULT '',
      image_url TEXT DEFAULT '',
      sort_order INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS menu_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      category_slug TEXT NOT NULL,
      subcategory TEXT DEFAULT '',
      name TEXT NOT NULL,
      description TEXT DEFAULT '',
      price REAL NOT NULL,
      variants_json TEXT DEFAULT '[]',
      addons_json TEXT DEFAULT '[]',
      image_url TEXT DEFAULT '',
      is_veg INTEGER NOT NULL DEFAULT 1,
      is_bestseller INTEGER NOT NULL DEFAULT 0,
      is_available INTEGER NOT NULL DEFAULT 1,
      rating REAL NOT NULL DEFAULT 4.8,
      sort_order INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now', 'localtime')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now', 'localtime'))
    );

    CREATE TABLE IF NOT EXISTS cafe_tables (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      table_number INTEGER NOT NULL UNIQUE,
      label TEXT NOT NULL,
      capacity INTEGER NOT NULL DEFAULT 4,
      zone TEXT NOT NULL DEFAULT 'Indoor',
      status TEXT NOT NULL DEFAULT 'available' CHECK (status IN ('available', 'occupied', 'reserved')),
      qr_token TEXT NOT NULL UNIQUE,
      created_at TEXT NOT NULL DEFAULT (datetime('now', 'localtime'))
    );

    CREATE TABLE IF NOT EXISTS orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      order_number TEXT NOT NULL UNIQUE,
      table_number INTEGER,
      order_type TEXT NOT NULL DEFAULT 'dine_in' CHECK (order_type IN ('dine_in', 'takeaway', 'delivery')),
      customer_name TEXT DEFAULT 'Guest',
      customer_phone TEXT DEFAULT '',
      delivery_address TEXT DEFAULT '',
      special_instructions TEXT DEFAULT '',
      subtotal REAL NOT NULL DEFAULT 0,
      discount_pct REAL NOT NULL DEFAULT 0,
      discount_amount REAL NOT NULL DEFAULT 0,
      tax_rate REAL NOT NULL DEFAULT 5,
      tax_amount REAL NOT NULL DEFAULT 0,
      grand_total REAL NOT NULL DEFAULT 0,
      status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'preparing', 'ready', 'served', 'cancelled')),
      payment_status TEXT NOT NULL DEFAULT 'pending' CHECK (payment_status IN ('pending', 'paid')),
      payment_method TEXT NOT NULL DEFAULT 'upi' CHECK (payment_method IN ('upi', 'cash', 'card')),
      payment_ref TEXT DEFAULT '',
      payment_screenshot TEXT DEFAULT '',
      payment_screenshot_at TEXT DEFAULT '',
      created_at TEXT NOT NULL DEFAULT (datetime('now', 'localtime')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now', 'localtime'))
    );

    CREATE TABLE IF NOT EXISTS order_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      order_id INTEGER NOT NULL,
      menu_item_id INTEGER,
      name TEXT NOT NULL,
      variant_label TEXT DEFAULT '',
      addons_json TEXT DEFAULT '[]',
      unit_price REAL NOT NULL,
      quantity INTEGER NOT NULL DEFAULT 1,
      line_total REAL NOT NULL,
      notes TEXT DEFAULT '',
      FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS reviews (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      customer_name TEXT NOT NULL,
      rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
      comment TEXT NOT NULL,
      favorite_item TEXT DEFAULT '',
      created_at TEXT NOT NULL DEFAULT (datetime('now', 'localtime'))
    );

    CREATE INDEX IF NOT EXISTS idx_menu_category ON menu_items(category_slug);
    CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
    CREATE INDEX IF NOT EXISTS idx_orders_created ON orders(created_at);
    CREATE INDEX IF NOT EXISTS idx_order_items_order ON order_items(order_id);
  `);

  // Safe migration for existing SQLite databases missing screenshot columns
  const orderCols = db.prepare('PRAGMA table_info(orders)').all().map((c) => c.name);
  if (!orderCols.includes('payment_screenshot')) {
    db.exec("ALTER TABLE orders ADD COLUMN payment_screenshot TEXT DEFAULT '';");
  }
  if (!orderCols.includes('payment_screenshot_at')) {
    db.exec("ALTER TABLE orders ADD COLUMN payment_screenshot_at TEXT DEFAULT '';");
  }
}

function getSettingsMap() {
  const rows = db.prepare('SELECT key, value FROM settings').all();
  const map = {};
  for (const r of rows) {
    map[r.key] = r.value;
  }
  return map;
}

function setSetting(key, value) {
  db.prepare(`
    INSERT INTO settings (key, value, updated_at)
    VALUES (?, ?, datetime('now', 'localtime'))
    ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at
  `).run(key, String(value));
}

function formatMenuItem(row) {
  if (!row) return null;
  let variants = [];
  let addons = [];
  try { variants = JSON.parse(row.variants_json || '[]'); } catch { variants = []; }
  try { addons = JSON.parse(row.addons_json || '[]'); } catch { addons = []; }
  return {
    id: row.id,
    category_slug: row.category_slug,
    subcategory: row.subcategory || '',
    name: row.name,
    description: row.description || '',
    price: Number(row.price),
    variants,
    addons,
    image_url: row.image_url || '',
    is_veg: Boolean(row.is_veg),
    is_bestseller: Boolean(row.is_bestseller),
    is_available: Boolean(row.is_available),
    rating: Number(row.rating || 4.8),
    sort_order: row.sort_order || 0,
    created_at: row.created_at,
    updated_at: row.updated_at,
  };
}

function getOrderWithItems(orderIdOrNumber) {
  const isNum = typeof orderIdOrNumber === 'number' || /^\d+$/.test(String(orderIdOrNumber));
  const order = isNum
    ? db.prepare('SELECT * FROM orders WHERE id = ?').get(Number(orderIdOrNumber))
    : db.prepare('SELECT * FROM orders WHERE order_number = ?').get(String(orderIdOrNumber));

  if (!order) return null;
  const items = db.prepare('SELECT * FROM order_items WHERE order_id = ?').all(order.id).map((it) => {
    let addons = [];
    try { addons = JSON.parse(it.addons_json || '[]'); } catch { addons = []; }
    return {
      ...it,
      addons,
      unit_price: Number(it.unit_price),
      line_total: Number(it.line_total),
    };
  });

  return {
    ...order,
    subtotal: Number(order.subtotal),
    discount_pct: Number(order.discount_pct),
    discount_amount: Number(order.discount_amount),
    tax_rate: Number(order.tax_rate),
    tax_amount: Number(order.tax_amount),
    grand_total: Number(order.grand_total),
    items,
  };
}

initSchema();

module.exports = {
  db,
  dbPath,
  getSettingsMap,
  setSetting,
  formatMenuItem,
  getOrderWithItems,
};
