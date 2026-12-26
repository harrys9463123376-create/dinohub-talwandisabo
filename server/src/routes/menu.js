const express = require('express');
const { db, formatMenuItem } = require('../db');
const { requireAuth, requireRole } = require('../middleware/auth');

const router = express.Router();

// GET /api/menu/categories
router.get('/categories', (req, res) => {
  const categories = db.prepare(`
    SELECT c.*, COUNT(m.id) as item_count
    FROM categories c
    LEFT JOIN menu_items m ON m.category_slug = c.slug
    GROUP BY c.id
    ORDER BY c.sort_order ASC, c.id ASC
  `).all();
  res.json({ categories });
});

// GET /api/menu — supports ?category=, ?search=, ?group=, ?bestseller=1, ?available=1
router.get('/', (req, res) => {
  const { category, search, group, bestseller, available } = req.query;
  const clauses = [];
  const params = [];

  if (category && category !== 'all') {
    clauses.push('m.category_slug = ?');
    params.push(String(category));
  }
  if (group && group !== 'all') {
    clauses.push('c.group_type = ?');
    params.push(String(group));
  }
  if (bestseller === '1' || bestseller === 'true') {
    clauses.push('m.is_bestseller = 1');
  }
  if (available === '1' || available === 'true') {
    clauses.push('m.is_available = 1');
  }
  if (search && String(search).trim()) {
    const q = `%${String(search).trim().toLowerCase()}%`;
    clauses.push('(lower(m.name) LIKE ? OR lower(m.description) LIKE ? OR lower(m.subcategory) LIKE ? OR lower(m.category_slug) LIKE ?)');
    params.push(q, q, q, q);
  }

  const where = clauses.length ? `WHERE ${clauses.join(' AND ')}` : '';
  const rows = db.prepare(`
    SELECT m.*
    FROM menu_items m
    LEFT JOIN categories c ON c.slug = m.category_slug
    ${where}
    ORDER BY c.sort_order ASC, m.sort_order ASC, m.id ASC
  `).all(...params);

  res.json({ items: rows.map(formatMenuItem) });
});

// GET /api/menu/:id
router.get('/:id', (req, res) => {
  const row = db.prepare('SELECT * FROM menu_items WHERE id = ?').get(Number(req.params.id));
  if (!row) return res.status(404).json({ error: 'Menu item not found.' });
  res.json({ item: formatMenuItem(row) });
});

// POST /api/menu (owner/staff)
router.post('/', requireAuth, requireRole('owner', 'staff'), (req, res) => {
  const {
    category_slug,
    subcategory = '',
    name,
    description = '',
    price,
    variants = [],
    addons = [],
    image_url = '/images/cat-pizza.jpg',
    is_veg = true,
    is_bestseller = false,
    is_available = true,
  } = req.body || {};

  if (!category_slug || !name || price === undefined || Number.isNaN(Number(price))) {
    return res.status(400).json({ error: 'Category, name, and valid price are required.' });
  }

  const result = db.prepare(`
    INSERT INTO menu_items (
      category_slug, subcategory, name, description, price,
      variants_json, addons_json, image_url, is_veg, is_bestseller, is_available
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    String(category_slug),
    String(subcategory),
    String(name).trim(),
    String(description).trim(),
    Number(price),
    JSON.stringify(Array.isArray(variants) ? variants : []),
    JSON.stringify(Array.isArray(addons) ? addons : []),
    String(image_url || '/images/cat-pizza.jpg'),
    is_veg ? 1 : 0,
    is_bestseller ? 1 : 0,
    is_available ? 1 : 0
  );

  const created = formatMenuItem(db.prepare('SELECT * FROM menu_items WHERE id = ?').get(result.lastInsertRowid));
  req.app.get('io')?.emit('menu:updated', { action: 'create', item: created });
  res.status(201).json({ item: created });
});

// PUT /api/menu/:id (owner/staff)
router.put('/:id', requireAuth, requireRole('owner', 'staff'), (req, res) => {
  const id = Number(req.params.id);
  const existing = db.prepare('SELECT * FROM menu_items WHERE id = ?').get(id);
  if (!existing) return res.status(404).json({ error: 'Menu item not found.' });

  const b = req.body || {};
  db.prepare(`
    UPDATE menu_items SET
      category_slug = ?,
      subcategory = ?,
      name = ?,
      description = ?,
      price = ?,
      variants_json = ?,
      addons_json = ?,
      image_url = ?,
      is_veg = ?,
      is_bestseller = ?,
      is_available = ?,
      updated_at = datetime('now', 'localtime')
    WHERE id = ?
  `).run(
    b.category_slug !== undefined ? String(b.category_slug) : existing.category_slug,
    b.subcategory !== undefined ? String(b.subcategory) : existing.subcategory,
    b.name !== undefined ? String(b.name).trim() : existing.name,
    b.description !== undefined ? String(b.description).trim() : existing.description,
    b.price !== undefined ? Number(b.price) : existing.price,
    b.variants !== undefined ? JSON.stringify(b.variants) : existing.variants_json,
    b.addons !== undefined ? JSON.stringify(b.addons) : existing.addons_json,
    b.image_url !== undefined ? String(b.image_url) : existing.image_url,
    b.is_veg !== undefined ? (b.is_veg ? 1 : 0) : existing.is_veg,
    b.is_bestseller !== undefined ? (b.is_bestseller ? 1 : 0) : existing.is_bestseller,
    b.is_available !== undefined ? (b.is_available ? 1 : 0) : existing.is_available,
    id
  );

  const updated = formatMenuItem(db.prepare('SELECT * FROM menu_items WHERE id = ?').get(id));
  req.app.get('io')?.emit('menu:updated', { action: 'update', item: updated });
  res.json({ item: updated });
});

// PATCH /api/menu/:id/availability (owner/staff/kitchen)
router.patch('/:id/availability', requireAuth, requireRole('owner', 'staff', 'kitchen'), (req, res) => {
  const id = Number(req.params.id);
  const existing = db.prepare('SELECT * FROM menu_items WHERE id = ?').get(id);
  if (!existing) return res.status(404).json({ error: 'Menu item not found.' });

  const nextVal = req.body?.is_available !== undefined ? (req.body.is_available ? 1 : 0) : (existing.is_available ? 0 : 1);
  db.prepare(`UPDATE menu_items SET is_available = ?, updated_at = datetime('now', 'localtime') WHERE id = ?`).run(nextVal, id);
  const updated = formatMenuItem(db.prepare('SELECT * FROM menu_items WHERE id = ?').get(id));
  req.app.get('io')?.emit('menu:updated', { action: 'availability', item: updated });
  res.json({ item: updated });
});

// DELETE /api/menu/:id (owner only)
router.delete('/:id', requireAuth, requireRole('owner'), (req, res) => {
  const id = Number(req.params.id);
  const existing = db.prepare('SELECT * FROM menu_items WHERE id = ?').get(id);
  if (!existing) return res.status(404).json({ error: 'Menu item not found.' });

  db.prepare('DELETE FROM menu_items WHERE id = ?').run(id);
  req.app.get('io')?.emit('menu:updated', { action: 'delete', id });
  res.json({ deleted: true, id });
});

module.exports = router;
