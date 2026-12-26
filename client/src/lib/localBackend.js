// Full-featured browser-side backend powered by localStorage + QRCode + BroadcastChannel
// Automatically activates when deployed on Vercel (or whenever the Express API is unreachable).
import QRCode from 'qrcode';
import {
  SEED_CATEGORIES,
  SEED_MENU_ITEMS,
  SEED_ORDERS,
  SEED_REVIEWS,
  SEED_SETTINGS,
  SEED_TABLES,
} from '../data/seedData.js';
import { liveBus } from './liveBus.js';

const STORAGE_KEY = 'dineohub_vercel_db_v2';

const DEMO_USERS = [
  { id: 1, name: 'Café Owner', email: 'owner@dineohub.com', password: 'owner123', role: 'owner', created_at: '2026-12-01 10:00:00' },
  { id: 2, name: 'Head Chef (Kitchen)', email: 'kitchen@dineohub.com', password: 'kitchen123', role: 'kitchen', created_at: '2026-12-01 10:00:00' },
  { id: 3, name: 'Floor Manager', email: 'staff@dineohub.com', password: 'staff123', role: 'staff', created_at: '2026-12-01 10:00:00' },
];

const round2 = (n) => Math.round((Number(n) + Number.EPSILON) * 100) / 100;

function nowLocal() {
  const d = new Date();
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`;
}

function generateOrderNumber() {
  const d = new Date();
  const p = (n) => String(n).padStart(2, '0');
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `DOH-${String(d.getFullYear()).slice(-2)}${p(d.getMonth() + 1)}${p(d.getDate())}-${rand}`;
}

function buildUpiUri({ upiId, payeeName, amount, orderNumber }) {
  const params = new URLSearchParams({
    pa: upiId || 'dineohub@upi',
    pn: payeeName || 'Dine-O-Hub Cafe',
    am: Number(amount || 0).toFixed(2),
    cu: 'INR',
    tn: `Order ${orderNumber || 'Bill'} - Dine-O-Hub`,
  });
  return `upi://pay?${params.toString()}`;
}

async function makeQr(text, light = '#fffaf2') {
  try {
    return await QRCode.toDataURL(text, {
      margin: 2,
      width: 300,
      color: { dark: '#231812', light },
    });
  } catch {
    return '';
  }
}

function loadDb() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch { /* ignore */ }
  const initial = {
    users: structuredClone(DEMO_USERS),
    settings: structuredClone(SEED_SETTINGS),
    categories: structuredClone(SEED_CATEGORIES),
    menu_items: structuredClone(SEED_MENU_ITEMS),
    tables: structuredClone(SEED_TABLES),
    reviews: structuredClone(SEED_REVIEWS),
    orders: structuredClone(SEED_ORDERS),
  };
  saveDb(initial);
  return initial;
}

function saveDb(db) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
}

function publicUser(u) {
  if (!u) return null;
  return { id: u.id, name: u.name, email: u.email, role: u.role, created_at: u.created_at };
}

function nextId(arr) {
  return arr.reduce((m, x) => Math.max(m, Number(x.id) || 0), 0) + 1;
}

