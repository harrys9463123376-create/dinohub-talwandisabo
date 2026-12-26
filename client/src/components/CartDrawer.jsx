import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  X, Plus, Minus, Trash2, ShoppingBag, UtensilsCrossed,
  Truck, PackageCheck, QrCode, CreditCard, Banknote, ArrowRight
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useToast } from './Toast';
import { api, formatINR } from '../lib/api';

export default function CartDrawer({ settings }) {
  const {
    items,
    isOpen,
    setIsOpen,
    updateQty,
    removeItem,
    clearCart,
    tableNumber,
    setTableNumber,
    totals,
    setActiveOrderNumber,
  } = useCart();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const [tables, setTables] = useState([]);
  const [orderType, setOrderType] = useState(tableNumber ? 'dine_in' : 'dine_in');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [instructions, setInstructions] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (isOpen) {
      api('/tables').then((d) => setTables(d.tables || [])).catch(() => {});
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const taxRate = Number(settings?.tax_rate ?? 5);
  const discountPct = Number(settings?.default_discount_pct ?? 0);
  const discountAmount = Math.round(((totals.subtotal * discountPct) / 100) * 100) / 100;
  const taxable = Math.max(0, totals.subtotal - discountAmount);
  const taxAmount = Math.round(((taxable * taxRate) / 100) * 100) / 100;
  const grandTotal = Math.round((taxable + taxAmount) * 100) / 100;

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    if (items.length === 0) return;
    if (orderType === 'delivery' && (!customerPhone.trim() || !deliveryAddress.trim())) {
      addToast('Please enter phone number and delivery address.', 'error');
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        order_type: orderType,
        table_number: orderType === 'dine_in' ? tableNumber || null : null,
        customer_name: customerName.trim() || 'Guest',
        customer_phone: customerPhone.trim(),
        delivery_address: orderType === 'delivery' ? deliveryAddress.trim() : '',
        special_instructions: instructions.trim(),
        payment_method: paymentMethod,
        items: items.map((it) => ({
          menu_item_id: it.menu_item_id,
          name: it.name,
          variant_label: it.variant_label,
          addons: it.addons.map((a) => a.label),
          quantity: it.quantity,
          unit_price: it.unit_price,
        })),
      };

      const res = await api('/orders', { method: 'POST', body: payload });
      clearCart();
      setInstructions('');
      setActiveOrderNumber(res.order.order_number);
      setIsOpen(false);
      addToast(`Order ${res.order.order_number} sent to the kitchen!`);
      navigate(`/track/${res.order.order_number}`, { state: { freshOrder: res } });
    } catch (err) {
      addToast(err.message || 'Could not place order.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-[#140c08]/70 backdrop-blur-sm"
        onClick={() => setIsOpen(false)}
      />

      {/* Drawer */}
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-[#d4a44d]/25 bg-[#fffaf2] dark:bg-[#1a100b] text-[#261710] dark:text-[#f8f1e6] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#b88a63]/20 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#d4a44d]" />
            <h2 className="font-display text-xl font-bold">Your Order</h2>
            <span className="rounded-full bg-[#d4a44d]/20 px-2.5 py-0.5 text-xs font-bold text-[#7c4d32] dark:text-[#ecc97b]">
              {totals.count} items
            </span>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#b88a63]/30 hover:border-[#d4a44d] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-5">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-[#d4a44d]/15 text-[#d4a44d]">
                <ShoppingBag className="h-9 w-9" />
              </div>
              <h3 className="font-display text-xl font-semibold">Your tray is empty</h3>
              <p className="mt-2 max-w-xs text-xs text-[#7c4d32] dark:text-[#e9dcc8]/70">
                Explore Dine-O-Hub’s freshly brewed coffees, cheesy pizzas, burgers & shakes to build your feast.
              </p>
              <button
                onClick={() => { setIsOpen(false); navigate('/menu'); }}
                className="mt-6 rounded-full btn-gold px-6 py-2.5 text-sm cursor-pointer"
              >
                Browse Menu
              </button>
            </div>
          ) : (
            <>
              {/* Cart Line Items */}
              <div className="space-y-3">
                {items.map((it) => (
                  <div
                    key={it.key}
                    className="flex gap-3 rounded-2xl border border-[#b88a63]/20 bg-[#f8f1e6] dark:bg-[#261710] p-3"
                  >
                    <img
                      src={it.image_url || '/images/cat-pizza.jpg'}
                      alt={it.name}
                      className="h-16 w-16 shrink-0 rounded-xl object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="text-sm font-bold truncate">{it.name}</h4>
                        <button
                          onClick={() => removeItem(it.key)}
                          className="text-[#b88a63] hover:text-red-500 transition cursor-pointer"
                          title="Remove item"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      {(it.variant_label || it.addons.length > 0) && (
                        <p className="mt-0.5 text-[11px] text-[#7c4d32] dark:text-[#d4a44d]">
                          {[it.variant_label, ...it.addons.map((a) => `+ ${a.label}`)].filter(Boolean).join(' · ')}
                        </p>
                      )}
                      <div className="mt-2 flex items-center justify-between">
                        <span className="text-xs font-extrabold text-[#5c3723] dark:text-[#ecc97b]">
                          {formatINR(it.unit_price * it.quantity)}
                        </span>
                        <div className="flex items-center gap-2 rounded-full border border-[#d4a44d]/40 bg-[#fffaf2] dark:bg-[#1a100b] px-1 py-0.5">
                          <button
                            type="button"
                            onClick={() => updateQty(it.key, -1)}
                            className="flex h-6 w-6 items-center justify-center rounded-full hover:bg-[#d4a44d]/20 cursor-pointer"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="min-w-[16px] text-center text-xs font-bold">{it.quantity}</span>
                          <button
                            type="button"
                            onClick={() => updateQty(it.key, 1)}
                            className="flex h-6 w-6 items-center justify-center rounded-full bg-[#d4a44d] text-[#1a100b] cursor-pointer"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Order Details Form */}
              <form id="checkout-form" onSubmit={handlePlaceOrder} className="space-y-4">
                {/* Order Type */}
                <div>
                  <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#b88a63] dark:text-[#d4a44d]">
                    Order Type
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: 'dine_in', label: 'Dine-In', icon: UtensilsCrossed },
                      { id: 'takeaway', label: 'Takeaway', icon: PackageCheck },
                      { id: 'delivery', label: 'Free Delivery', icon: Truck },
                    ].map(({ id, label, icon: Icon }) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setOrderType(id)}
                        className={`flex flex-col items-center gap-1 rounded-2xl border p-2.5 text-[11px] font-bold transition cursor-pointer ${
                          orderType === id
                            ? 'border-[#d4a44d] bg-[#d4a44d]/20 text-[#261710] dark:text-[#ecc97b]'
                            : 'border-[#b88a63]/25 opacity-75 hover:opacity-100'
                        }`}
                      >
                        <Icon className="h-4 w-4 text-[#d4a44d]" />
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Table Selector (for Dine-In) */}
                {orderType === 'dine_in' && (
                  <div>
                    <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#5c3723] dark:text-[#e9dcc8]/85">
                      <QrCode className="h-3.5 w-3.5 text-[#d4a44d]" /> Café Table Number
                    </label>
                    <select
                      value={tableNumber || ''}
                      onChange={(e) => setTableNumber(e.target.value ? Number(e.target.value) : null)}
                      className="w-full rounded-xl border border-[#b88a63]/35 bg-[#f8f1e6] dark:bg-[#261710] px-3 py-2.5 text-sm outline-none focus:border-[#d4a44d]"
                    >
                      <option value="">Select your table (or scan QR)</option>
                      {tables.map((t) => (
                        <option key={t.id} value={t.table_number}>
                          {t.label} — {t.zone} ({t.capacity} seats)
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {/* Customer Info */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="Your Name"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="rounded-xl border border-[#b88a63]/35 bg-[#f8f1e6] dark:bg-[#261710] px-3 py-2.5 text-sm outline-none focus:border-[#d4a44d]"
                  />
                  <input
                    type="tel"
                    placeholder={orderType === 'delivery' ? 'Phone (required)' : 'Phone (optional)'}
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="rounded-xl border border-[#b88a63]/35 bg-[#f8f1e6] dark:bg-[#261710] px-3 py-2.5 text-sm outline-none focus:border-[#d4a44d]"
                  />
                </div>

                {orderType === 'delivery' && (
                  <textarea
                    rows={2}
                    placeholder="Delivery address (near Yadavindra College, Rama Road...)"
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    className="w-full rounded-xl border border-[#b88a63]/35 bg-[#f8f1e6] dark:bg-[#261710] px-3 py-2 text-sm outline-none focus:border-[#d4a44d]"
                  />
                )}

                <textarea
                  rows={2}
                  placeholder="Special cooking instructions (e.g., less spicy, extra crispy, no onion...)"
                  value={instructions}
                  onChange={(e) => setInstructions(e.target.value)}
                  className="w-full rounded-xl border border-[#b88a63]/35 bg-[#f8f1e6] dark:bg-[#261710] px-3 py-2 text-sm outline-none focus:border-[#d4a44d]"
                />

                {/* Payment Method */}
                <div>
                  <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#b88a63] dark:text-[#d4a44d]">
                    Payment Preference
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: 'upi', label: 'UPI QR', icon: QrCode },
                      { id: 'cash', label: 'Cash', icon: Banknote },
                      { id: 'card', label: 'Card', icon: CreditCard },
                    ].map(({ id, label, icon: Icon }) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setPaymentMethod(id)}
                        className={`flex items-center justify-center gap-1.5 rounded-xl border py-2 text-xs font-bold transition cursor-pointer ${
                          paymentMethod === id
                            ? 'border-[#d4a44d] bg-[#d4a44d]/20 text-[#261710] dark:text-[#ecc97b]'
                            : 'border-[#b88a63]/25 opacity-75 hover:opacity-100'
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5 text-[#d4a44d]" />
                        {label}
                      </button>
                    ))}
                  </div>
                </div>
              </form>
            </>
          )}
        </div>

        {/* Footer Totals & Submit */}
        {items.length > 0 && (
          <div className="border-t border-[#b88a63]/25 bg-[#f8f1e6] dark:bg-[#22140d] px-5 py-4 space-y-3">
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-[#5c3723] dark:text-[#e9dcc8]/75">
                <span>Subtotal</span>
                <span>{formatINR(totals.subtotal)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-600 dark:text-emerald-400">
                  <span>Discount ({discountPct}%)</span>
                  <span>-{formatINR(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#5c3723] dark:text-[#e9dcc8]/75">
                <span>GST / Taxes ({taxRate}%)</span>
                <span>{formatINR(taxAmount)}</span>
              </div>
              <div className="flex justify-between border-t border-[#b88a63]/20 pt-2 text-base font-extrabold text-[#261710] dark:text-[#ecc97b]">
                <span>Grand Total</span>
                <span>{formatINR(grandTotal)}</span>
              </div>
            </div>

            <button
              type="submit"
              form="checkout-form"
              disabled={submitting}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full btn-gold py-3.5 text-sm cursor-pointer disabled:opacity-50"
            >
              {submitting ? 'Sending to Kitchen...' : `Place Order · ${formatINR(grandTotal)}`}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
