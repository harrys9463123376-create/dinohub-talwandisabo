import React, { useEffect, useState } from 'react';
import {
  ChefHat, Volume2, VolumeX, BellRing, Flame, CheckCircle2,
  UtensilsCrossed, Clock, RefreshCw, Wifi, WifiOff, Image as ImageIcon
} from 'lucide-react';
import { api, formatTimeAgo, formatINR } from '../lib/api';
import { useSocket } from '../context/SocketContext';
import { playOrderChime } from '../lib/sound';
import { useToast } from '../components/Toast';
import { ScreenshotLightbox } from '../components/PaymentScreenshotUploader';

const COLUMNS = [
  { id: 'new', title: 'New Order', color: 'border-amber-500/60', badge: 'bg-amber-500 text-[#1a100b]', icon: BellRing, next: 'preparing', nextLabel: 'Start Preparing' },
  { id: 'preparing', title: 'Preparing', color: 'border-orange-500/60', badge: 'bg-orange-500 text-white', icon: Flame, next: 'ready', nextLabel: 'Mark Ready' },
  { id: 'ready', title: 'Ready', color: 'border-emerald-500/60', badge: 'bg-emerald-500 text-white', icon: CheckCircle2, next: 'served', nextLabel: 'Mark Served' },
  { id: 'served', title: 'Served', color: 'border-[#b88a63]/40', badge: 'bg-[#5c3723] text-[#f8f1e6]', icon: UtensilsCrossed, next: null, nextLabel: '' },
];