function computeAnalytics(db) {
  const orders = db.orders || [];
  const activeOrders = orders.filter((o) => o.status !== 'cancelled');
  const todayStr = nowLocal().slice(0, 10);
  const nowMs = Date.now();

  const total_revenue = round2(activeOrders.reduce((s, o) => s + Number(o.grand_total || 0), 0));
  const collected_revenue = round2(orders.filter((o) => o.payment_status === 'paid').reduce((s, o) => s + Number(o.grand_total || 0), 0));
  const pending_orders = orders.filter((o) => ['new', 'preparing', 'ready'].includes(o.status)).length;
  const completed_orders = orders.filter((o) => o.status === 'served').length;
  const avg_order_value = activeOrders.length ? round2(total_revenue / activeOrders.length) : 0;

  const parseDate = (s) => new Date((s || '').replace(' ', 'T'));

  const todayArr = activeOrders.filter((o) => (o.created_at || '').slice(0, 10) === todayStr);
  const weekArr = activeOrders.filter((o) => nowMs - parseDate(o.created_at).getTime() <= 7 * 86400000);
  const monthStr = todayStr.slice(0, 7);
  const monthArr = activeOrders.filter((o) => (o.created_at || '').slice(0, 7) === monthStr);

  // Daily series
  const dayMap = new Map();
  const weekMap = new Map();
  const monthMap = new Map();
  const itemMap = new Map();
  const payMap = new Map();
  const typeMap = new Map();
  const catMap = new Map();

  const menuById = new Map(db.menu_items.map((m) => [m.id, m]));
  const catBySlug = new Map(db.categories.map((c) => [c.slug, c.name]));

  for (const o of activeOrders) {
    const day = (o.created_at || '').slice(0, 10);
    const dObj = parseDate(o.created_at);
    const weekNum = Math.ceil((((dObj - new Date(dObj.getFullYear(), 0, 1)) / 86400000) + 1) / 7);
    const weekKey = `${dObj.getFullYear()}-W${String(weekNum).padStart(2, '0')}`;
    const monthKey = day.slice(0, 7);
    const amt = Number(o.grand_total || 0);

    if (nowMs - dObj.getTime() <= 14 * 86400000) {
      const cur = dayMap.get(day) || { day, orders: 0, revenue: 0 };
      cur.orders += 1; cur.revenue = round2(cur.revenue + amt); dayMap.set(day, cur);
    }
    if (nowMs - dObj.getTime() <= 28 * 86400000) {
      const cur = weekMap.get(weekKey) || { week: weekKey, orders: 0, revenue: 0 };
      cur.orders += 1; cur.revenue = round2(cur.revenue + amt); weekMap.set(weekKey, cur);
    }
    const mCur = monthMap.get(monthKey) || { month: monthKey, orders: 0, revenue: 0 };
    mCur.orders += 1; mCur.revenue = round2(mCur.revenue + amt); monthMap.set(monthKey, mCur);

    const pKey = String(o.payment_method || 'upi').toUpperCase();
    const pCur = payMap.get(pKey) || { method: pKey, count: 0, amount: 0 };
    pCur.count += 1; pCur.amount = round2(pCur.amount + amt); payMap.set(pKey, pCur);

    const tKey = o.order_type || 'dine_in';
    const tCur = typeMap.get(tKey) || { order_type: tKey, count: 0, amount: 0 };
    tCur.count += 1; tCur.amount = round2(tCur.amount + amt); typeMap.set(tKey, tCur);

    for (const it of o.items || []) {
      const iCur = itemMap.get(it.name) || { name: it.name, total_qty: 0, total_revenue: 0 };
      iCur.total_qty += Number(it.quantity || 1);
      iCur.total_revenue = round2(iCur.total_revenue + Number(it.line_total || 0));
      itemMap.set(it.name, iCur);

      const menuItem = menuById.get(it.menu_item_id);
      const catName = catBySlug.get(menuItem?.category_slug) || 'Other';
      const cCur = catMap.get(catName) || { category: catName, qty: 0, revenue: 0 };
      cCur.qty += Number(it.quantity || 1);
      cCur.revenue = round2(cCur.revenue + Number(it.line_total || 0));
      catMap.set(catName, cCur);
    }
  }

  return {
    kpis: {
      total_orders: orders.length,
      total_revenue,
      collected_revenue,
      pending_orders,
      completed_orders,
      avg_order_value,
      today_orders: todayArr.length,
      today_revenue: round2(todayArr.reduce((s, o) => s + Number(o.grand_total || 0), 0)),
      week_orders: weekArr.length,
      week_revenue: round2(weekArr.reduce((s, o) => s + Number(o.grand_total || 0), 0)),
      month_orders: monthArr.length,
      month_revenue: round2(monthArr.reduce((s, o) => s + Number(o.grand_total || 0), 0)),
      total_menu_items: db.menu_items.length,
      available_menu_items: db.menu_items.filter((m) => m.is_available).length,
    },
    dailySeries: [...dayMap.values()].sort((a, b) => a.day.localeCompare(b.day)),
    weeklySeries: [...weekMap.values()].sort((a, b) => a.week.localeCompare(b.week)),
    monthlySeries: [...monthMap.values()].sort((a, b) => a.month.localeCompare(b.month)),
    bestSellers: [...itemMap.values()].sort((a, b) => b.total_qty - a.total_qty).slice(0, 8),
    paymentSplit: [...payMap.values()],
    orderTypeSplit: [...typeMap.values()],
    categorySales: [...catMap.values()].sort((a, b) => b.revenue - a.revenue).slice(0, 7),
  };
}

