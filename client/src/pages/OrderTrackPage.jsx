import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, useLocation, Link } from 'react-router-dom';
import {
  Search, CheckCircle2, Clock, ChefHat, BellRing, UtensilsCrossed,
  Receipt, QrCode, ArrowLeft, RefreshCw
} from 'lucide-react';
import { api, formatDateTime, formatINR } from '../lib/api';
import { useSocket } from '../context/SocketContext';
import { playStatusPing } from '../lib/sound';
import { useToast } from '../components/Toast';
import BillModal from '../components/BillModal';
import PaymentScreenshotUploader from '../components/PaymentScreenshotUploader';

const STEPS = [
  { id: 'new', label: 'New Order', desc: 'Received by café', icon: BellRing },
  { id: 'preparing', label: 'Preparing', desc: 'Chef is crafting it', icon: ChefHat },
  { id: 'ready', label: 'Ready', desc: 'Hot & ready to serve', icon: Clock },
  { id: 'served', label: 'Served', desc: 'Enjoy your meal!', icon: UtensilsCrossed },
];

export default function OrderTrackPage() {
  const { orderNumber } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { socket } = useSocket();
  const { addToast } = useToast();

  const [lookup, setLookup] = useState(orderNumber || '');
  const [data, setData] = useState(location.state?.freshOrder || null);
  const [loading, setLoading] = useState(Boolean(orderNumber && !location.state?.freshOrder));
  const [error, setError] = useState('');
  const [showBill, setShowBill] = useState(false);

  const fetchOrder = (num) => {
    if (!num) return;
    setLoading(true);
    setError('');
    api(`/orders/track/${encodeURIComponent(num)}`)
      .then((res) => setData(res))
      .catch((err) => {
        setError(err.message || 'Order not found.');
        setData(null);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    if (orderNumber) {
      setLookup(orderNumber);
      fetchOrder(orderNumber);
    }
  }, [orderNumber]);

  // Real-time status updates from Kitchen Display System
  useEffect(() => {
    if (!socket || !orderNumber) return;
    socket.emit('order:subscribe', orderNumber);

    const onStatus = (updatedOrder) => {
      if (updatedOrder.order_number === orderNumber) {
        setData((prev) => {
          const statusChanged = prev?.order && prev.order.status !== updatedOrder.status;
          if (statusChanged) {
            playStatusPing();
            addToast(`Order status updated: ${updatedOrder.status.toUpperCase()}`, 'info');
          }
          return prev ? { ...prev, order: updatedOrder } : prev;
        });
      }
    };
    const onGlobalUpdate = (updatedOrder) => {
      if (updatedOrder.order_number === orderNumber) {
        onStatus(updatedOrder);
      }
    };

    socket.on('order:status', onStatus);
    socket.on('order:updated', onGlobalUpdate);
    return () => {
      socket.off('order:status', onStatus);
      socket.off('order:updated', onGlobalUpdate);
    };
  }, [socket, orderNumber]);

  const handleLookup = (e) => {
    e.preventDefault();
    if (!lookup.trim()) return;
    navigate(`/track/${encodeURIComponent(lookup.trim())}`);
  };

  const order = data?.order;
  const activeStepIdx = order ? Math.max(0, STEPS.findIndex((s) => s.id === order.status)) : 0;

  return (
    <div className="min-h-screen mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <div className="text-center mb-8">
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#b88a63] dark:text-[#d4a44d]">
          Live Order Sync
        </p>
        <h1 className="mt-1 font-display text-3xl sm:text-5xl font-bold text-[#261710] dark:text-[#f8f1e6]">
          Track Your Order
        </h1>

        <form onSubmit={handleLookup} className="mt-6 mx-auto flex max-w-md gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#b88a63]" />
            <input
              type="text"
              placeholder="Order # (e.g. DOH-261226-1000)"
              value={lookup}
              onChange={(e) => setLookup(e.target.value)}
              className="w-full rounded-full border border-[#b88a63]/35 bg-[#fffaf2] dark:bg-[#22140d] pl-10 pr-4 py-2.5 text-sm outline-none focus:border-[#d4a44d]"
            />
          </div>
          <button type="submit" className="rounded-full btn-gold px-5 py-2.5 text-xs sm:text-sm cursor-pointer">
            Track
          </button>
        </form>
      </div>

      {loading && (
        <div className="glass-card rounded-3xl p-12 text-center animate-pulse">
          <RefreshCw className="mx-auto h-8 w-8 animate-spin text-[#d4a44d]" />
          <p className="mt-3 text-sm">Fetching live status from kitchen...</p>
        </div>
      )}

      {error && !loading && (
        <div className="glass-card rounded-3xl p-10 text-center">
          <p className="font-display text-2xl font-bold text-red-400">Order Not Found</p>
          <p className="mt-2 text-sm text-[#7c4d32] dark:text-[#e9dcc8]/75">{error}</p>
          <Link to="/menu" className="mt-5 inline-flex items-center gap-2 rounded-full btn-gold px-6 py-2.5 text-xs">
            <ArrowLeft className="h-4 w-4" /> Back to Menu
          </Link>
        </div>
      )}

      {!order && !loading && !error && (
        <div className="glass-card rounded-3xl p-12 text-center">
          <Clock className="mx-auto h-10 w-10 text-[#d4a44d] mb-3" />
          <h3 className="font-display text-2xl font-bold">Enter your Order Number above</h3>
          <p className="mt-2 text-sm text-[#7c4d32] dark:text-[#e9dcc8]/75">
            Once you place an order from our digital menu, it automatically tracks here in real time.
          </p>
          <Link to="/menu" className="mt-6 inline-flex rounded-full btn-gold px-6 py-2.5 text-sm">
            Explore Digital Menu
          </Link>
        </div>
      )}

      {order && !loading && (
        <div className="space-y-6 animate-fade-in-up">
          {/* Status Card */}
          <div className="glass-card rounded-3xl p-6 sm:p-8 shadow-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#b88a63]/20 pb-5">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/40 px-3 py-1 text-[11px] font-bold uppercase text-emerald-600 dark:text-emerald-300">
                  <CheckCircle2 className="h-3.5 w-3.5" /> Order Confirmed
                </span>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold">{order.order_number}</h2>
                <p className="text-xs text-[#7c4d32] dark:text-[#e9dcc8]/70 mt-0.5">
                  Placed {formatDateTime(order.created_at)} · {order.order_type.replace('_', ' ').toUpperCase()}
                  {order.table_number ? ` · Table ${String(order.table_number).padStart(2, '0')}` : ''}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setShowBill(true)}
                  className="inline-flex items-center gap-2 rounded-full btn-gold px-5 py-2.5 text-xs sm:text-sm cursor-pointer"
                >
                  <Receipt className="h-4 w-4" /> View Bill &amp; UPI QR
                </button>
              </div>
            </div>

            {/* Live Progress Bar */}
            <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
              {STEPS.map((step, idx) => {
                const done = idx <= activeStepIdx;
                const current = idx === activeStepIdx;
                const Icon = step.icon;
                return (
                  <div
                    key={step.id}
                    className={`relative rounded-2xl border p-4 text-center transition-all ${
                      current
                        ? 'border-[#d4a44d] bg-[#d4a44d]/15 shadow-lg shadow-[#d4a44d]/15'
                        : done
                          ? 'border-emerald-500/40 bg-emerald-500/10'
                          : 'border-[#b88a63]/20 opacity-50'
                    }`}
                  >
                    <div
                      className={`mx-auto mb-2 flex h-11 w-11 items-center justify-center rounded-full ${
                        current
                          ? 'bg-[#d4a44d] text-[#1a100b] animate-pulse'
                          : done
                            ? 'bg-emerald-600 text-white'
                            : 'bg-[#b88a63]/20 text-[#7c4d32] dark:text-[#e9dcc8]'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <p className="text-xs font-extrabold">{step.label}</p>
                    <p className="text-[10px] text-[#7c4d32] dark:text-[#e9dcc8]/70 mt-0.5">{step.desc}</p>
                  </div>
                );
              })}
            </div>

            {order.special_instructions && (
              <div className="mt-5 rounded-2xl bg-amber-500/10 border border-amber-500/30 px-4 py-3 text-xs">
                <strong className="text-[#d4a44d]">Special Note:</strong> {order.special_instructions}
              </div>
            )}
          </div>

          {/* Order Items & Quick UPI Pay */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <div className="md:col-span-7 glass-card rounded-3xl p-6">
              <h3 className="font-display text-xl font-bold mb-4">Order Summary</h3>
              <ul className="divide-y divide-[#b88a63]/20 text-sm">
                {order.items.map((it) => (
                  <li key={it.id} className="py-2.5 flex items-start justify-between gap-3">
                    <div>
                      <span className="font-bold text-[#d4a44d] mr-2">{it.quantity}×</span>
                      <span className="font-semibold">{it.name}</span>
                      {it.variant_label && <span className="ml-1 text-xs opacity-70">({it.variant_label})</span>}
                      {it.addons?.length > 0 && (
                        <p className="text-[11px] opacity-70 ml-6">+ {it.addons.map((a) => a.label).join(', ')}</p>
                      )}
                    </div>
                    <span className="font-bold shrink-0">{formatINR(it.line_total)}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 border-t border-[#b88a63]/25 pt-3 space-y-1 text-xs">
                <div className="flex justify-between"><span>Subtotal</span><span>{formatINR(order.subtotal)}</span></div>
                {order.discount_amount > 0 && (
                  <div className="flex justify-between text-emerald-500"><span>Discount</span><span>-{formatINR(order.discount_amount)}</span></div>
                )}
                <div className="flex justify-between"><span>GST ({order.tax_rate}%)</span><span>{formatINR(order.tax_amount)}</span></div>
                <div className="flex justify-between pt-2 text-base font-extrabold text-[#d4a44d]">
                  <span>Grand Total</span>
                  <span>{formatINR(order.grand_total)}</span>
                </div>
              </div>
            </div>

            <div className="md:col-span-5 glass-card rounded-3xl p-6 flex flex-col items-center text-center">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#d4a44d] mb-3">
                <QrCode className="h-4 w-4" /> UPI Payment QR
              </span>
              {data.upi?.qr_data_url && (
                <img
                  src={data.upi.qr_data_url}
                  alt="UPI QR"
                  className="h-44 w-44 rounded-2xl bg-white p-2 border border-[#d4a44d]/40 shadow"
                />
              )}
              <p className="mt-3 text-xs font-bold">{data.upi?.id}</p>
              <p className="text-[11px] opacity-70 mt-0.5">
                Status:{' '}
                <strong className={order.payment_status === 'paid' ? 'text-emerald-500' : 'text-amber-400'}>
                  {order.payment_status === 'paid'
                    ? 'PAID'
                    : order.payment_screenshot
                      ? 'SCREENSHOT UPLOADED'
                      : 'PENDING'}
                </strong>
              </p>

              <PaymentScreenshotUploader
                order={order}
                onOrderUpdated={(updated) => setData((prev) => (prev ? { ...prev, order: updated } : prev))}
                variant="card"
                showUtrInput={true}
              />

              <button
                onClick={() => setShowBill(true)}
                className="mt-4 w-full rounded-full border border-[#d4a44d]/50 py-2 text-xs font-bold hover:bg-[#d4a44d]/15 transition cursor-pointer"
              >
                Confirm Payment / Download Bill
              </button>
            </div>
          </div>
        </div>
      )}

      {showBill && order && (
        <BillModal
          order={order}
          upi={data?.upi}
          cafe={data?.cafe}
          onClose={() => setShowBill(false)}
          onOrderUpdated={(updated) => setData((prev) => ({ ...prev, order: updated }))}
        />
      )}
    </div>
  );
}
