import React, { useEffect, useRef, useState } from 'react';
import {
  Upload, Image as ImageIcon, CheckCircle2, Trash2, RefreshCw,
  ZoomIn, X, Clock, ShieldCheck, AlertCircle
} from 'lucide-react';
import { api, formatDateTime, formatINR } from '../lib/api';
import { compressPaymentScreenshot } from '../lib/imageUtils';
import { useToast } from './Toast';

export function ScreenshotLightbox({ src, order, onClose, onMarkPaid, markingPaid }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  if (!src) return null;

  return (
    <div
      className="no-print fixed inset-0 z-[90] flex items-center justify-center bg-[#0f0805]/88 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative flex w-full max-w-xl flex-col overflow-hidden rounded-3xl border border-[#d4a44d]/40 bg-[#1e120c] text-[#f8f1e6] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#b88a63]/25 px-5 py-3.5">
          <div>
            <p className="font-display text-lg font-bold">Payment Screenshot</p>
            {order && (
              <p className="text-[11px] text-[#e9dcc8]/70">
                {order.order_number} · {formatINR(order.grand_total)}
                {order.payment_ref ? ` · UTR: ${order.payment_ref}` : ''}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#b88a63]/40 text-[#e9dcc8] hover:bg-[#d4a44d]/20 cursor-pointer"
            aria-label="Close preview"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex max-h-[72vh] items-center justify-center overflow-auto bg-[#120a06] p-4">
          <img
            src={src}
            alt="Payment screenshot full preview"
            className="max-h-[66vh] w-auto rounded-xl object-contain shadow-lg"
          />
        </div>

        {order && (
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#b88a63]/25 px-5 py-3 text-xs">
            <span className="text-[#e9dcc8]/70">
              {order.payment_screenshot_at
                ? `Uploaded ${formatDateTime(order.payment_screenshot_at)}`
                : 'Payment proof attached'}
            </span>
            <div className="flex items-center gap-2">
              <span
                className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                  order.payment_status === 'paid'
                    ? 'bg-emerald-500/20 text-emerald-300'
                    : 'bg-amber-500/20 text-amber-300'
                }`}
              >
                {order.payment_status === 'paid' ? 'Verified Paid' : 'Pending Verification'}
              </span>
              {onMarkPaid && order.payment_status !== 'paid' && (
                <button
                  type="button"
                  disabled={markingPaid}
                  onClick={onMarkPaid}
                  className="inline-flex items-center gap-1 rounded-full bg-emerald-600 px-3 py-1 text-[11px] font-bold text-white hover:bg-emerald-700 cursor-pointer disabled:opacity-60"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  {markingPaid ? 'Saving...' : 'Verify & Mark Paid'}
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function PaymentScreenshotUploader({
  order,
  onOrderUpdated,
  variant = 'card', // 'card' (follows dark/light theme) | 'light' (ivory BillModal)
  showUtrInput = true,
}) {
  const { addToast } = useToast();
  const inputRef = useRef(null);

  const [draftUrl, setDraftUrl] = useState('');
  const [draftName, setDraftName] = useState('');
  const [utr, setUtr] = useState(order?.payment_ref || '');
  const [dragging, setDragging] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [removing, setRemoving] = useState(false);
  const [error, setError] = useState('');
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    setUtr(order?.payment_ref || '');
  }, [order?.id, order?.payment_ref]);

  if (!order) return null;

  const isLight = variant === 'light';
  const savedScreenshot = order.payment_screenshot || '';
  const isPaid = order.payment_status === 'paid';

  const handleFile = async (file) => {
    if (!file) return;
    setError('');
    setProcessing(true);
    try {
      const compressed = await compressPaymentScreenshot(file);
      setDraftUrl(compressed);
      setDraftName(file.name || 'payment-screenshot.jpg');
    } catch (err) {
      setError(err.message || 'Could not process image.');
    } finally {
      setProcessing(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer?.files?.[0];
    if (file) handleFile(file);
  };

  const handleUpload = async () => {
    if (!draftUrl) return;
    setSaving(true);
    setError('');
    try {
      const payload = {
        payment_screenshot: draftUrl,
      };
      if (showUtrInput) {
        payload.payment_ref = utr.trim();
      }
      const res = await api(`/orders/${order.id}/payment`, {
        method: 'PATCH',
        body: payload,
      });
      setDraftUrl('');
      setDraftName('');
      onOrderUpdated && onOrderUpdated(res.order);
      addToast('Payment screenshot uploaded! Our café team will verify it shortly.');
    } catch (err) {
      setError(err.message || 'Upload failed. Please try again.');
      addToast(err.message || 'Upload failed.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleRemove = async () => {
    setRemoving(true);
    setError('');
    try {
      const res = await api(`/orders/${order.id}/payment`, {
        method: 'PATCH',
        body: { payment_screenshot: '' },
      });
      onOrderUpdated && onOrderUpdated(res.order);
      addToast('Payment screenshot removed.', 'info');
    } catch (err) {
      setError(err.message || 'Could not remove screenshot.');
      addToast(err.message || 'Could not remove screenshot.', 'error');
    } finally {
      setRemoving(false);
    }
  };

  const boxClass = isLight
    ? 'rounded-2xl border border-[#b88a63]/35 bg-white p-3 text-left'
    : 'rounded-2xl border border-[#b88a63]/30 bg-[#f8f1e6]/70 dark:bg-[#1a100b]/75 p-3.5 text-left';

  const textMuted = isLight
    ? 'text-[#7c4d32]'
    : 'text-[#7c4d32] dark:text-[#e9dcc8]/70';

  const inputClass = isLight
    ? 'w-full rounded-xl border border-[#b88a63]/40 bg-[#fffaf2] px-3 py-1.5 text-xs text-[#261710] outline-none focus:border-[#d4a44d]'
    : 'w-full rounded-xl border border-[#b88a63]/35 bg-[#fffaf2] dark:bg-[#22140d] px-3 py-2 text-xs text-[#261710] dark:text-[#f8f1e6] outline-none focus:border-[#d4a44d]';

  return (
    <div className="no-print w-full mt-4">
      <div className="flex items-center justify-between gap-2 mb-2">
        <span className={`inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider ${isLight ? 'text-[#5c3723]' : 'text-[#7c4d32] dark:text-[#d4a44d]'}`}>
          <ImageIcon className="h-3.5 w-3.5 text-[#d4a44d]" />
          Payment Screenshot
        </span>
        {savedScreenshot && !draftUrl && (
          <span
            className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold ${
              isPaid
                ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300'
                : 'bg-amber-500/20 text-amber-700 dark:text-amber-300'
            }`}
          >
            {isPaid ? <CheckCircle2 className="h-3 w-3" /> : <Clock className="h-3 w-3" />}
            {isPaid ? 'Verified' : 'Uploaded'}
          </span>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp,image/gif"
        className="hidden"
        onChange={(e) => handleFile(e.target.files?.[0])}
      />

      {/* Draft preview before submitting */}
      {draftUrl ? (
        <div className={boxClass}>
          <div className="relative overflow-hidden rounded-xl border border-[#d4a44d]/40 bg-[#120a06]/5">
            <img
              src={draftUrl}
              alt="Selected payment screenshot preview"
              className="mx-auto max-h-44 w-full object-contain bg-black/5"
            />
          </div>
          <p className={`mt-2 truncate text-[11px] ${textMuted}`}>
            Selected: <strong>{draftName}</strong>
          </p>

          {showUtrInput && (
            <input
              type="text"
              placeholder="UTR / Transaction Ref # (optional)"
              value={utr}
              onChange={(e) => setUtr(e.target.value)}
              className={`${inputClass} mt-2`}
            />
          )}

          <div className="mt-2.5 flex gap-2">
            <button
              type="button"
              disabled={saving}
              onClick={handleUpload}
              className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white py-2 text-xs font-bold transition cursor-pointer disabled:opacity-60"
            >
              <Upload className="h-3.5 w-3.5" />
              {saving ? 'Uploading...' : 'Submit Screenshot'}
            </button>
            <button
              type="button"
              disabled={saving}
              onClick={() => {
                setDraftUrl('');
                setDraftName('');
                setError('');
              }}
              className="rounded-full border border-[#b88a63]/40 px-3.5 py-2 text-xs font-semibold hover:bg-[#b88a63]/15 cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : savedScreenshot ? (
        /* Already uploaded screenshot view */
        <div className={boxClass}>
          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            className="group relative block w-full overflow-hidden rounded-xl border border-[#b88a63]/30 bg-black/5 cursor-pointer"
            title="Click to zoom screenshot"
          >
            <img
              src={savedScreenshot}
              alt="Uploaded payment screenshot"
              className="mx-auto max-h-40 w-full object-contain transition group-hover:scale-[1.02]"
            />
            <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-full bg-[#1a100b]/80 px-2.5 py-1 text-[10px] font-bold text-[#f8f1e6] shadow">
              <ZoomIn className="h-3 w-3" /> View Full
            </span>
          </button>

          <div className="mt-2.5 flex items-center justify-between gap-2">
            <div className={`text-[11px] ${textMuted}`}>
              <p className="font-semibold text-emerald-700 dark:text-emerald-400">
                {isPaid ? 'Payment verified by café' : 'Awaiting café verification'}
              </p>
              {order.payment_screenshot_at && (
                <p className="text-[10px] opacity-80">{formatDateTime(order.payment_screenshot_at)}</p>
              )}
            </div>
            {!isPaid && (
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => inputRef.current?.click()}
                  className="inline-flex items-center gap-1 rounded-full border border-[#d4a44d]/50 px-2.5 py-1 text-[10px] font-bold hover:bg-[#d4a44d]/15 cursor-pointer"
                >
                  <RefreshCw className="h-3 w-3" /> Replace
                </button>
                <button
                  type="button"
                  disabled={removing}
                  onClick={handleRemove}
                  className="inline-flex items-center justify-center rounded-full border border-red-500/35 p-1.5 text-red-500 hover:bg-red-500/10 cursor-pointer disabled:opacity-50"
                  title="Remove screenshot"
                  aria-label="Remove screenshot"
                >
                  <Trash2 className="h-3 w-3" />
                </button>
              </div>
            )}
          </div>
        </div>
      ) : (
        /* Empty dropzone */
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
          onClick={() => !processing && inputRef.current?.click()}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if ((e.key === 'Enter' || e.key === ' ') && !processing) {
              e.preventDefault();
              inputRef.current?.click();
            }
          }}
          className={`flex flex-col items-center justify-center gap-1.5 rounded-2xl border-2 border-dashed px-4 py-4 text-center transition cursor-pointer ${
            dragging
              ? 'border-[#d4a44d] bg-[#d4a44d]/15'
              : isLight
                ? 'border-[#b88a63]/45 bg-white hover:border-[#d4a44d] hover:bg-[#fffaf2]'
                : 'border-[#b88a63]/40 bg-[#f8f1e6]/50 dark:bg-[#1a100b]/50 hover:border-[#d4a44d] hover:bg-[#d4a44d]/10'
          }`}
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#d4a44d]/15 text-[#d4a44d]">
            {processing ? (
              <RefreshCw className="h-4 w-4 animate-spin" />
            ) : (
              <Upload className="h-4 w-4" />
            )}
          </div>
          <p className="text-xs font-bold">
            {processing ? 'Preparing screenshot...' : 'Upload Payment Screenshot'}
          </p>
          <p className={`text-[10px] ${textMuted}`}>
            Tap or drop GPay / PhonePe / Paytm screenshot (JPG, PNG, WEBP)
          </p>
        </div>
      )}

      {error && (
        <p className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-red-500">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
          {error}
        </p>
      )}

      {lightboxOpen && (
        <ScreenshotLightbox
          src={savedScreenshot}
          order={order}
          onClose={() => setLightboxOpen(false)}
        />
      )}
    </div>
  );
}
