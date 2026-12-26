import React, { useState } from 'react';
import { X, Printer, Download, CheckCircle2, QrCode, Coffee, ShieldCheck } from 'lucide-react';
import { api, formatDateTime, formatINR } from '../lib/api';
import { useToast } from './Toast';
import PaymentScreenshotUploader from './PaymentScreenshotUploader';

export default function BillModal({ order, upi, cafe, onClose, onOrderUpdated }) {
  const { addToast } = useToast();
  const [utr, setUtr] = useState(order?.payment_ref || '');
  const [confirming, setConfirming] = useState(false);

  if (!order) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    const lines = [
      '====================================',
      `          ${(cafe?.name || cafe?.cafe_name || 'DINE-O-HUB').toUpperCase()}`,
      `        ${cafe?.tagline || 'Food That Gets You'}`,
      '====================================',
      `Address: ${cafe?.address || 'Opp. Yadavindra College, Rama Road, Talwandi Sabo (BTI.)'}`,
      `Phone:   ${cafe?.phone_primary || '77175-52505'} / ${cafe?.phone_secondary || '62399-52505'}`,
      '------------------------------------',
      `Order #: ${order.order_number}`,
      `Date:    ${formatDateTime(order.created_at)}`,
      `Type:    ${order.order_type.replace('_', ' ').toUpperCase()}${order.table_number ? ` (Table ${order.table_number})` : ''}`,
      `Guest:   ${order.customer_name}`,
      '------------------------------------',
      ...order.items.map((it) => {
        const variant = it.variant_label ? ` (${it.variant_label})` : '';
        return `${it.quantity}x ${it.name}${variant}   ${formatINR(it.line_total)}`;
      }),
      '------------------------------------',
      `Subtotal:     ${formatINR(order.subtotal)}`,
      order.discount_amount > 0 ? `Discount:    -${formatINR(order.discount_amount)} (${order.discount_pct}%)` : null,
      `GST (${order.tax_rate}%):    ${formatINR(order.tax_amount)}`,
      `GRAND TOTAL:  ${formatINR(order.grand_total)}`,
      '------------------------------------',
      `Payment:      ${order.payment_method.toUpperCase()} · ${order.payment_status.toUpperCase()}`,
      order.payment_ref ? `Ref/UTR:      ${order.payment_ref}` : null,
      upi?.id ? `UPI ID:       ${upi.id}` : null,
      '====================================',
      'Thank you for dining at Dine-O-Hub!',
    ].filter(Boolean);

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `DineOHub-Bill-${order.order_number}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    addToast('Bill downloaded!');
  };

  const handleConfirmPaid = async () => {
    setConfirming(true);
    try {
      const res = await api(`/orders/${order.id}/payment`, {
        method: 'PATCH',
        body: {
          payment_status: 'paid',
          payment_method: order.payment_method,
          payment_ref: utr.trim() || `UPI-${Date.now().toString().slice(-6)}`,
        },
      });
      onOrderUpdated && onOrderUpdated(res.order);
      addToast('Payment recorded! Thank you.');
    } catch (err) {
      addToast(err.message, 'error');
    } finally {
      setConfirming(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-[#140c08]/80 backdrop-blur-sm">
      <div className="print-only-area relative w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-3xl border border-[#d4a44d]/35 bg-[#fffaf2] text-[#261710] shadow-2xl">
        {/* Close button */}
        <button
          onClick={onClose}
          className="no-print absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-[#b88a63]/40 text-[#5c3723] hover:bg-[#e9dcc8] cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="p-6 sm:p-8">
          {/* Bill Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-dashed border-[#b88a63]/50 pb-5">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#261710] text-[#d4a44d]">
                <Coffee className="h-6 w-6" />
              </div>
              <div>
                <h2 className="font-display text-2xl font-bold tracking-wide">
                  {cafe?.name || cafe?.cafe_name || 'Dine-O-Hub'}
                </h2>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#7c4d32]">
                  {cafe?.tagline || 'Food That Gets You'}
                </p>
              </div>
            </div>
            <div className="sm:text-right text-xs text-[#5c3723]">
              <p className="font-bold text-sm text-[#261710]">{order.order_number}</p>
              <p>{formatDateTime(order.created_at)}</p>
              <p className="mt-1">
                <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                  order.payment_status === 'paid'
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-amber-100 text-amber-800'
                }`}>
                  {order.payment_status === 'paid' ? 'Paid' : 'Payment Pending'}
                </span>
              </p>
            </div>
          </div>

          {/* Guest & Cafe details */}
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#5c3723] bg-[#f8f1e6] rounded-2xl p-3.5 border border-[#b88a63]/20">
            <div>
              <p className="font-bold text-[#261710]">Customer: {order.customer_name}</p>
              <p>Type: {order.order_type.replace('_', ' ').toUpperCase()}{order.table_number ? ` · Table ${String(order.table_number).padStart(2, '0')}` : ''}</p>
              {order.customer_phone && <p>Phone: {order.customer_phone}</p>}
            </div>
            <div className="sm:text-right">
              <p>{cafe?.address || 'Opp. Yadavindra College, Rama Road, Talwandi Sabo (BTI.)'}</p>
              <p>Tel: {cafe?.phone_primary || '77175-52505'}</p>
            </div>
          </div>

          {/* Items table */}
          <div className="mt-5 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[#b88a63]/40 text-xs uppercase tracking-wider text-[#7c4d32]">
                  <th className="py-2">Item</th>
                  <th className="py-2 text-center">Qty</th>
                  <th className="py-2 text-right">Rate</th>
                  <th className="py-2 text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#b88a63]/15">
                {order.items.map((it) => (
                  <tr key={it.id}>
                    <td className="py-2.5 pr-2">
                      <span className="font-semibold">{it.name}</span>
                      {it.variant_label && <span className="ml-1 text-xs text-[#7c4d32]">({it.variant_label})</span>}
                      {it.addons?.length > 0 && (
                        <div className="text-[11px] text-[#7c4d32]">
                          + {it.addons.map((a) => a.label).join(', ')}
                        </div>
                      )}
                    </td>
                    <td className="py-2.5 text-center font-medium">{it.quantity}</td>
                    <td className="py-2.5 text-right">{formatINR(it.unit_price)}</td>
                    <td className="py-2.5 text-right font-bold">{formatINR(it.line_total)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Totals + UPI QR */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6 items-start border-t border-dashed border-[#b88a63]/50 pt-5">
            {/* UPI QR block */}
            <div className="flex flex-col items-center rounded-2xl border border-[#d4a44d]/40 bg-[#f8f1e6] p-4 text-center">
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#5c3723] mb-2">
                <QrCode className="h-4 w-4 text-[#d4a44d]" /> Scan & Pay via UPI
              </div>
              {upi?.qr_data_url ? (
                <img
                  src={upi.qr_data_url}
                  alt="UPI Payment QR Code"
                  className="h-40 w-40 rounded-xl border border-[#b88a63]/30 bg-white p-1.5 shadow-sm"
                />
              ) : null}
              <p className="mt-2 text-xs font-semibold text-[#261710]">{upi?.id || 'dineohub@upi'}</p>
              <p className="text-[11px] text-[#7c4d32]">Pay {formatINR(order.grand_total)} using GPay / PhonePe / Paytm</p>

              {order.payment_status !== 'paid' ? (
                <div className="no-print mt-3 w-full space-y-2">
                  <PaymentScreenshotUploader
                    order={order}
                    onOrderUpdated={onOrderUpdated}
                    variant="light"
                    showUtrInput={false}
                  />
                  <input
                    type="text"
                    placeholder="UTR / Transaction Ref (optional)"
                    value={utr}
                    onChange={(e) => setUtr(e.target.value)}
                    className="w-full rounded-xl border border-[#b88a63]/40 bg-white px-3 py-1.5 text-xs outline-none focus:border-[#d4a44d]"
                  />
                  <button
                    onClick={handleConfirmPaid}
                    disabled={confirming}
                    className="w-full inline-flex items-center justify-center gap-1.5 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white py-2 text-xs font-bold transition cursor-pointer"
                  >
                    <ShieldCheck className="h-4 w-4" />
                    {confirming ? 'Confirming...' : 'I Have Paid — Confirm Payment'}
                  </button>
                </div>
              ) : (
                <div className="w-full mt-3 space-y-2">
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
                    <CheckCircle2 className="h-4 w-4" /> Payment Verified {order.payment_ref ? `(${order.payment_ref})` : ''}
                  </div>
                  {order.payment_screenshot && (
                    <PaymentScreenshotUploader
                      order={order}
                      onOrderUpdated={onOrderUpdated}
                      variant="light"
                      showUtrInput={false}
                    />
                  )}
                </div>
              )}
            </div>

            {/* Bill Breakdown */}
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-[#5c3723]">
                <span>Subtotal</span>
                <span>{formatINR(order.subtotal)}</span>
              </div>
              {order.discount_amount > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <span>Discount ({order.discount_pct}%)</span>
                  <span>-{formatINR(order.discount_amount)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#5c3723]">
                <span>GST ({order.tax_rate}%)</span>
                <span>{formatINR(order.tax_amount)}</span>
              </div>
              <div className="flex justify-between border-t-2 border-[#261710] pt-3 text-xl font-extrabold text-[#261710]">
                <span>Grand Total</span>
                <span>{formatINR(order.grand_total)}</span>
              </div>
              <p className="text-[11px] text-[#7c4d32] pt-1">
                Payment Mode: <strong className="uppercase">{order.payment_method}</strong> · Freshly prepared upon order.
              </p>

              {/* Actions */}
              <div className="no-print flex flex-wrap gap-2 pt-4">
                <button
                  onClick={handlePrint}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full border border-[#261710] bg-[#261710] text-[#f8f1e6] px-4 py-2.5 text-xs font-bold hover:bg-[#3b2316] transition cursor-pointer"
                >
                  <Printer className="h-4 w-4" /> Print Bill
                </button>
                <button
                  onClick={handleDownload}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full btn-gold px-4 py-2.5 text-xs cursor-pointer"
                >
                  <Download className="h-4 w-4" /> Download
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
