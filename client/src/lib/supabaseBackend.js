import QRCode from 'qrcode';
import { supabase } from './supabaseClient.js';
import { liveBus } from './liveBus.js';

const round2 = (n) => Math.round((Number(n) + Number.EPSILON) * 100) / 100;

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

function normalizeMenuItem(row) {
  if (!row) return null;
  return {
    ...row,
    price: Number(row.price),
    rating: Number(row.rating ?? 4.8),
    variants: Array.isArray(row.variants) ? row.variants : [],
    addons: Array.isArray(row.addons) ? row.addons : [],
    is_veg: Boolean(row.is_veg),
    is_bestseller: Boolean(row.is_bestseller),
    is_available: Boolean(row.is_available),
  };
}

function normalizeOrder(row) {
  if (!row) return null;
  const items = Array.isArray(row.order_items)
    ? row.order_items
    : Array.isArray(row.items)
      ? row.items
      : [];
  return {
    ...row,
    subtotal: Number(row.subtotal ?? 0),
    discount_pct: Number(row.discount_pct ?? 0),
    discount_amount: Number(row.discount_amount ?? 0),
    tax_rate: Number(row.tax_rate ?? 5),
    tax_amount: Number(row.tax_amount ?? 0),
    grand_total: Number(row.grand_total ?? 0),
    items: items.map((it) => ({
      ...it,
      unit_price: Number(it.unit_price ?? 0),
      line_total: Number(it.line_total ?? 0),
      quantity: Number(it.quantity ?? 1),
      addons: Array.isArray(it.addons) ? it.addons : [],
    })),
  };
}

async function getSettingsMap() {
  const { data, error } = await supabase.from('settings').select('key, value');
  if (error) throw new Error(error.message);
  const map = {};
  for (const r of data || []) map[r.key] = r.value;
  return map;
}

export async function fetchOrderWithItemsById(id) {
  const { data, error } = await supabase
    .from('orders')
    .select('*, order_items(*)')
    .eq('id', Number(id))
    .single();
  if (error) throw new Error(error.message);
  return normalizeOrder(data);
}

