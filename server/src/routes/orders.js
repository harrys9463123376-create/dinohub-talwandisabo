const express = require('express');
const { db, getSettingsMap, getOrderWithItems } = require('../db');
const { requireAuth, requireRole } = require('../middleware/auth');
const { calculateBill, generateOrderNumber, buildUpiUri } = require('../utils/billing');
const QRCode = require('qrcode');

const router = express.Router();

const VALID_STATUSES = ['new', 'preparing', 'ready', 'served', 'cancelled'];

// GET /api/orders — protected for staff/kitchen/owner
router.get('/', requireAuth, requireRole('owner', 'kitchen', 'staff'), (req, res) => {
  const { status, date, limit = 100 } = req.query;
  const clauses = [];
  const params = [];

  if (status && status !== 'all') {
    if (status === 'active') {
      clauses.push("status IN ('new', 'preparing', 'ready')");
    } else if (VALID_STATUSES.includes(status)) {
      clauses.push('status = ?');
      params.push(status);
    }
  }
  if (date) {
    clauses.push('date(created_at) = date(?)');
    params.push(String(date));
  }

  const where = clauses.length ? `WHERE ${clauses.join(' AND ')}` : '';
  const rows = db.prepare(`SELECT id FROM orders ${where} ORDER BY id DESC LIMIT ?`).all(...params, Number(limit) || 100);
  const orders = rows.map((r) => getOrderWithItems(r.id)).filter(Boolean);
  res.json({ orders });
});

// GET /api/orders/track/:orderNumber — public customer order tracking
router.get('/track/:orderNumber', async (req, res) => {
  const order = getOrderWithItems(String(req.params.orderNumber).trim());
  if (!order) return res.status(404).json({ error: 'Order not found. Please check your order number.' });

  const settings = getSettingsMap();
  const upiUri = buildUpiUri({
    upiId: settings.upi_id,
    payeeName: settings.upi_name || settings.cafe_name,
    amount: order.grand_total,
    orderNumber: order.order_number,
  });
  let upiQr = '';
  try {
    upiQr = await QRCode.toDataURL(upiUri, {
      margin: 2,
      width: 280,
      color: { dark: '#2c1810', light: '#fffaf2' },
    });
  } catch {
    upiQr = '';
  }

  res.json({
    order,
    upi: {
      id: settings.upi_id || 'dineohub@upi',
      name: settings.upi_name || settings.cafe_name || 'Dine-O-Hub',
      uri: upiUri,
      qr_data_url: upiQr,
    },
    cafe: {
      name: settings.cafe_name,
      address: settings.address,
      phone_primary: settings.phone_primary,
      phone_secondary: settings.phone_secondary,
      timings: settings.timings,
      prep_time_note: settings.prep_time_note,
    },
  });
});

// GET /api/orders/:id/bill — public bill + UPI QR for printing/downloading
router.get('/:id/bill', async (req, res) => {
  const order = getOrderWithItems(req.params.id);
  if (!order) return res.status(404).json({ error: 'Order not found.' });

  const settings = getSettingsMap();
  const upiUri = buildUpiUri({
    upiId: settings.upi_id,
    payeeName: settings.upi_name || settings.cafe_name,
    amount: order.grand_total,
    orderNumber: order.order_number,
  });
  const qrDataUrl = await QRCode.toDataURL(upiUri, {
    margin: 2,
    width: 260,
    color: { dark: '#2c1810', light: '#ffffff' },
  });

  res.json({
    order,
    upi: { id: settings.upi_id || 'dineohub@upi', uri: upiUri, qr_data_url: qrDataUrl },
    cafe: settings,
  });
});