export default function KitchenPage() {
  const { socket, connected } = useSocket();
  const { addToast } = useToast();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [tick, setTick] = useState(0);
  const [proofOrder, setProofOrder] = useState(null);

  const loadOrders = () => {
    api('/orders?limit=80')
      .then((res) => setOrders(res.orders || []))
      .catch((err) => addToast(err.message, 'error'))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadOrders();
    const timer = setInterval(() => setTick((t) => t + 1), 30000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!socket) return;
    socket.emit('kitchen:join');

    const onNewOrder = (order) => {
      setOrders((prev) => {
        if (prev.some((o) => o.id === order.id)) return prev;
        return [order, ...prev];
      });
      if (soundEnabled) playOrderChime();
      addToast(`🔔 New Order ${order.order_number}${order.table_number ? ` (Table ${order.table_number})` : ''}!`, 'info');
    };

    const onUpdated = (order) => {
      if (order?.cleared) {
        setOrders([]);
        addToast('Order queue cleared.', 'info');
        return;
      }
      setOrders((prev) => prev.map((o) => (o.id === order.id ? order : o)));
    };

    socket.on('order:new', onNewOrder);
    socket.on('order:updated', onUpdated);
    return () => {
      socket.off('order:new', onNewOrder);
      socket.off('order:updated', onUpdated);
    };
  }, [socket, soundEnabled]);

  const updateStatus = async (orderId, nextStatus) => {
    try {
      const res = await api(`/orders/${orderId}/status`, {
        method: 'PATCH',
        body: { status: nextStatus },
      });
      setOrders((prev) => prev.map((o) => (o.id === orderId ? res.order : o)));
      addToast(`Order moved to ${nextStatus.toUpperCase()}`);
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  return (
    <div className="min-h-screen px-4 py-6 sm:px-6 lg:px-8 max-w-[1600px] mx-auto">
      {/* KDS Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6 rounded-3xl border border-[#d4a44d]/30 bg-[#261710] px-6 py-4 text-[#f8f1e6] shadow-xl">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#d4a44d] text-[#1a100b]">
            <ChefHat className="h-6 w-6" />
          </div>
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold leading-tight">
              Kitchen Display System
            </h1>
            <p className="flex items-center gap-2 text-xs text-[#e9dcc8]/75">
              {connected ? (
                <span className="inline-flex items-center gap-1 text-emerald-400 font-semibold">
                  <Wifi className="h-3.5 w-3.5" /> Live Sync Active
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 text-amber-400 font-semibold">
                  <WifiOff className="h-3.5 w-3.5" /> Reconnecting...
                </span>
              )}
              · Active Queue: <strong className="text-[#ecc97b]">{orders.filter((o) => ['new', 'preparing', 'ready'].includes(o.status)).length}</strong>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => {
              setSoundEnabled((s) => !s);
              if (!soundEnabled) playOrderChime();
            }}
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold transition cursor-pointer ${
              soundEnabled
                ? 'border-[#d4a44d] bg-[#d4a44d]/20 text-[#ecc97b]'
                : 'border-[#b88a63]/40 text-[#e9dcc8]/60'
            }`}
          >
            {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
            {soundEnabled ? 'Sound On' : 'Muted'}
          </button>
          <button
            onClick={playOrderChime}
            className="rounded-full border border-[#b88a63]/40 px-3.5 py-2 text-xs font-semibold hover:border-[#d4a44d] cursor-pointer"
          >
            Test Bell
          </button>
          <button
            onClick={loadOrders}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#b88a63]/40 hover:border-[#d4a44d] cursor-pointer"
            title="Refresh orders"
          >
            <RefreshCw className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Kanban Board */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
          {COLUMNS.map((c) => (
            <div key={c.id} className="h-96 rounded-3xl bg-[#261710]/30 animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 items-start">
          {COLUMNS.map((col) => {
            const colOrders = orders
              .filter((o) => o.status === col.id)
              .slice(0, col.id === 'served' ? 8 : 50);
            const Icon = col.icon;
            return (
              <section
                key={col.id}
                className={`rounded-3xl border-t-4 ${col.color} bg-[#f1e6d6]/70 dark:bg-[#1e120c] p-4 border border-[#b88a63]/20 shadow-lg min-h-[65vh]`}
              >
                <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#b88a63]/20">
                  <div className="flex items-center gap-2">
                    <Icon className="h-4 w-4 text-[#d4a44d]" />
                    <h2 className="font-display text-lg font-bold text-[#261710] dark:text-[#f8f1e6]">
                      {col.title}
                    </h2>
                  </div>
                  <span className={`rounded-full px-2.5 py-0.5 text-xs font-extrabold ${col.badge}`}>
                    {colOrders.length}
                  </span>
                </div>

                <div className="space-y-3.5" data-tick={tick}>
                  {colOrders.length === 0 ? (
                    <p className="py-12 text-center text-xs text-[#7c4d32] dark:text-[#e9dcc8]/45">
                      No orders in {col.title}
                    </p>
                  ) : (
                    colOrders.map((order) => (
                      <article
                        key={order.id}
                        className={`rounded-2xl border p-4 shadow-md transition-all animate-fade-in-up ${
                          col.id === 'new'
                            ? 'border-amber-500/60 bg-[#fffaf2] dark:bg-[#2c1b12]'
                            : 'border-[#b88a63]/25 bg-[#fffaf2] dark:bg-[#261710]'
                        }`}
                      >
                        {/* Header */}
                        <div className="flex items-start justify-between gap-2 pb-2.5 border-b border-[#b88a63]/20">
                          <div>
                            <p className="font-extrabold text-sm text-[#261710] dark:text-[#f8f1e6]">
                              {order.order_number}
                            </p>
                            <p className="text-xs font-bold text-[#d4a44d]">
                              {order.order_type === 'dine_in'
                                ? order.table_number
                                  ? `TABLE ${String(order.table_number).padStart(2, '0')}`
                                  : 'DINE-IN'
                                : order.order_type.toUpperCase()}
                              <span className="ml-1.5 font-normal text-[#7c4d32] dark:text-[#e9dcc8]/70">
                                · {order.customer_name}
                              </span>
                            </p>
                          </div>
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#7c4d32] dark:text-[#e9dcc8]/70 shrink-0">
                            <Clock className="h-3 w-3" /> {formatTimeAgo(order.created_at)}
                          </span>
                        </div>

                        {/* Items */}
                        <ul className="my-3 space-y-1.5 text-xs">
                          {order.items.map((it) => (
                            <li key={it.id} className="flex items-start gap-2">
                              <span className="shrink-0 rounded-md bg-[#d4a44d]/20 px-1.5 py-0.5 font-extrabold text-[#5c3723] dark:text-[#ecc97b]">
                                {it.quantity}×
                              </span>
                              <div className="flex-1">
                                <span className="font-bold text-[#261710] dark:text-[#f8f1e6]">
                                  {it.name}
                                </span>
                                {it.variant_label && (
                                  <span className="ml-1 text-[10px] text-[#7c4d32] dark:text-[#d4a44d]">
                                    ({it.variant_label})
                                  </span>
                                )}
                                {it.addons?.length > 0 && (
                                  <div className="text-[10px] text-[#7c4d32] dark:text-[#e9dcc8]/70">
                                    + {it.addons.map((a) => a.label).join(', ')}
                                  </div>
                                )}
                              </div>
                            </li>
                          ))}
                        </ul>

                        {/* Special Cooking Instructions */}
                        {order.special_instructions && (
                          <div className="mb-3 rounded-xl border border-amber-500/40 bg-amber-500/15 px-3 py-2 text-[11px] font-semibold text-amber-900 dark:text-amber-200">
                            Note: {order.special_instructions}
                          </div>
                        )}

                        {/* Footer */}
                        <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#b88a63]/15">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="text-xs font-extrabold text-[#5c3723] dark:text-[#ecc97b]">
                              {formatINR(order.grand_total)} · {order.payment_status.toUpperCase()}
                            </span>
                            {order.payment_screenshot && (
                              <button
                                type="button"
                                onClick={() => setProofOrder(order)}
                                className="inline-flex items-center gap-1 rounded-full bg-sky-500/20 px-2 py-0.5 text-[10px] font-bold text-sky-600 dark:text-sky-300 hover:bg-sky-500/30 cursor-pointer"
                                title="View payment screenshot"
                              >
                                <ImageIcon className="h-3 w-3" /> Proof
                              </button>
                            )}
                          </div>
                          {col.next && (
                            <button
                              onClick={() => updateStatus(order.id, col.next)}
                              className="rounded-full btn-gold px-3.5 py-1.5 text-[11px] cursor-pointer"
                            >
                              {col.nextLabel}
                            </button>
                          )}
                        </div>
                      </article>
                    ))
                  )}
                </div>
              </section>
            );
          })}
        </div>
      )}

      {proofOrder?.payment_screenshot && (
        <ScreenshotLightbox
          src={proofOrder.payment_screenshot}
          order={proofOrder}
          onClose={() => setProofOrder(null)}
        />
      )}
    </div>
  );
}
