const express = require('express');
const { db } = require('../db');
const { requireAuth, requireRole } = require('../middleware/auth');

const router = express.Router();

// GET /api/reviews — public reviews & rating stats
router.get('/', (req, res) => {
  const reviews = db.prepare('SELECT * FROM reviews ORDER BY id DESC LIMIT 50').all();
  const stats = db.prepare('SELECT COUNT(*) as total, COALESCE(AVG(rating), 0) as avg_rating FROM reviews').get();
  res.json({
    reviews,
    stats: {
      total: stats.total,
      avg_rating: Math.round(stats.avg_rating * 10) / 10,
    },
  });
});

// POST /api/reviews — public customer rating submission
router.post('/', (req, res) => {
  const { customer_name, rating, comment, favorite_item = '' } = req.body || {};
  if (!customer_name || !comment || !rating) {
    return res.status(400).json({ error: 'Name, rating, and comment are required.' });
  }
  const safeRating = Math.max(1, Math.min(5, Math.round(Number(rating))));
  const result = db.prepare(`
    INSERT INTO reviews (customer_name, rating, comment, favorite_item)
    VALUES (?, ?, ?, ?)
  `).run(String(customer_name).trim().slice(0, 60), safeRating, String(comment).trim().slice(0, 400), String(favorite_item).trim().slice(0, 80));

  const created = db.prepare('SELECT * FROM reviews WHERE id = ?').get(result.lastInsertRowid);
  res.status(201).json({ review: created });
});

// DELETE /api/reviews/:id (owner only)
router.delete('/:id', requireAuth, requireRole('owner'), (req, res) => {
  db.prepare('DELETE FROM reviews WHERE id = ?').run(Number(req.params.id));
  res.json({ deleted: true });
});

module.exports = router;