// POST /api/orders — public customer order creation
router.post('/', async (req, res) => {
  const {
    table_number = null,
    order_type = 'dine_in',
    customer_name = 'Guest',
    customer_phone = '',
    delivery_address = '',
    special_instructions = '',
    payment_method = 'upi',
    discount_pct = null,
    items = [],
  } = req.body || {};

  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: 'Your cart is empty. Please add at least one item.' });
  }

  const safeType = ['dine_in', 'takeaway', 'delivery'].includes(order_type) ? order_type : 'dine_in';
  const safePayMethod = ['upi', 'cash', 'card'].includes(payment_method) ? payment_method : 'upi';
  const settings = getSettingsMap();
  const taxRate = Number(settings.tax_rate ?? 5);
  const appliedDiscount = discount_pct !== null ? Number(discount_pct) : Number(settings.default_discount_pct || 0);

  // Verify every line item against authoritative DB prices
  const verifiedItems = [];
  for (const reqItem of items) {
    const qty = Math.max(1, Math.min(50, Number(reqItem.quantity) || 1));
    const menuRow = reqItem.menu_item_id
      ? db.prepare('SELECT * FROM menu_items WHERE id = ?').get(Number(reqItem.menu_item_id))
      : null;

    if (menuRow && !menuRow.is_available) {
      return res.status(409).json({ error: `${menuRow.name} is currently unavailable.` });
    }

    let unitPrice = menuRow ? Number(menuRow.price) : Number(reqItem.unit_price || 0);
    let variantLabel = String(reqItem.variant_label || '');
    let chosenAddons = [];

    if (menuRow) {
      let variants = [];
      let availAddons = [];
      try { variants = JSON.parse(menuRow.variants_json || '[]'); } catch { variants = []; }
      try { availAddons = JSON.parse(menuRow.addons_json || '[]'); } catch { availAddons = []; }

      if (variantLabel && variants.length > 0) {
        const matched = variants.find((v) => v.label.toLowerCase() === variantLabel.toLowerCase());
        if (matched) {
          unitPrice = Number(matched.price);
          variantLabel = matched.label;
        }
      }

      if (Array.isArray(reqItem.addons) && availAddons.length > 0) {
        const sizeKey = variantLabel || 'Regular';
        for (const aName of reqItem.addons) {
          const labelStr = typeof aName === 'string' ? aName : aName?.label;
          const found = availAddons.find((a) => a.label === labelStr);
          if (found) {
            const addonPrice = Number(found.prices?.[sizeKey] ?? found.price ?? 0);
            chosenAddons.push({ label: found.label, price: addonPrice });
            unitPrice += addonPrice;
          }
        }
      }
    }

    if (unitPrice <= 0) {
      return res.status(400).json({ error: 'Invalid item price detected.' });
    }

    verifiedItems.push({
      menu_item_id: menuRow ? menuRow.id : null,
      name: menuRow ? menuRow.name : String(reqItem.name || 'Café Item'),
      variant_label: variantLabel,
      addons_json: JSON.stringify(chosenAddons),
      unit_price: unitPrice,
      quantity: qty,
      line_total: unitPrice * qty,
      notes: String(reqItem.notes || '').slice(0, 200),
    });
  }

  const bill = calculateBill({ items: verifiedItems, discountPct: appliedDiscount, taxRate });
  let orderNumber = generateOrderNumber();
  while (db.prepare('SELECT id FROM orders WHERE order_number = ?').get(orderNumber)) {
    orderNumber = generateOrderNumber();
  }

  const tableNum = safeType === 'dine_in' && table_number ? Number(table_number) : null;

  db.exec('BEGIN');
  let orderId;
  try {
    const resOrder = db.prepare(`
      INSERT INTO orders (
        order_number, table_number, order_type, customer_name, customer_phone,
        delivery_address, special_instructions, subtotal, discount_pct, discount_amount,
        tax_rate, tax_amount, grand_total, status, payment_status, payment_method
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'new', 'pending', ?)
    `).run(
      orderNumber,
      tableNum,
      safeType,
      String(customer_name || 'Guest').trim().slice(0, 80),
      String(customer_phone || '').trim().slice(0, 20),
      String(delivery_address || '').trim().slice(0, 240),
      String(special_instructions || '').trim().slice(0, 300),
      bill.subtotal,
      bill.discount_pct,
      bill.discount_amount,
      bill.tax_rate,
      bill.tax_amount,
      bill.grand_total,
      safePayMethod
    );
    orderId = resOrder.lastInsertRowid;

    const insertItem = db.prepare(`
      INSERT INTO order_items (order_id, menu_item_id, name, variant_label, addons_json, unit_price, quantity, line_total, notes)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    for (const li of verifiedItems) {
      insertItem.run(orderId, li.menu_item_id, li.name, li.variant_label, li.addons_json, li.unit_price, li.quantity, li.line_total, li.notes);
    }

    if (tableNum) {
      db.prepare("UPDATE cafe_tables SET status = 'occupied' WHERE table_number = ?").run(tableNum);
    }

    db.exec('COMMIT');
  } catch (err) {
    db.exec('ROLLBACK');
    console.error('Order creation failed:', err);
    return res.status(500).json({ error: 'Could not place order. Please try again.' });
  }

  const order = getOrderWithItems(orderId);
  const upiUri = buildUpiUri({
    upiId: settings.upi_id,
    payeeName: settings.upi_name || settings.cafe_name,
    amount: order.grand_total,
    orderNumber: order.order_number,
  });
  let upiQr = '';
  try {
    upiQr = await QRCode.toDataURL(upiUri, {
      margin: 2,
      width: 280,
      color: { dark: '#2c1810', light: '#fffaf2' },
    });
  } catch {
    upiQr = '';
  }

  // Real-time push to Kitchen Display System, Owner Dashboard & Table Listeners
  const io = req.app.get('io');
  if (io) {
    io.emit('order:new', order);
    io.emit('tables:updated');
  }

  res.status(201).json({
    order,
    upi: {
      id: settings.upi_id || 'dineohub@upi',
      name: settings.upi_name || settings.cafe_name || 'Dine-O-Hub',
      uri: upiUri,
      qr_data_url: upiQr,
    },
  });
});

// PATCH /api/orders/:id/status — kitchen/staff/owner update live status
router.patch('/:id/status', requireAuth, requireRole('owner', 'kitchen', 'staff'), (req, res) => {
  const { status } = req.body || {};
  if (!VALID_STATUSES.includes(status)) {
    return res.status(400).json({ error: 'Invalid order status.' });
  }
  const order = getOrderWithItems(req.params.id);
  if (!order) return res.status(404).json({ error: 'Order not found.' });

  db.prepare("UPDATE orders SET status = ?, updated_at = datetime('now', 'localtime') WHERE id = ?").run(status, order.id);

  // If served or cancelled, check if table has any remaining active orders
  if (order.table_number && (status === 'served' || status === 'cancelled')) {
    const activeCount = db.prepare(`
      SELECT COUNT(*) as c FROM orders
      WHERE table_number = ? AND status IN ('new', 'preparing', 'ready')
    `).get(order.table_number).c;
    if (activeCount === 0) {
      db.prepare("UPDATE cafe_tables SET status = 'available' WHERE table_number = ?").run(order.table_number);
    }
  }

  const updated = getOrderWithItems(order.id);
  const io = req.app.get('io');
  if (io) {
    io.emit('order:updated', updated);
    io.to(`order:${updated.order_number}`).emit('order:status', updated);
    io.emit('tables:updated');
  }
  res.json({ order: updated });
});

// PATCH /api/orders/:id/payment — mark paid/pending, save UTR ref, or upload/remove payment screenshot
router.patch('/:id/payment', (req, res) => {
  const { payment_status, payment_method, payment_ref, payment_screenshot } = req.body || {};
  const order = getOrderWithItems(req.params.id);
  if (!order) return res.status(404).json({ error: 'Order not found.' });

  const nextStatus =
    payment_status === 'paid' || payment_status === 'pending'
      ? payment_status
      : order.payment_status;
  const nextMethod = ['upi', 'cash', 'card'].includes(payment_method)
    ? payment_method
    : order.payment_method;
  const nextRef =
    payment_ref !== undefined
      ? String(payment_ref || '').trim().slice(0, 64)
      : order.payment_ref || '';

  let nextScreenshot = order.payment_screenshot || '';
  let nextScreenshotAt = order.payment_screenshot_at || '';

  if (payment_screenshot !== undefined) {
    const raw = String(payment_screenshot || '');
    if (raw === '') {
      nextScreenshot = '';
      nextScreenshotAt = '';
    } else {
      if (!/^data:image\/(png|jpe?g|webp|gif);base64,/i.test(raw)) {
        return res.status(400).json({ error: 'Please upload a valid image file (PNG, JPG, WEBP, or GIF).' });
      }
      if (raw.length > 2.5 * 1024 * 1024) {
        return res.status(400).json({ error: 'Screenshot is too large. Please upload a smaller image.' });
      }
      nextScreenshot = raw;
      const now = new Date();
      const p = (n) => String(n).padStart(2, '0');
      nextScreenshotAt = `${now.getFullYear()}-${p(now.getMonth() + 1)}-${p(now.getDate())} ${p(now.getHours())}:${p(now.getMinutes())}:${p(now.getSeconds())}`;
    }
  }

  db.prepare(`
    UPDATE orders
    SET payment_status = ?,
        payment_method = ?,
        payment_ref = ?,
        payment_screenshot = ?,
        payment_screenshot_at = ?,
        updated_at = datetime('now', 'localtime')
    WHERE id = ?
  `).run(nextStatus, nextMethod, nextRef, nextScreenshot, nextScreenshotAt, order.id);

  const updated = getOrderWithItems(order.id);
  const io = req.app.get('io');
  if (io) {
    io.emit('order:updated', updated);
    io.to(`order:${updated.order_number}`).emit('order:status', updated);
  }
  res.json({ order: updated });
});

// DELETE /api/orders — owner clears all order history & frees all tables
router.delete('/', requireAuth, requireRole('owner'), (req, res) => {
  db.exec("DELETE FROM order_items; DELETE FROM orders; UPDATE cafe_tables SET status = 'available';");
  const io = req.app.get('io');
  if (io) {
    io.emit('order:updated', { cleared: true });
    io.emit('tables:updated');
  }
  res.json({ cleared: true });
});

module.exports = router;
