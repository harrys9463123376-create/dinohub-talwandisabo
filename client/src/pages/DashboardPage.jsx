import React, { useEffect, useState } from 'react';
import {
  LayoutDashboard, UtensilsCrossed, ClipboardList, QrCode, Settings as SettingsIcon,
  TrendingUp, ShoppingBag, Clock, CheckCircle2, Plus, Pencil, Trash2,
  Printer, Download, X, RefreshCw, Users, DollarSign, Save, Image as ImageIcon
} from 'lucide-react';
import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip,
  BarChart, Bar, PieChart, Pie, Cell, CartesianGrid
} from 'recharts';
import { api, formatDateTime, formatINR } from '../lib/api';
import { useAuth } from '../context/AuthContext';
import { useSocket } from '../context/SocketContext';
import { useToast } from '../components/Toast';
import BillModal from '../components/BillModal';
import { ScreenshotLightbox } from '../components/PaymentScreenshotUploader';

const CHART_COLORS = ['#d4a44d', '#b88a63', '#7c4d32', '#ecc97b', '#5c3723', '#e9dcc8'];

const EMPTY_ITEM = {
  category_slug: 'pizza',
  subcategory: '',
  name: '',
  description: '',
  price: '',
  image_url: '/images/cat-pizza.jpg',
  is_veg: true,
  is_bestseller: false,
  is_available: true,
};

