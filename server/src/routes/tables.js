const express = require('express');
const crypto = require('node:crypto');
const QRCode = require('qrcode');
const { db } = require('../db');
const { requireAuth, requireRole } = require('../middleware/auth');

const router = express.Router();

// GET /api/tables — public lightweight list (used by customer cart picker too)
router.get('/', async (req, res) => {
  const includeQr = req.query.qr === '1';
  const origin = req.query.origin || process.env.CLIENT_URL || 'http://localhost:5173';
  const tables = db.prepare('SELECT * FROM cafe_tables ORDER BY table_number ASC').all();

  if (!includeQr) {
    return res.json({ tables });
  }

  const enriched = await Promise.all(
    tables.map(async (t) => {
      const url = `${origin}/menu?table=${t.table_number}`;
      const qr_data_url = await QRCode.toDataURL(url, {
        margin: 2,
        width: 300,
        color: { dark: '#2c1810', light: '#fffaf2' },
      });
      return { ...t, qr_url: url, qr_data_url };
    })
  );

  res.json({ tables: enriched });
});

// GET /api/tables/:tableNumber/qr — single QR image data
router.get('/:tableNumber/qr', async (req, res) => {
  const num = Number(req.params.tableNumber);
  const table = db.prepare('SELECT * FROM cafe_tables WHERE table_number = ?').get(num);
  if (!table) return res.status(404).json({ error: 'Table not found.' });

  const origin = req.query.origin || process.env.CLIENT_URL || 'http://localhost:5173';
  const url = `${origin}/menu?table=${table.table_number}`;
  const qr_data_url = await QRCode.toDataURL(url, {
    margin: 2,
    width: 360,
    color: { dark: '#2c1810', light: '#fffaf2' },
  });
  res.json({ table, qr_url: url, qr_data_url });
});

// POST /api/tables (owner/staff)
router.post('/', requireAuth, requireRole('owner', 'staff'), (req, res) => {
  const { table_number, label, capacity = 4, zone = 'Indoor' } = req.body || {};
  const num = Number(table_number);
  if (!num || num < 1) {
    return res.status(400).json({ error: 'Valid table number is required.' });
  }
  const exists = db.prepare('SELECT id FROM cafe_tables WHERE table_number = ?').get(num);
  if (exists) {
    return res.status(409).json({ error: `Table ${num} already exists.` });
  }
  const token = crypto.createHash('sha256').update(`dineohub-table-${num}-${Date.now()}`).digest('hex').slice(0, 12);
  const result = db.prepare(`
    INSERT INTO cafe_tables (table_number, label, capacity, zone, status, qr_token)
    VALUES (?, ?, ?, ?, 'available', ?)
  `).run(num, String(label || `Table ${String(num).padStart(2, '0')}`), Number(capacity) || 4, String(zone || 'Indoor'), token);

  const created = db.prepare('SELECT * FROM cafe_tables WHERE id = ?').get(result.lastInsertRowid);
  req.app.get('io')?.emit('tables:updated');
  res.status(201).json({ table: created });
});

// PATCH /api/tables/:id (owner/staff)
router.patch('/:id', requireAuth, requireRole('owner', 'staff'), (req, res) => {
  const id = Number(req.params.id);
  const existing = db.prepare('SELECT * FROM cafe_tables WHERE id = ?').get(id);
  if (!existing) return res.status(404).json({ error: 'Table not found.' });

  const b = req.body || {};
  const status = ['available', 'occupied', 'reserved'].includes(b.status) ? b.status : existing.status;

  db.prepare(`
    UPDATE cafe_tables SET label = ?, capacity = ?, zone = ?, status = ? WHERE id = ?
  `).run(
    b.label !== undefined ? String(b.label) : existing.label,
    b.capacity !== undefined ? Number(b.capacity) : existing.capacity,
    b.zone !== undefined ? String(b.zone) : existing.zone,
    status,
    id
  );

  const updated = db.prepare('SELECT * FROM cafe_tables WHERE id = ?').get(id);
  req.app.get('io')?.emit('tables:updated');
  res.json({ table: updated });
});

// DELETE /api/tables/:id (owner only)
router.delete('/:id', requireAuth, requireRole('owner'), (req, res) => {
  const id = Number(req.params.id);
  db.prepare('DELETE FROM cafe_tables WHERE id = ?').run(id);
  req.app.get('io')?.emit('tables:updated');
  res.json({ deleted: true });
});

module.exports = router;
