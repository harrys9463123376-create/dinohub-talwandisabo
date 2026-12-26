const express = require('express');
const { getSettingsMap, setSetting } = require('../db');
const { requireAuth, requireRole } = require('../middleware/auth');

const router = express.Router();

// GET /api/settings — public café branding & billing info
router.get('/', (req, res) => {
  res.json({ settings: getSettingsMap() });
});

// PUT /api/settings — owner updates café config (UPI ID, tax %, discount, contact)
router.put('/', requireAuth, requireRole('owner'), (req, res) => {
  const allowed = [
    'cafe_name', 'tagline', 'address', 'phone_primary', 'phone_secondary',
    'instagram', 'timings', 'upi_id', 'upi_name', 'tax_rate',
    'default_discount_pct', 'free_delivery', 'prep_time_note', 'email',
  ];
  const body = req.body || {};
  for (const key of allowed) {
    if (body[key] !== undefined) {
      setSetting(key, body[key]);
    }
  }
  const updated = getSettingsMap();
  req.app.get('io')?.emit('settings:updated', updated);
  res.json({ settings: updated });
});

module.exports = router;