export default function DashboardPage({ onSettingsUpdated }) {
  const { user } = useAuth();
  const { socket } = useSocket();
  const { addToast } = useToast();

  const [tab, setTab] = useState('overview');
  const [range, setRange] = useState('daily');
  const [analytics, setAnalytics] = useState(null);
  const [orders, setOrders] = useState([]);
  const [menuItems, setMenuItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [tables, setTables] = useState([]);
  const [settings, setSettings] = useState({});
  const [staff, setStaff] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modals
  const [itemModalOpen, setItemModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [itemForm, setItemForm] = useState(EMPTY_ITEM);
  const [billModalData, setBillModalData] = useState(null);
  const [proofOrder, setProofOrder] = useState(null);
  const [markingPaid, setMarkingPaid] = useState(false);
  const [newTable, setNewTable] = useState({ table_number: '', label: '', capacity: 4, zone: 'Indoor' });
  const [newStaff, setNewStaff] = useState({ name: '', email: '', password: '', role: 'kitchen' });

  const loadAll = async () => {
    setLoading(true);
    try {
      const origin = encodeURIComponent(window.location.origin);
      const [anRes, ordRes, catRes, menuRes, tblRes, setRes] = await Promise.all([
        api('/analytics/summary'),
        api('/orders?limit=120'),
        api('/menu/categories'),
        api('/menu'),
        api(`/tables?qr=1&origin=${origin}`),
        api('/settings'),
      ]);
      setAnalytics(anRes);
      setOrders(ordRes.orders || []);
      setCategories(catRes.categories || []);
      setMenuItems(menuRes.items || []);
      setTables(tblRes.tables || []);
      setSettings(setRes.settings || {});

      if (user?.role === 'owner') {
        api('/auth/staff').then((r) => setStaff(r.staff || [])).catch(() => {});
      }
    } catch (err) {
      addToast(err.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAll();
  }, []);

  useEffect(() => {
    if (!socket) return;
    const refresh = () => loadAll();
    socket.on('order:new', refresh);
    socket.on('order:updated', refresh);
    socket.on('tables:updated', refresh);
    return () => {
      socket.off('order:new', refresh);
      socket.off('order:updated', refresh);
      socket.off('tables:updated', refresh);
    };
  }, [socket]);

  // Menu Item CRUD
  const openCreateItem = () => {
    setEditingItem(null);
    setItemForm(EMPTY_ITEM);
    setItemModalOpen(true);
  };

  const openEditItem = (it) => {
    setEditingItem(it);
    setItemForm({
      category_slug: it.category_slug,
      subcategory: it.subcategory || '',
      name: it.name,
      description: it.description || '',
      price: it.price,
      image_url: it.image_url || '/images/cat-pizza.jpg',
      is_veg: it.is_veg,
      is_bestseller: it.is_bestseller,
      is_available: it.is_available,
    });
    setItemModalOpen(true);
  };

  const saveMenuItem = async (e) => {
    e.preventDefault();
    try {
      const payload = { ...itemForm, price: Number(itemForm.price) };
      if (editingItem) {
        await api(`/menu/${editingItem.id}`, { method: 'PUT', body: payload });
        addToast(`${itemForm.name} updated`);
      } else {
        await api('/menu', { method: 'POST', body: payload });
        addToast(`${itemForm.name} added to menu`);
      }
      setItemModalOpen(false);
      loadAll();
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  const toggleAvailability = async (it) => {
    try {
      await api(`/menu/${it.id}/availability`, {
        method: 'PATCH',
        body: { is_available: !it.is_available },
      });
      setMenuItems((prev) =>
        prev.map((m) => (m.id === it.id ? { ...m, is_available: !m.is_available } : m))
      );
      addToast(`${it.name} marked ${!it.is_available ? 'Available' : 'Sold Out'}`);
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  const deleteMenuItem = async (it) => {
    if (!window.confirm(`Delete "${it.name}" from menu?`)) return;
    try {
      await api(`/menu/${it.id}`, { method: 'DELETE' });
      setMenuItems((prev) => prev.filter((m) => m.id !== it.id));
      addToast(`${it.name} removed`);
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  // Order actions
  const updateOrderStatus = async (id, status) => {
    try {
      await api(`/orders/${id}/status`, { method: 'PATCH', body: { status } });
      addToast(`Order status → ${status.toUpperCase()}`);
      loadAll();
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  const openBill = async (orderId) => {
    try {
      const data = await api(`/orders/${orderId}/bill`);
      setBillModalData(data);
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  const handleVerifyPaid = async (order) => {
    if (!order) return;
    setMarkingPaid(true);
    try {
      const res = await api(`/orders/${order.id}/payment`, {
        method: 'PATCH',
        body: {
          payment_status: 'paid',
          payment_method: order.payment_method,
          payment_ref: order.payment_ref || '',
        },
      });
      setProofOrder(res.order);
      addToast(`Payment verified for ${order.order_number}`);
      loadAll();
    } catch (err) {
      addToast(err.message, 'error');
    } finally {
      setMarkingPaid(false);
    }
  };

  const handleClearAllOrders = async () => {
    if (!window.confirm('Clear ALL order history permanently? This cannot be undone.')) return;
    try {
      await api('/orders', { method: 'DELETE' });
      localStorage.removeItem('doh_last_order');
      setOrders([]);
      addToast('All order history cleared!');
      loadAll();
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  // Table actions
  const handleAddTable = async (e) => {
    e.preventDefault();
    try {
      await api('/tables', { method: 'POST', body: newTable });
      setNewTable({ table_number: '', label: '', capacity: 4, zone: 'Indoor' });
      addToast('Table created with unique QR code!');
      loadAll();
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  const updateTableStatus = async (id, status) => {
    try {
      await api(`/tables/${id}`, { method: 'PATCH', body: { status } });
      loadAll();
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  const deleteTable = async (t) => {
    if (!window.confirm(`Delete ${t.label}?`)) return;
    try {
      await api(`/tables/${t.id}`, { method: 'DELETE' });
      loadAll();
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  const downloadQr = (t) => {
    const a = document.createElement('a');
    a.href = t.qr_data_url;
    a.download = `DineOHub-Table-${String(t.table_number).padStart(2, '0')}-QR.png`;
    a.click();
  };

  // Settings save
  const handleSaveSettings = async (e) => {
    e.preventDefault();
    try {
      const res = await api('/settings', { method: 'PUT', body: settings });
      setSettings(res.settings);
      onSettingsUpdated && onSettingsUpdated(res.settings);
      addToast('Café settings & UPI configuration saved!');
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  const handleAddStaff = async (e) => {
    e.preventDefault();
    try {
      await api('/auth/staff', { method: 'POST', body: newStaff });
      setNewStaff({ name: '', email: '', password: '', role: 'kitchen' });
      addToast('Staff account created!');
      loadAll();
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  const chartData =
    range === 'daily'
      ? analytics?.dailySeries?.map((d) => ({ label: d.day.slice(5), revenue: d.revenue, orders: d.orders })) || []
      : range === 'weekly'
        ? analytics?.weeklySeries?.map((w) => ({ label: w.week, revenue: w.revenue, orders: w.orders })) || []
        : analytics?.monthlySeries?.map((m) => ({ label: m.month, revenue: m.revenue, orders: m.orders })) || [];

  const kpis = analytics?.kpis || {};

  const TABS = [
    { id: 'overview', label: 'Analytics', icon: LayoutDashboard },
    { id: 'orders', label: 'Orders', icon: ClipboardList },
    { id: 'menu', label: 'Menu Manager', icon: UtensilsCrossed },
    { id: 'tables', label: 'Tables & QR', icon: QrCode },
    { id: 'settings', label: 'UPI & Settings', icon: SettingsIcon },
  ];

  return (
    <div className="min-h-screen mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#b88a63] dark:text-[#d4a44d]">
            Welcome, {user?.name || 'Owner'} ({user?.role})
          </p>
          <h1 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-[#261710] dark:text-[#f8f1e6]">
            Dine-O-Hub Command Center
          </h1>
        </div>
        <button
          onClick={loadAll}
          className="inline-flex items-center gap-2 rounded-full border border-[#b88a63]/40 px-4 py-2 text-xs font-bold hover:border-[#d4a44d] cursor-pointer"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} /> Refresh Data
        </button>
      </div>

      {/* Tabs */}
      <div className="no-print flex gap-2 overflow-x-auto no-scrollbar pb-3 mb-6 border-b border-[#b88a63]/20">
        {TABS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            className={`shrink-0 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-bold transition cursor-pointer ${
              tab === id
                ? 'btn-gold shadow'
                : 'border border-[#b88a63]/25 text-[#5c3723] dark:text-[#e9dcc8]/80 hover:border-[#d4a44d]'
            }`}
          >
            <Icon className="h-4 w-4" /> {label}
          </button>
        ))}
      </div>

      {/* ==================== TAB 1: ANALYTICS ==================== */}
      {tab === 'overview' && analytics && (
        <div className="space-y-6 animate-fade-in-up">
          {/* KPI Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: 'Total Revenue', val: formatINR(kpis.total_revenue), sub: `Collected: ${formatINR(kpis.collected_revenue)}`, icon: DollarSign },
              { label: 'Total Orders', val: kpis.total_orders, sub: `Avg bill: ${formatINR(kpis.avg_order_value)}`, icon: ShoppingBag },
              { label: 'Pending Orders', val: kpis.pending_orders, sub: 'In live kitchen queue', icon: Clock },
              { label: 'Completed Orders', val: kpis.completed_orders, sub: `${kpis.available_menu_items}/${kpis.total_menu_items} items live`, icon: CheckCircle2 },
            ].map(({ label, val, sub, icon: Icon }) => (
              <div key={label} className="glass-card rounded-3xl p-5 shadow-md">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-[#7c4d32] dark:text-[#e9dcc8]/70">{label}</span>
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#d4a44d]/15 text-[#d4a44d]">
                    <Icon className="h-4 w-4" />
                  </div>
                </div>
                <p className="font-display text-2xl sm:text-3xl font-bold text-[#261710] dark:text-[#f8f1e6]">{val}</p>
                <p className="mt-1 text-[11px] text-[#b88a63] dark:text-[#d4a44d]">{sub}</p>
              </div>
            ))}
          </div>

          {/* Daily / Weekly / Monthly Sales Report Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { label: 'Today’s Sales Report', rev: kpis.today_revenue, ord: kpis.today_orders },
              { label: 'Weekly Sales Report (7d)', rev: kpis.week_revenue, ord: kpis.week_orders },
              { label: 'Monthly Sales Report', rev: kpis.month_revenue, ord: kpis.month_orders },
            ].map((rep) => (
              <div key={rep.label} className="rounded-3xl border border-[#d4a44d]/30 bg-gradient-to-br from-[#261710] to-[#3b2316] p-5 text-[#f8f1e6]">
                <p className="text-xs font-semibold text-[#d4a44d]">{rep.label}</p>
                <div className="mt-2 flex items-baseline justify-between">
                  <span className="font-display text-2xl font-bold">{formatINR(rep.rev)}</span>
                  <span className="text-xs text-[#e9dcc8]/75">{rep.ord} orders</span>
                </div>
              </div>
            ))}
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Revenue Trend */}
            <div className="lg:col-span-8 glass-card rounded-3xl p-6 shadow-md">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-[#d4a44d]" />
                  <h2 className="font-display text-xl font-bold">Revenue Trend</h2>
                </div>
                <div className="flex rounded-full border border-[#b88a63]/30 p-0.5 text-xs">
                  {['daily', 'weekly', 'monthly'].map((r) => (
                    <button
                      key={r}
                      onClick={() => setRange(r)}
                      className={`rounded-full px-3 py-1 font-bold capitalize transition cursor-pointer ${
                        range === r ? 'bg-[#d4a44d] text-[#1a100b]' : 'opacity-70 hover:opacity-100'
                      }`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>

              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient id="goldFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#d4a44d" stopOpacity={0.65} />
                        <stop offset="95%" stopColor="#d4a44d" stopOpacity={0.02} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(184,138,99,0.2)" />
                    <XAxis dataKey="label" stroke="#b88a63" fontSize={11} />
                    <YAxis stroke="#b88a63" fontSize={11} />
                    <Tooltip
                      contentStyle={{ background: '#261710', border: '1px solid #d4a44d', borderRadius: 12, color: '#f8f1e6' }}
                      formatter={(val) => [formatINR(val), 'Revenue']}
                    />
                    <Area type="monotone" dataKey="revenue" stroke="#d4a44d" strokeWidth={2.5} fill="url(#goldFill)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Payment Split Pie */}
            <div className="lg:col-span-4 glass-card rounded-3xl p-6 shadow-md">
              <h2 className="font-display text-xl font-bold mb-4">Payment Modes</h2>
              <div className="h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={analytics.paymentSplit}
                      dataKey="amount"
                      nameKey="method"
                      cx="50%"
                      cy="50%"
                      innerRadius={52}
                      outerRadius={82}
                      paddingAngle={4}
                    >
                      {analytics.paymentSplit.map((_, idx) => (
                        <Cell key={idx} fill={CHART_COLORS[idx % CHART_COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{ background: '#261710', border: '1px solid #d4a44d', borderRadius: 12, color: '#f8f1e6' }}
                      formatter={(v) => formatINR(v)}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-1.5 mt-2">
                {analytics.paymentSplit.map((p, idx) => (
                  <div key={p.method} className="flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full" style={{ background: CHART_COLORS[idx % CHART_COLORS.length] }} />
                      {p.method} ({p.count})
                    </span>
                    <span className="font-bold">{formatINR(p.amount)}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Best Sellers */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="glass-card rounded-3xl p-6 shadow-md">
              <h2 className="font-display text-xl font-bold mb-4">Best-Selling Food Items</h2>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={analytics.bestSellers} layout="vertical" margin={{ left: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(184,138,99,0.15)" />
                    <XAxis type="number" stroke="#b88a63" fontSize={11} />
                    <YAxis dataKey="name" type="category" width={120} stroke="#b88a63" fontSize={11} />
                    <Tooltip
                      contentStyle={{ background: '#261710', border: '1px solid #d4a44d', borderRadius: 12, color: '#f8f1e6' }}
                    />
                    <Bar dataKey="total_qty" fill="#d4a44d" radius={[0, 8, 8, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="glass-card rounded-3xl p-6 shadow-md">
              <h2 className="font-display text-xl font-bold mb-4">Top Category Revenue</h2>
              <ul className="space-y-3">
                {analytics.categorySales.map((cs, i) => {
                  const maxRev = analytics.categorySales[0]?.revenue || 1;
                  return (
                    <li key={cs.category}>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="font-bold">{i + 1}. {cs.category}</span>
                        <span className="text-[#d4a44d] font-bold">{formatINR(cs.revenue)} ({cs.qty} sold)</span>
                      </div>
                      <div className="h-2 rounded-full bg-[#b88a63]/20 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#b88a63] to-[#d4a44d]"
                          style={{ width: `${Math.max(6, (cs.revenue / maxRev) * 100)}%` }}
                        />
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* ==================== TAB 2: ORDERS ==================== */}
      {tab === 'orders' && (
        <div className="space-y-4 animate-fade-in-up">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-2xl font-bold">Order History ({orders.length})</h2>
            {user?.role === 'owner' && orders.length > 0 && (
              <button
                type="button"
                onClick={handleClearAllOrders}
                className="inline-flex items-center gap-2 rounded-full border border-red-500/40 bg-red-500/10 px-4 py-2 text-xs font-bold text-red-500 hover:bg-red-500/20 transition cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" /> Clear All Orders
              </button>
            )}
          </div>

          <div className="glass-card rounded-3xl overflow-hidden shadow-md">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-[#f1e6d6] dark:bg-[#261710] text-[11px] uppercase tracking-wider text-[#7c4d32] dark:text-[#d4a44d]">
                  <tr>
                    <th className="px-4 py-3.5">Order #</th>
                    <th className="px-4 py-3.5">Guest / Table</th>
                    <th className="px-4 py-3.5">Items</th>
                    <th className="px-4 py-3.5">Total</th>
                    <th className="px-4 py-3.5">Payment</th>
                    <th className="px-4 py-3.5">Status</th>
                    <th className="px-4 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#b88a63]/15">
                  {orders.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="px-4 py-14 text-center text-sm opacity-65">
                        No orders yet. New customer orders will appear here automatically.
                      </td>
                    </tr>
                  ) : orders.map((o) => (
                  <tr key={o.id} className="hover:bg-[#d4a44d]/5">
                    <td className="px-4 py-3 font-bold whitespace-nowrap">
                      {o.order_number}
                      <div className="text-[10px] font-normal opacity-65">{formatDateTime(o.created_at)}</div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="font-semibold">{o.customer_name}</span>
                      <div className="text-[11px] text-[#d4a44d]">
                        {o.order_type === 'dine_in' && o.table_number ? `Table ${o.table_number}` : o.order_type.toUpperCase()}
                      </div>
                    </td>
                    <td className="px-4 py-3 max-w-xs truncate">
                      {o.items.map((i) => `${i.quantity}x ${i.name}`).join(', ')}
                    </td>
                    <td className="px-4 py-3 font-extrabold text-[#5c3723] dark:text-[#ecc97b]">
                      {formatINR(o.grand_total)}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                          o.payment_status === 'paid' ? 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-300' : 'bg-amber-500/20 text-amber-600 dark:text-amber-300'
                        }`}>
                          {o.payment_method} · {o.payment_status}
                        </span>
                        {o.payment_screenshot && (
                          <button
                            type="button"
                            onClick={() => setProofOrder(o)}
                            className="inline-flex items-center gap-1 rounded-full bg-sky-500/20 px-2 py-0.5 text-[10px] font-bold text-sky-600 dark:text-sky-300 hover:bg-sky-500/30 cursor-pointer"
                            title="View uploaded payment screenshot"
                          >
                            <ImageIcon className="h-3 w-3" /> Proof
                          </button>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <select
                        value={o.status}
                        onChange={(e) => updateOrderStatus(o.id, e.target.value)}
                        className="rounded-lg border border-[#b88a63]/35 bg-[#fffaf2] dark:bg-[#1a100b] px-2 py-1 text-xs font-bold capitalize outline-none focus:border-[#d4a44d]"
                      >
                        {['new', 'preparing', 'ready', 'served', 'cancelled'].map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        onClick={() => openBill(o.id)}
                        className="rounded-full border border-[#d4a44d]/50 px-3 py-1 text-[11px] font-bold text-[#7c4d32] dark:text-[#ecc97b] hover:bg-[#d4a44d]/15 cursor-pointer"
                      >
                        Bill / QR
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        </div>
      )}

      {/* ==================== TAB 3: MENU MANAGER ==================== */}
      {tab === 'menu' && (
        <div className="space-y-5 animate-fade-in-up">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-2xl font-bold">Manage Menu Items ({menuItems.length})</h2>
            <button onClick={openCreateItem} className="inline-flex items-center gap-2 rounded-full btn-gold px-5 py-2.5 text-xs sm:text-sm cursor-pointer">
              <Plus className="h-4 w-4" /> Add Menu Item
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {menuItems.map((it) => (
              <div key={it.id} className="glass-card rounded-2xl p-4 flex gap-3 items-start">
                <img src={it.image_url} alt={it.name} className="h-16 w-16 rounded-xl object-cover shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-bold text-sm truncate">{it.name}</h3>
                    <span className="font-extrabold text-xs text-[#d4a44d] shrink-0">{formatINR(it.price)}</span>
                  </div>
                  <p className="text-[11px] opacity-70 capitalize">{it.category_slug} {it.subcategory ? `· ${it.subcategory}` : ''}</p>
                  <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                    <button
                      onClick={() => toggleAvailability(it)}
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold cursor-pointer ${
                        it.is_available ? 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-300' : 'bg-red-500/20 text-red-500'
                      }`}
                    >
                      {it.is_available ? 'Available' : 'Sold Out'}
                    </button>
                    <button onClick={() => openEditItem(it)} className="rounded-full border border-[#b88a63]/30 p-1 hover:border-[#d4a44d] cursor-pointer" title="Edit">
                      <Pencil className="h-3 w-3" />
                    </button>
                    {user?.role === 'owner' && (
                      <button onClick={() => deleteMenuItem(it)} className="rounded-full border border-red-500/30 p-1 text-red-400 hover:bg-red-500/10 cursor-pointer" title="Delete">
                        <Trash2 className="h-3 w-3" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ==================== TAB 4: TABLES & UNIQUE QR CODES ==================== */}
      {tab === 'tables' && (
        <div className="space-y-6 animate-fade-in-up">
          {/* Add Table */}
          <form onSubmit={handleAddTable} className="no-print glass-card rounded-3xl p-5 flex flex-wrap items-end gap-3">
            <div>
              <label className="block text-[11px] font-bold mb-1">Table #</label>
              <input
                type="number"
                required
                min={1}
                value={newTable.table_number}
                onChange={(e) => setNewTable((v) => ({ ...v, table_number: e.target.value }))}
                placeholder="13"
                className="w-24 rounded-xl border border-[#b88a63]/35 bg-[#fffaf2] dark:bg-[#1a100b] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold mb-1">Label</label>
              <input
                type="text"
                value={newTable.label}
                onChange={(e) => setNewTable((v) => ({ ...v, label: e.target.value }))}
                placeholder="Table 13"
                className="w-36 rounded-xl border border-[#b88a63]/35 bg-[#fffaf2] dark:bg-[#1a100b] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold mb-1">Seats</label>
              <input
                type="number"
                min={1}
                max={20}
                value={newTable.capacity}
                onChange={(e) => setNewTable((v) => ({ ...v, capacity: e.target.value }))}
                className="w-20 rounded-xl border border-[#b88a63]/35 bg-[#fffaf2] dark:bg-[#1a100b] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold mb-1">Zone</label>
              <select
                value={newTable.zone}
                onChange={(e) => setNewTable((v) => ({ ...v, zone: e.target.value }))}
                className="rounded-xl border border-[#b88a63]/35 bg-[#fffaf2] dark:bg-[#1a100b] px-3 py-2 text-sm"
              >
                {['Indoor', 'Window', 'Outdoor', 'Lounge'].map((z) => <option key={z}>{z}</option>)}
              </select>
            </div>
            <button type="submit" className="rounded-full btn-gold px-5 py-2.5 text-xs sm:text-sm cursor-pointer">
              + Add Table &amp; QR
            </button>
            <button type="button" onClick={() => window.print()} className="ml-auto inline-flex items-center gap-1.5 rounded-full border border-[#d4a44d]/50 px-4 py-2 text-xs font-bold cursor-pointer">
              <Printer className="h-4 w-4" /> Print All QR Cards
            </button>
          </form>

          {/* QR Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {tables.map((t) => (
              <div key={t.id} className="glass-card rounded-3xl p-5 text-center flex flex-col items-center">
                <div className="w-full flex items-center justify-between mb-2">
                  <span className="font-display text-lg font-bold">{t.label}</span>
                  <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                    t.status === 'available'
                      ? 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-300'
                      : t.status === 'occupied'
                        ? 'bg-amber-500/20 text-amber-500'
                        : 'bg-sky-500/20 text-sky-400'
                  }`}>
                    {t.status}
                  </span>
                </div>
                <p className="text-[11px] opacity-70 mb-3">{t.zone} · {t.capacity} seats</p>
                {t.qr_data_url && (
                  <img src={t.qr_data_url} alt={`${t.label} QR`} className="h-40 w-40 rounded-2xl bg-white p-2 border border-[#d4a44d]/40 shadow" />
                )}
                <p className="mt-2 text-[10px] opacity-65 truncate max-w-full">Scan to open /menu?table={t.table_number}</p>

                <div className="no-print mt-3 flex flex-wrap justify-center gap-1.5 w-full">
                  <select
                    value={t.status}
                    onChange={(e) => updateTableStatus(t.id, e.target.value)}
                    className="rounded-full border border-[#b88a63]/35 bg-[#fffaf2] dark:bg-[#1a100b] px-2.5 py-1 text-[10px] font-bold"
                  >
                    <option value="available">Available</option>
                    <option value="occupied">Occupied</option>
                    <option value="reserved">Reserved</option>
                  </select>
                  <button onClick={() => downloadQr(t)} className="inline-flex items-center gap-1 rounded-full btn-gold px-3 py-1 text-[10px] cursor-pointer">
                    <Download className="h-3 w-3" /> QR
                  </button>
                  {user?.role === 'owner' && (
                    <button onClick={() => deleteTable(t)} className="rounded-full border border-red-500/30 p-1 text-red-400 cursor-pointer">
                      <Trash2 className="h-3 w-3" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ==================== TAB 5: SETTINGS & TEAM ==================== */}
      {tab === 'settings' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-fade-in-up">
          <form onSubmit={handleSaveSettings} className="lg:col-span-7 glass-card rounded-3xl p-6 space-y-4">
            <h2 className="font-display text-2xl font-bold mb-2">Café, Billing &amp; UPI Settings</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { key: 'cafe_name', label: 'Café Name' },
                { key: 'tagline', label: 'Tagline' },
                { key: 'upi_id', label: 'Owner UPI ID (for Payment QR)' },
                { key: 'upi_name', label: 'UPI Payee Name' },
                { key: 'tax_rate', label: 'GST / Tax Rate (%)', type: 'number' },
                { key: 'default_discount_pct', label: 'Default Discount (%)', type: 'number' },
                { key: 'phone_primary', label: 'Primary Phone' },
                { key: 'phone_secondary', label: 'Secondary Phone' },
                { key: 'instagram', label: 'Instagram Handle' },
                { key: 'timings', label: 'Opening Hours' },
              ].map(({ key, label, type = 'text' }) => (
                <div key={key}>
                  <label className="block text-[11px] font-bold mb-1 text-[#b88a63] dark:text-[#d4a44d]">{label}</label>
                  <input
                    type={type}
                    step="0.5"
                    value={settings[key] || ''}
                    onChange={(e) => setSettings((s) => ({ ...s, [key]: e.target.value }))}
                    className="w-full rounded-xl border border-[#b88a63]/35 bg-[#fffaf2] dark:bg-[#1a100b] px-3 py-2 text-sm outline-none focus:border-[#d4a44d]"
                  />
                </div>
              ))}
            </div>
            <div>
              <label className="block text-[11px] font-bold mb-1 text-[#b88a63] dark:text-[#d4a44d]">Address</label>
              <input
                type="text"
                value={settings.address || ''}
                onChange={(e) => setSettings((s) => ({ ...s, address: e.target.value }))}
                className="w-full rounded-xl border border-[#b88a63]/35 bg-[#fffaf2] dark:bg-[#1a100b] px-3 py-2 text-sm outline-none focus:border-[#d4a44d]"
              />
            </div>
            {user?.role === 'owner' ? (
              <button type="submit" className="inline-flex items-center gap-2 rounded-full btn-gold px-6 py-2.5 text-sm cursor-pointer">
                <Save className="h-4 w-4" /> Save Configuration
              </button>
            ) : (
              <p className="text-xs text-amber-400">Only the Café Owner can update billing &amp; UPI settings.</p>
            )}
          </form>

          {/* Staff Management */}
          <div className="lg:col-span-5 glass-card rounded-3xl p-6 space-y-5">
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-[#d4a44d]" />
              <h2 className="font-display text-2xl font-bold">Staff &amp; Kitchen Accounts</h2>
            </div>

            <ul className="space-y-2.5">
              {staff.map((st) => (
                <li key={st.id} className="flex items-center justify-between rounded-2xl border border-[#b88a63]/20 bg-[#f8f1e6] dark:bg-[#1a100b] px-4 py-2.5 text-xs">
                  <div>
                    <p className="font-bold">{st.name}</p>
                    <p className="opacity-70">{st.email}</p>
                  </div>
                  <span className="rounded-full bg-[#d4a44d]/20 px-2.5 py-0.5 text-[10px] font-bold uppercase text-[#d4a44d]">
                    {st.role}
                  </span>
                </li>
              ))}
            </ul>

            {user?.role === 'owner' && (
              <form onSubmit={handleAddStaff} className="space-y-3 border-t border-[#b88a63]/20 pt-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#d4a44d]">Add Team Member</h3>
                <input
                  type="text"
                  required
                  placeholder="Full Name"
                  value={newStaff.name}
                  onChange={(e) => setNewStaff((s) => ({ ...s, name: e.target.value }))}
                  className="w-full rounded-xl border border-[#b88a63]/35 bg-[#fffaf2] dark:bg-[#1a100b] px-3 py-2 text-sm"
                />
                <input
                  type="email"
                  required
                  placeholder="Email"
                  value={newStaff.email}
                  onChange={(e) => setNewStaff((s) => ({ ...s, email: e.target.value }))}
                  className="w-full rounded-xl border border-[#b88a63]/35 bg-[#fffaf2] dark:bg-[#1a100b] px-3 py-2 text-sm"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="password"
                    required
                    placeholder="Password"
                    value={newStaff.password}
                    onChange={(e) => setNewStaff((s) => ({ ...s, password: e.target.value }))}
                    className="rounded-xl border border-[#b88a63]/35 bg-[#fffaf2] dark:bg-[#1a100b] px-3 py-2 text-sm"
                  />
                  <select
                    value={newStaff.role}
                    onChange={(e) => setNewStaff((s) => ({ ...s, role: e.target.value }))}
                    className="rounded-xl border border-[#b88a63]/35 bg-[#fffaf2] dark:bg-[#1a100b] px-3 py-2 text-sm"
                  >
                    <option value="kitchen">Kitchen</option>
                    <option value="staff">Staff</option>
                    <option value="owner">Owner</option>
                  </select>
                </div>
                <button type="submit" className="w-full rounded-full btn-gold py-2.5 text-xs cursor-pointer">
                  Create Account
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* ==================== ADD / EDIT MENU ITEM MODAL ==================== */}
      {itemModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#140c08]/80 backdrop-blur-sm">
          <form
            onSubmit={saveMenuItem}
            className="relative w-full max-w-lg rounded-3xl border border-[#d4a44d]/35 bg-[#fffaf2] dark:bg-[#1f120c] p-6 shadow-2xl space-y-4"
          >
            <button type="button" onClick={() => setItemModalOpen(false)} className="absolute top-4 right-4 p-1 opacity-70 hover:opacity-100 cursor-pointer">
              <X className="h-5 w-5" />
            </button>
            <h2 className="font-display text-2xl font-bold">{editingItem ? 'Edit Menu Item' : 'Add New Menu Item'}</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                required
                placeholder="Item Name"
                value={itemForm.name}
                onChange={(e) => setItemForm((f) => ({ ...f, name: e.target.value }))}
                className="rounded-xl border border-[#b88a63]/35 bg-[#f8f1e6] dark:bg-[#140c08] px-3 py-2 text-sm"
              />
              <input
                required
                type="number"
                min={1}
                placeholder="Price (₹)"
                value={itemForm.price}
                onChange={(e) => setItemForm((f) => ({ ...f, price: e.target.value }))}
                className="rounded-xl border border-[#b88a63]/35 bg-[#f8f1e6] dark:bg-[#140c08] px-3 py-2 text-sm"
              />
              <select
                value={itemForm.category_slug}
                onChange={(e) => setItemForm((f) => ({ ...f, category_slug: e.target.value }))}
                className="rounded-xl border border-[#b88a63]/35 bg-[#f8f1e6] dark:bg-[#140c08] px-3 py-2 text-sm"
              >
                {categories.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
              </select>
              <input
                placeholder="Subcategory (optional)"
                value={itemForm.subcategory}
                onChange={(e) => setItemForm((f) => ({ ...f, subcategory: e.target.value }))}
                className="rounded-xl border border-[#b88a63]/35 bg-[#f8f1e6] dark:bg-[#140c08] px-3 py-2 text-sm"
              />
            </div>

            <textarea
              rows={2}
              placeholder="Description"
              value={itemForm.description}
              onChange={(e) => setItemForm((f) => ({ ...f, description: e.target.value }))}
              className="w-full rounded-xl border border-[#b88a63]/35 bg-[#f8f1e6] dark:bg-[#140c08] px-3 py-2 text-sm"
            />
            <input
              placeholder="Image URL (e.g. /images/cat-pizza.jpg)"
              value={itemForm.image_url}
              onChange={(e) => setItemForm((f) => ({ ...f, image_url: e.target.value }))}
              className="w-full rounded-xl border border-[#b88a63]/35 bg-[#f8f1e6] dark:bg-[#140c08] px-3 py-2 text-sm"
            />

            <div className="flex flex-wrap gap-4 text-xs font-semibold">
              <label className="inline-flex items-center gap-1.5 cursor-pointer">
                <input type="checkbox" checked={itemForm.is_bestseller} onChange={(e) => setItemForm((f) => ({ ...f, is_bestseller: e.target.checked }))} />
                Bestseller
              </label>
              <label className="inline-flex items-center gap-1.5 cursor-pointer">
                <input type="checkbox" checked={itemForm.is_available} onChange={(e) => setItemForm((f) => ({ ...f, is_available: e.target.checked }))} />
                Available
              </label>
              <label className="inline-flex items-center gap-1.5 cursor-pointer">
                <input type="checkbox" checked={itemForm.is_veg} onChange={(e) => setItemForm((f) => ({ ...f, is_veg: e.target.checked }))} />
                Pure Veg
              </label>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setItemModalOpen(false)} className="rounded-full border border-[#b88a63]/40 px-4 py-2 text-xs font-bold cursor-pointer">Cancel</button>
              <button type="submit" className="rounded-full btn-gold px-6 py-2 text-xs sm:text-sm cursor-pointer">
                {editingItem ? 'Update Item' : 'Create Item'}
              </button>
            </div>
          </form>
        </div>
      )}

      {billModalData && (
        <BillModal
          order={billModalData.order}
          upi={billModalData.upi}
          cafe={billModalData.cafe}
          onClose={() => setBillModalData(null)}
          onOrderUpdated={(updated) => {
            setBillModalData((prev) => (prev ? { ...prev, order: updated } : null));
            loadAll();
          }}
        />
      )}

      {proofOrder?.payment_screenshot && (
        <ScreenshotLightbox
          src={proofOrder.payment_screenshot}
          order={proofOrder}
          onClose={() => setProofOrder(null)}
          onMarkPaid={() => handleVerifyPaid(proofOrder)}
          markingPaid={markingPaid}
        />
      )}
    </div>
  );
}