function computeAnalytics(orders, menuItems, categories) {
  const activeOrders = orders.filter((o) => o.status !== 'cancelled');
  const now = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  const todayStr = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
  const monthStr = todayStr.slice(0, 7);
  const nowMs = now.getTime();

  const total_revenue = round2(activeOrders.reduce((s, o) => s + Number(o.grand_total || 0), 0));
  const collected_revenue = round2(
    orders.filter((o) => o.payment_status === 'paid').reduce((s, o) => s + Number(o.grand_total || 0), 0)
  );
  const pending_orders = orders.filter((o) => ['new', 'preparing', 'ready'].includes(o.status)).length;
  const completed_orders = orders.filter((o) => o.status === 'served').length;
  const avg_order_value = activeOrders.length ? round2(total_revenue / activeOrders.length) : 0;

  const toLocalDay = (iso) => {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return '';
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  };

  const todayArr = activeOrders.filter((o) => toLocalDay(o.created_at) === todayStr);
  const weekArr = activeOrders.filter((o) => nowMs - new Date(o.created_at).getTime() <= 7 * 86400000);
  const monthArr = activeOrders.filter((o) => toLocalDay(o.created_at).slice(0, 7) === monthStr);

  const dayMap = new Map();
  const weekMap = new Map();
  const monthMap = new Map();
  const itemMap = new Map();
  const payMap = new Map();
  const typeMap = new Map();
  const catMap = new Map();

  const menuById = new Map(menuItems.map((m) => [Number(m.id), m]));
  const catBySlug = new Map(categories.map((c) => [c.slug, c.name]));

  for (const o of activeOrders) {
    const day = toLocalDay(o.created_at);
    const dObj = new Date(o.created_at);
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

      const menuItem = menuById.get(Number(it.menu_item_id));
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
      total_menu_items: menuItems.length,
      available_menu_items: menuItems.filter((m) => m.is_available).length,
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

async function getCurrentProfile() {
  const { data: { session } } = await supabase.auth.getSession();
  if (!session?.user) return null;
  const { data: profile, error } = await supabase
    .from('staff_profiles')
    .select('id, name, email, role, created_at')
    .eq('id', session.user.id)
    .maybeSingle();
  if (error || !profile) return null;
  return { user: profile, token: session.access_token };
}

export async function handleSupabaseApi(rawPath, options = {}) {
  const method = (options.method || 'GET').toUpperCase();
  const body = options.body || {};
  const url = new URL(rawPath, window.location.origin);
  const pathname = url.pathname;
  const q = url.searchParams;

  // Health
  if (pathname === '/health') return { ok: true, mode: 'supabase' };

  // Auth (Real Supabase Auth + staff_profiles role lookup)
  if (pathname === '/auth/login' && method === 'POST') {
    const email = String(body.email || '').trim().toLowerCase();
    const password = String(body.password || '');
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw new Error(error.message || 'Invalid email or password.');

    const { data: profile, error: pErr } = await supabase
      .from('staff_profiles')
      .select('id, name, email, role, created_at')
      .eq('id', data.user.id)
      .maybeSingle();
    if (pErr || !profile) {
      await supabase.auth.signOut();
      throw new Error('This account has no café role assigned. Add a row to staff_profiles in Supabase.');
    }
    return { token: data.session.access_token, user: profile };
  }

  if (pathname === '/auth/me') {
    const info = await getCurrentProfile();
    if (!info) throw new Error('Session expired. Please log in again.');
    return { user: info.user };
  }

  if (pathname === '/auth/staff' && method === 'GET') {
    const { data, error } = await supabase
      .from('staff_profiles')
      .select('id, name, email, role, created_at')
      .order('created_at', { ascending: true });
    if (error) throw new Error(error.message);
    return { staff: data || [] };
  }

  if (pathname === '/auth/staff' && method === 'POST') {
    throw new Error(
      'To add a new staff login with Supabase Auth, create the user in Supabase Dashboard → Authentication → Users, then assign their role in staff_profiles (see supabase/seed.sql).'
    );
  }

  if (pathname.startsWith('/auth/staff/') && method === 'DELETE') {
    const id = pathname.split('/').pop();
    const { error } = await supabase.from('staff_profiles').delete().eq('id', id);
    if (error) throw new Error(error.message);
    return { deleted: true };
  }

  // Settings
  if (pathname === '/settings' && method === 'GET') {
    return { settings: await getSettingsMap() };
  }
  if (pathname === '/settings' && method === 'PUT') {
    const allowed = [
      'cafe_name', 'tagline', 'address', 'phone_primary', 'phone_secondary',
      'instagram', 'timings', 'upi_id', 'upi_name', 'tax_rate',
      'default_discount_pct', 'free_delivery', 'prep_time_note', 'email',
    ];
    const rows = allowed
      .filter((k) => body[k] !== undefined)
      .map((k) => ({ key: k, value: String(body[k]), updated_at: new Date().toISOString() }));
    if (rows.length) {
      const { error } = await supabase.from('settings').upsert(rows, { onConflict: 'key' });
      if (error) throw new Error(error.message);
    }
    const settings = await getSettingsMap();
    liveBus.emit('settings:updated', settings);
    return { settings };
  }

  // Categories
  if (pathname === '/menu/categories') {
    const [{ data: cats, error: cErr }, { data: items, error: iErr }] = await Promise.all([
      supabase.from('categories').select('*').order('sort_order', { ascending: true }),
      supabase.from('menu_items').select('category_slug'),
    ]);
    if (cErr) throw new Error(cErr.message);
    if (iErr) throw new Error(iErr.message);
    const counts = new Map();
    for (const it of items || []) counts.set(it.category_slug, (counts.get(it.category_slug) || 0) + 1);
    return {
      categories: (cats || []).map((c) => ({ ...c, item_count: counts.get(c.slug) || 0 })),
    };
  }

  // Menu List
  if (pathname === '/menu' && method === 'GET') {
    let query = supabase.from('menu_items').select('*').order('sort_order', { ascending: true }).order('id', { ascending: true });
    const cat = q.get('category');
    const best = q.get('bestseller');
    const avail = q.get('available');
    if (cat && cat !== 'all') query = query.eq('category_slug', cat);
    if (best === '1' || best === 'true') query = query.eq('is_bestseller', true);
    if (avail === '1' || avail === 'true') query = query.eq('is_available', true);
    const { data, error } = await query;
    if (error) throw new Error(error.message);
    let items = (data || []).map(normalizeMenuItem);
    const search = (q.get('search') || '').trim().toLowerCase();
    if (search) {
      items = items.filter((m) =>
        `${m.name} ${m.description} ${m.subcategory} ${m.category_slug}`.toLowerCase().includes(search)
      );
    }
    return { items };
  }

  if (pathname === '/menu' && method === 'POST') {
    const { data, error } = await supabase
      .from('menu_items')
      .insert({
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
      })
      .select()
      .single();
    if (error) throw new Error(error.message);
    const item = normalizeMenuItem(data);
    liveBus.emit('menu:updated', { action: 'create', item });
    return { item };
  }

  const availMatch = pathname.match(/^\/menu\/(\d+)\/availability$/);
  if (availMatch && method === 'PATCH') {
    const id = Number(availMatch[1]);
    const { data, error } = await supabase
      .from('menu_items')
      .update({ is_available: Boolean(body.is_available) })
      .eq('id', id)
      .select()
      .single();
    if (error) throw new Error(error.message);
    const item = normalizeMenuItem(data);
    liveBus.emit('menu:updated', { action: 'availability', item });
    return { item };
  }

  const menuIdMatch = pathname.match(/^\/menu\/(\d+)$/);
  if (menuIdMatch) {
    const id = Number(menuIdMatch[1]);
    if (method === 'GET') {
      const { data, error } = await supabase.from('menu_items').select('*').eq('id', id).single();
      if (error) throw new Error(error.message);
      return { item: normalizeMenuItem(data) };
    }
    if (method === 'PUT') {
      const patch = {};
      ['category_slug', 'subcategory', 'name', 'description', 'image_url', 'variants', 'addons', 'is_veg', 'is_bestseller', 'is_available'].forEach((k) => {
        if (body[k] !== undefined) patch[k] = body[k];
      });
      if (body.price !== undefined) patch.price = Number(body.price);
      const { data, error } = await supabase.from('menu_items').update(patch).eq('id', id).select().single();
      if (error) throw new Error(error.message);
      const item = normalizeMenuItem(data);
      liveBus.emit('menu:updated', { action: 'update', item });
      return { item };
    }
    if (method === 'DELETE') {
      const { error } = await supabase.from('menu_items').delete().eq('id', id);
      if (error) throw new Error(error.message);
      liveBus.emit('menu:updated', { action: 'delete', id });
      return { deleted: true, id };
    }
  }

  // Tables & QR
  if (pathname === '/tables' && method === 'GET') {
    const includeQr = q.get('qr') === '1';
    const origin = q.get('origin') || window.location.origin;
    const { data, error } = await supabase.from('cafe_tables').select('*').order('table_number', { ascending: true });
    if (error) throw new Error(error.message);
    if (!includeQr) return { tables: data || [] };
    const enriched = await Promise.all(
      (data || []).map(async (t) => {
        const qr_url = `${origin}/menu?table=${t.table_number}`;
        return { ...t, qr_url, qr_data_url: await makeQr(qr_url) };
      })
    );
    return { tables: enriched };
  }

  if (pathname === '/tables' && method === 'POST') {
    const num = Number(body.table_number);
    const { data, error } = await supabase
      .from('cafe_tables')
      .insert({
        table_number: num,
        label: body.label || `Table ${String(num).padStart(2, '0')}`,
        capacity: Number(body.capacity) || 4,
        zone: body.zone || 'Indoor',
        status: 'available',
        qr_token: `tbl-${num}-${Date.now().toString(36)}`,
      })
      .select()
      .single();
    if (error) throw new Error(error.message);
    liveBus.emit('tables:updated');
    return { table: data };
  }

  const tableIdMatch = pathname.match(/^\/tables\/(\d+)$/);
  if (tableIdMatch) {
    const id = Number(tableIdMatch[1]);
    if (method === 'PATCH') {
      const patch = {};
      ['label', 'capacity', 'zone', 'status'].forEach((k) => {
        if (body[k] !== undefined) patch[k] = body[k];
      });
      const { data, error } = await supabase.from('cafe_tables').update(patch).eq('id', id).select().single();
      if (error) throw new Error(error.message);
      liveBus.emit('tables:updated');
      return { table: data };
    }
    if (method === 'DELETE') {
      const { error } = await supabase.from('cafe_tables').delete().eq('id', id);
      if (error) throw new Error(error.message);
      liveBus.emit('tables:updated');
      return { deleted: true };
    }
  }

  // Reviews
  if (pathname === '/reviews' && method === 'GET') {
    const { data, error } = await supabase.from('reviews').select('*').order('id', { ascending: false }).limit(50);
    if (error) throw new Error(error.message);
    const reviews = data || [];
    const avg = reviews.length ? round2(reviews.reduce((s, r) => s + Number(r.rating), 0) / reviews.length) : 4.9;
    return { reviews, stats: { total: reviews.length, avg_rating: Number(avg.toFixed(1)) } };
  }

  if (pathname === '/reviews' && method === 'POST') {
    const { data, error } = await supabase
      .from('reviews')
      .insert({
        customer_name: String(body.customer_name || 'Guest').trim().slice(0, 60),
        rating: Math.max(1, Math.min(5, Math.round(Number(body.rating || 5)))),
        comment: String(body.comment || '').trim().slice(0, 400),
        favorite_item: String(body.favorite_item || '').trim().slice(0, 80),
      })
      .select()
      .single();
    if (error) throw new Error(error.message);
    return { review: data };
  }

  // Analytics Summary (Daily, Weekly, Monthly, Revenue, Pending/Completed, Best-Sellers)
  if (pathname === '/analytics/summary') {
    const [ordRes, menuRes, catRes] = await Promise.all([
      supabase.from('orders').select('*, order_items(*)').order('created_at', { ascending: false }),
      supabase.from('menu_items').select('id, category_slug, is_available'),
      supabase.from('categories').select('slug, name'),
    ]);
    if (ordRes.error) throw new Error(ordRes.error.message);
    if (menuRes.error) throw new Error(menuRes.error.message);
    if (catRes.error) throw new Error(catRes.error.message);
    const orders = (ordRes.data || []).map(normalizeOrder);
    return computeAnalytics(orders, menuRes.data || [], catRes.data || []);
  }

  // Orders — Clear All (Owner only)
  if (pathname === '/orders' && method === 'DELETE') {
    const { error: oErr } = await supabase.from('orders').delete().gte('id', 0);
    if (oErr) throw new Error(oErr.message);
    await supabase.from('cafe_tables').update({ status: 'available' }).neq('status', 'available');
    liveBus.emit('order:updated', { cleared: true });
    liveBus.emit('tables:updated');
    return { cleared: true };
  }

  // Orders — List
  if (pathname === '/orders' && method === 'GET') {
    const limit = Number(q.get('limit') || 100);
    const status = q.get('status');
    let query = supabase.from('orders').select('*, order_items(*)').order('id', { ascending: false }).limit(limit);
    if (status && status !== 'all') {
      if (status === 'active') query = query.in('status', ['new', 'preparing', 'ready']);
      else query = query.eq('status', status);
    }
    const { data, error } = await query;
    if (error) throw new Error(error.message);
    return { orders: (data || []).map(normalizeOrder) };
  }

  // Orders — Public Track via RPC
  const trackMatch = pathname.match(/^\/orders\/track\/(.+)$/);
  if (trackMatch) {
    const num = decodeURIComponent(trackMatch[1]).trim();
    const [{ data: orderRaw, error }, settings] = await Promise.all([
      supabase.rpc('track_order_by_number', { p_order_number: num }),
      getSettingsMap(),
    ]);
    if (error) throw new Error(error.message);
    if (!orderRaw) throw new Error('Order not found. Please check your order number.');
    const order = normalizeOrder(orderRaw);
    const uri = buildUpiUri({
      upiId: settings.upi_id,
      payeeName: settings.upi_name || settings.cafe_name,
      amount: order.grand_total,
      orderNumber: order.order_number,
    });
    const qr_data_url = await makeQr(uri);
    return { order, upi: { id: settings.upi_id || 'dineohub@upi', name: settings.upi_name || settings.cafe_name, uri, qr_data_url }, cafe: settings };
  }

  // Orders — Bill Modal
  const billMatch = pathname.match(/^\/orders\/(\d+)\/bill$/);
  if (billMatch) {
    const [order, settings] = await Promise.all([
      fetchOrderWithItemsById(billMatch[1]),
      getSettingsMap(),
    ]);
    const uri = buildUpiUri({
      upiId: settings.upi_id,
      payeeName: settings.upi_name || settings.cafe_name,
      amount: order.grand_total,
      orderNumber: order.order_number,
    });
    const qr_data_url = await makeQr(uri, '#ffffff');
    return { order, upi: { id: settings.upi_id || 'dineohub@upi', uri, qr_data_url }, cafe: settings };
  }

  // Orders — Place Order via Authoritative Postgres RPC
  if (pathname === '/orders' && method === 'POST') {
    const [{ data: orderRaw, error }, settings] = await Promise.all([
      supabase.rpc('place_customer_order', { p_payload: body }),
      getSettingsMap(),
    ]);
    if (error) throw new Error(error.message);
    const order = normalizeOrder(orderRaw);
    const uri = buildUpiUri({
      upiId: settings.upi_id,
      payeeName: settings.upi_name || settings.cafe_name,
      amount: order.grand_total,
      orderNumber: order.order_number,
    });
    const qr_data_url = await makeQr(uri);
    liveBus.emit('order:new', order);
    liveBus.emit('tables:updated');
    return { order, upi: { id: settings.upi_id || 'dineohub@upi', name: settings.upi_name || settings.cafe_name, uri, qr_data_url } };
  }

  // Orders — Kitchen / Owner Status Update
  const ordStatusMatch = pathname.match(/^\/orders\/(\d+)\/status$/);
  if (ordStatusMatch && method === 'PATCH') {
    const id = Number(ordStatusMatch[1]);
    const nextStatus = body.status;
    const { data, error } = await supabase
      .from('orders')
      .update({ status: nextStatus })
      .eq('id', id)
      .select('*, order_items(*)')
      .single();
    if (error) throw new Error(error.message);
    const order = normalizeOrder(data);

    if (order.table_number && (nextStatus === 'served' || nextStatus === 'cancelled')) {
      const { count } = await supabase
        .from('orders')
        .select('id', { count: 'exact', head: true })
        .eq('table_number', order.table_number)
        .in('status', ['new', 'preparing', 'ready']);
      if ((count || 0) === 0) {
        await supabase.from('cafe_tables').update({ status: 'available' }).eq('table_number', order.table_number);
      }
    }

    liveBus.emit('order:updated', order);
    liveBus.emit('order:status', order);
    liveBus.emit('tables:updated');
    return { order };
  }

  // Orders — Payment Status & Screenshot Upload
  const ordPayMatch = pathname.match(/^\/orders\/(\d+)\/payment$/);
  if (ordPayMatch && method === 'PATCH') {
    const id = Number(ordPayMatch[1]);
    const { payment_status, payment_method, payment_ref, payment_screenshot } = body;

    // If marking paid/pending or changing payment method, require authenticated staff session
    const { data: { session } } = await supabase.auth.getSession();
    if (session && (payment_status === 'paid' || payment_status === 'pending' || payment_method)) {
      const patch = {};
      if (payment_status === 'paid' || payment_status === 'pending') patch.payment_status = payment_status;
      if (payment_method) patch.payment_method = payment_method;
      if (payment_ref !== undefined) patch.payment_ref = String(payment_ref || '').trim().slice(0, 64);
      if (payment_screenshot !== undefined) {
        patch.payment_screenshot = String(payment_screenshot || '');
        patch.payment_screenshot_at = patch.payment_screenshot ? new Date().toISOString().replace('T', ' ').slice(0, 19) : '';
      }
      const { data, error } = await supabase
        .from('orders')
        .update(patch)
        .eq('id', id)
        .select('*, order_items(*)')
        .single();
      if (error) throw new Error(error.message);
      const order = normalizeOrder(data);
      liveBus.emit('order:updated', order);
      liveBus.emit('order:status', order);
      return { order };
    }

    // Public customer uploading UPI screenshot / UTR ref via safe RPC
    const { data: orderRaw, error } = await supabase.rpc('submit_payment_proof', {
      p_order_id: id,
      p_payment_ref: payment_ref !== undefined ? String(payment_ref || '') : null,
      p_payment_screenshot: payment_screenshot !== undefined ? String(payment_screenshot || '') : null,
    });
    if (error) throw new Error(error.message);
    const order = normalizeOrder(orderRaw);
    liveBus.emit('order:updated', order);
    liveBus.emit('order:status', order);
    return { order };
  }

  throw new Error(`Endpoint not found: ${pathname}`);
}