function getCurrentUser(db) {
  const token = localStorage.getItem('doh_token') || '';
  if (!token.startsWith('local:')) return null;
  const id = Number(token.split(':')[1]);
  return db.users.find((u) => u.id === id) || null;
}

export async function handleLocalApi(rawPath, options = {}) {
  const method = (options.method || 'GET').toUpperCase();
  const body = options.body || {};
  const url = new URL(rawPath, window.location.origin);
  const pathname = url.pathname;
  const q = url.searchParams;
  const db = loadDb();

  // Health
  if (pathname === '/health') return { ok: true, mode: 'vercel-local' };

  // Auth
  if (pathname === '/auth/login' && method === 'POST') {
    const email = String(body.email || '').trim().toLowerCase();
    const user = db.users.find((u) => u.email.toLowerCase() === email && u.password === String(body.password || ''));
    if (!user) throw new Error('Invalid email or password.');
    return { token: `local:${user.id}`, user: publicUser(user) };
  }
  if (pathname === '/auth/me') {
    const user = getCurrentUser(db);
    if (!user) throw new Error('Session expired or invalid token.');
    return { user: publicUser(user) };
  }
  if (pathname === '/auth/staff' && method === 'GET') {
    return { staff: db.users.map(publicUser) };
  }
  if (pathname === '/auth/staff' && method === 'POST') {
    const email = String(body.email || '').trim().toLowerCase();
    if (db.users.some((u) => u.email.toLowerCase() === email)) {
      throw new Error('An account with this email already exists.');
    }
    const created = {
      id: nextId(db.users),
      name: String(body.name).trim(),
      email,
      password: String(body.password),
      role: ['owner', 'kitchen', 'staff'].includes(body.role) ? body.role : 'staff',
      created_at: nowLocal(),
    };
    db.users.push(created);
    saveDb(db);
    return { user: publicUser(created) };
  }
  if (pathname.startsWith('/auth/staff/') && method === 'DELETE') {
    const id = Number(pathname.split('/').pop());
    db.users = db.users.filter((u) => u.id !== id);
    saveDb(db);
    return { deleted: true };
  }

  // Settings
  if (pathname === '/settings' && method === 'GET') {
    return { settings: db.settings };
  }
  if (pathname === '/settings' && method === 'PUT') {
    db.settings = { ...db.settings, ...body };
    saveDb(db);
    liveBus.emit('settings:updated', db.settings);
    return { settings: db.settings };
  }

  // Menu Categories
  if (pathname === '/menu/categories') {
    const categories = db.categories.map((c) => ({
      ...c,
      item_count: db.menu_items.filter((m) => m.category_slug === c.slug).length,
    }));
    return { categories };
  }

  // Menu List
  if (pathname === '/menu' && method === 'GET') {
    let items = [...db.menu_items];
    const cat = q.get('category');
    const group = q.get('group');
    const best = q.get('bestseller');
    const avail = q.get('available');
    const search = (q.get('search') || '').trim().toLowerCase();
    if (cat && cat !== 'all') items = items.filter((m) => m.category_slug === cat);
    if (group && group !== 'all') {
      const slugs = new Set(db.categories.filter((c) => c.group_type === group).map((c) => c.slug));
      items = items.filter((m) => slugs.has(m.category_slug));
    }
    if (best === '1' || best === 'true') items = items.filter((m) => m.is_bestseller);
    if (avail === '1' || avail === 'true') items = items.filter((m) => m.is_available);
    if (search) {
      items = items.filter((m) => `${m.name} ${m.description} ${m.subcategory} ${m.category_slug}`.toLowerCase().includes(search));
    }
    return { items };
  }

  if (pathname === '/menu' && method === 'POST') {
    const created = {
      id: nextId(db.menu_items),
      category_slug: String(body.category_slug || 'pizza'),
      subcategory: String(body.subcategory || ''),
      name: String(body.name || '').trim(),
      description: String(body.description || '').trim(),
      price: Number(body.price || 0),
      variants: Array.isArray(body.variants) ? body.variants : [],
      addons: Array.isArray(body.addons) ? body.addons : [],
      image_url: body.image_url || '/images/cat-pizza.jpg',
      is_veg: body.is_veg !== false,
      is_bestseller: Boolean(body.is_bestseller),
      is_available: body.is_available !== false,
      rating: 4.8,
      sort_order: db.menu_items.length + 1,
      created_at: nowLocal(),
      updated_at: nowLocal(),
    };
    db.menu_items.push(created);
    saveDb(db);
    liveBus.emit('menu:updated', { action: 'create', item: created });
    return { item: created };
  }

  const availMatch = pathname.match(/^\/menu\/(\d+)\/availability$/);
  if (availMatch && method === 'PATCH') {
    const id = Number(availMatch[1]);
    const item = db.menu_items.find((m) => m.id === id);
    if (!item) throw new Error('Menu item not found.');
    item.is_available = body.is_available !== undefined ? Boolean(body.is_available) : !item.is_available;
    item.updated_at = nowLocal();
    saveDb(db);
    liveBus.emit('menu:updated', { action: 'availability', item });
    return { item };
  }

  const menuIdMatch = pathname.match(/^\/menu\/(\d+)$/);
  if (menuIdMatch) {
    const id = Number(menuIdMatch[1]);
    const idx = db.menu_items.findIndex((m) => m.id === id);
    if (idx === -1) throw new Error('Menu item not found.');
    if (method === 'GET') return { item: db.menu_items[idx] };
    if (method === 'PUT') {
      db.menu_items[idx] = { ...db.menu_items[idx], ...body, id, price: Number(body.price ?? db.menu_items[idx].price), updated_at: nowLocal() };
      saveDb(db);
      liveBus.emit('menu:updated', { action: 'update', item: db.menu_items[idx] });
      return { item: db.menu_items[idx] };
    }
    if (method === 'DELETE') {
      db.menu_items.splice(idx, 1);
      saveDb(db);
      liveBus.emit('menu:updated', { action: 'delete', id });
      return { deleted: true, id };
    }
  }

  // Tables & Browser-Generated QR Codes
  if (pathname === '/tables' && method === 'GET') {
    const includeQr = q.get('qr') === '1';
    const origin = q.get('origin') || window.location.origin;
    const sorted = [...db.tables].sort((a, b) => a.table_number - b.table_number);
    if (!includeQr) return { tables: sorted };
    const enriched = await Promise.all(
      sorted.map(async (t) => {
        const qr_url = `${origin}/menu?table=${t.table_number}`;
        const qr_data_url = await makeQr(qr_url);
        return { ...t, qr_url, qr_data_url };
      })
    );
    return { tables: enriched };
  }

  if (pathname === '/tables' && method === 'POST') {
    const num = Number(body.table_number);
    if (!num || num < 1) throw new Error('Valid table number is required.');
    if (db.tables.some((t) => t.table_number === num)) throw new Error(`Table ${num} already exists.`);
    const created = {
      id: nextId(db.tables),
      table_number: num,
      label: body.label || `Table ${String(num).padStart(2, '0')}`,
      capacity: Number(body.capacity) || 4,
      zone: body.zone || 'Indoor',
      status: 'available',
      qr_token: `tbl-${num}-${Date.now().toString(36)}`,
      created_at: nowLocal(),
    };
    db.tables.push(created);
    saveDb(db);
    liveBus.emit('tables:updated');
    return { table: created };
  }

  const tableIdMatch = pathname.match(/^\/tables\/(\d+)$/);
  if (tableIdMatch) {
    const id = Number(tableIdMatch[1]);
    const idx = db.tables.findIndex((t) => t.id === id);
    if (idx === -1) throw new Error('Table not found.');
    if (method === 'PATCH') {
      db.tables[idx] = { ...db.tables[idx], ...body, id };
      saveDb(db);
      liveBus.emit('tables:updated');
      return { table: db.tables[idx] };
    }
    if (method === 'DELETE') {
      db.tables.splice(idx, 1);
      saveDb(db);
      liveBus.emit('tables:updated');
      return { deleted: true };
    }
  }

  // Reviews
  if (pathname === '/reviews' && method === 'GET') {
    const reviews = [...db.reviews].sort((a, b) => b.id - a.id);
    const avg = reviews.length ? round2(reviews.reduce((s, r) => s + Number(r.rating), 0) / reviews.length) : 4.9;
    return { reviews, stats: { total: reviews.length, avg_rating: Number(avg.toFixed(1)) } };
  }
  if (pathname === '/reviews' && method === 'POST') {
    const created = {
      id: nextId(db.reviews),
      customer_name: String(body.customer_name || 'Guest').trim(),
      rating: Math.max(1, Math.min(5, Math.round(Number(body.rating || 5)))),
      comment: String(body.comment || '').trim(),
      favorite_item: String(body.favorite_item || '').trim(),
      created_at: nowLocal(),
    };
    db.reviews.unshift(created);
    saveDb(db);
    return { review: created };
  }

  // Analytics
  if (pathname === '/analytics/summary') {
    return computeAnalytics(db);
  }

  // Clear all orders (owner)
  if (pathname === '/orders' && method === 'DELETE') {
    db.orders = [];
    db.tables.forEach((t) => { t.status = 'available'; });
    saveDb(db);
    liveBus.emit('order:updated', { cleared: true });
    liveBus.emit('tables:updated');
    return { cleared: true };
  }

  // Orders
  if (pathname === '/orders' && method === 'GET') {
    const status = q.get('status');
    const limit = Number(q.get('limit') || 100);
    let orders = [...db.orders].sort((a, b) => b.id - a.id);
    if (status && status !== 'all') {
      if (status === 'active') orders = orders.filter((o) => ['new', 'preparing', 'ready'].includes(o.status));
      else orders = orders.filter((o) => o.status === status);
    }
    return { orders: orders.slice(0, limit) };
  }

  const trackMatch = pathname.match(/^\/orders\/track\/(.+)$/);
  if (trackMatch) {
    const num = decodeURIComponent(trackMatch[1]).trim();
    const order = db.orders.find((o) => o.order_number === num);
    if (!order) throw new Error('Order not found. Please check your order number.');
    const uri = buildUpiUri({
      upiId: db.settings.upi_id,
      payeeName: db.settings.upi_name || db.settings.cafe_name,
      amount: order.grand_total,
      orderNumber: order.order_number,
    });
    const qr_data_url = await makeQr(uri);
    return { order, upi: { id: db.settings.upi_id, name: db.settings.upi_name, uri, qr_data_url }, cafe: db.settings };
  }

  const billMatch = pathname.match(/^\/orders\/(\d+)\/bill$/);
  if (billMatch) {
    const id = Number(billMatch[1]);
    const order = db.orders.find((o) => o.id === id);
    if (!order) throw new Error('Order not found.');
    const uri = buildUpiUri({
      upiId: db.settings.upi_id,
      payeeName: db.settings.upi_name || db.settings.cafe_name,
      amount: order.grand_total,
      orderNumber: order.order_number,
    });
    const qr_data_url = await makeQr(uri, '#ffffff');
    return { order, upi: { id: db.settings.upi_id, uri, qr_data_url }, cafe: db.settings };
  }

  if (pathname === '/orders' && method === 'POST') {
    const itemsIn = Array.isArray(body.items) ? body.items : [];
    if (itemsIn.length === 0) throw new Error('Your cart is empty.');

    const lineItems = itemsIn.map((reqItem, idx) => {
      const mi = db.menu_items.find((m) => m.id === Number(reqItem.menu_item_id));
      const qty = Math.max(1, Number(reqItem.quantity) || 1);
      let unitPrice = mi ? Number(mi.price) : Number(reqItem.unit_price || 0);
      const variantLabel = String(reqItem.variant_label || '');
      const addons = [];
      if (mi && variantLabel && mi.variants?.length) {
        const mv = mi.variants.find((v) => v.label.toLowerCase() === variantLabel.toLowerCase());
        if (mv) unitPrice = Number(mv.price);
      }
      if (mi && Array.isArray(reqItem.addons) && mi.addons?.length) {
        const szKey = variantLabel || 'Regular';
        for (const aName of reqItem.addons) {
          const label = typeof aName === 'string' ? aName : aName?.label;
          const found = mi.addons.find((a) => a.label === label);
          if (found) {
            const p = Number(found.prices?.[szKey] ?? found.price ?? 0);
            addons.push({ label: found.label, price: p });
            unitPrice += p;
          }
        }
      }
      return {
        id: idx + 1,
        menu_item_id: mi?.id || null,
        name: mi?.name || reqItem.name || 'Café Item',
        variant_label: variantLabel,
        addons,
        unit_price: unitPrice,
        quantity: qty,
        line_total: round2(unitPrice * qty),
        notes: reqItem.notes || '',
      };
    });

    const subtotal = round2(lineItems.reduce((s, x) => s + x.line_total, 0));
    const discountPct = Number(db.settings.default_discount_pct || 0);
    const discountAmount = round2((subtotal * discountPct) / 100);
    const taxRate = Number(db.settings.tax_rate ?? 5);
    const taxAmount = round2(((subtotal - discountAmount) * taxRate) / 100);
    const grandTotal = round2(subtotal - discountAmount + taxAmount);

    const orderNumber = generateOrderNumber();
    const order = {
      id: nextId(db.orders),
      order_number: orderNumber,
      table_number: body.order_type === 'dine_in' && body.table_number ? Number(body.table_number) : null,
      order_type: body.order_type || 'dine_in',
      customer_name: body.customer_name || 'Guest',
      customer_phone: body.customer_phone || '',
      delivery_address: body.delivery_address || '',
      special_instructions: body.special_instructions || '',
      subtotal,
      discount_pct: discountPct,
      discount_amount: discountAmount,
      tax_rate: taxRate,
      tax_amount: taxAmount,
      grand_total: grandTotal,
      status: 'new',
      payment_status: 'pending',
      payment_method: body.payment_method || 'upi',
      payment_ref: '',
      payment_screenshot: '',
      payment_screenshot_at: '',
      created_at: nowLocal(),
      updated_at: nowLocal(),
      items: lineItems,
    };

    db.orders.unshift(order);
    if (order.table_number) {
      const tbl = db.tables.find((t) => t.table_number === order.table_number);
      if (tbl) tbl.status = 'occupied';
    }
    saveDb(db);

    const uri = buildUpiUri({
      upiId: db.settings.upi_id,
      payeeName: db.settings.upi_name || db.settings.cafe_name,
      amount: order.grand_total,
      orderNumber: order.order_number,
    });
    const qr_data_url = await makeQr(uri);
    liveBus.emit('order:new', order);
    liveBus.emit('tables:updated');
    return { order, upi: { id: db.settings.upi_id, name: db.settings.upi_name, uri, qr_data_url } };
  }

  const ordStatusMatch = pathname.match(/^\/orders\/(\d+)\/status$/);
  if (ordStatusMatch && method === 'PATCH') {
    const id = Number(ordStatusMatch[1]);
    const order = db.orders.find((o) => o.id === id);
    if (!order) throw new Error('Order not found.');
    order.status = body.status || order.status;
    order.updated_at = nowLocal();
    if (order.table_number && (order.status === 'served' || order.status === 'cancelled')) {
      const stillActive = db.orders.some((o) => o.table_number === order.table_number && ['new', 'preparing', 'ready'].includes(o.status));
      if (!stillActive) {
        const tbl = db.tables.find((t) => t.table_number === order.table_number);
        if (tbl) tbl.status = 'available';
      }
    }
    saveDb(db);
    liveBus.emit('order:updated', order);
    liveBus.emit('order:status', order);
    liveBus.emit('tables:updated');
    return { order };
  }

  const ordPayMatch = pathname.match(/^\/orders\/(\d+)\/payment$/);
  if (ordPayMatch && method === 'PATCH') {
    const id = Number(ordPayMatch[1]);
    const order = db.orders.find((o) => o.id === id);
    if (!order) throw new Error('Order not found.');
    if (body.payment_status === 'paid' || body.payment_status === 'pending') {
      order.payment_status = body.payment_status;
    }
    if (body.payment_method) order.payment_method = body.payment_method;
    if (body.payment_ref !== undefined) order.payment_ref = String(body.payment_ref || '').trim().slice(0, 64);
    if (body.payment_screenshot !== undefined) {
      const raw = String(body.payment_screenshot || '');
      if (raw === '') {
        order.payment_screenshot = '';
        order.payment_screenshot_at = '';
      } else {
        if (!/^data:image\/(png|jpe?g|webp|gif);base64,/i.test(raw)) {
          throw new Error('Please upload a valid image file (PNG, JPG, WEBP, or GIF).');
        }
        order.payment_screenshot = raw;
        order.payment_screenshot_at = nowLocal();
      }
    }
    order.updated_at = nowLocal();
    try {
      saveDb(db);
    } catch {
      throw new Error('Browser storage is full. Please try a smaller screenshot.');
    }
    liveBus.emit('order:updated', order);
    liveBus.emit('order:status', order);
    return { order };
  }

  throw new Error(`Endpoint not found: ${pathname}`);
}
