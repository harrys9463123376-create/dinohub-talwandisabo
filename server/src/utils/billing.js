const round2 = (n) => Math.round((Number(n) + Number.EPSILON) * 100) / 100;

function calculateBill({ items, discountPct = 0, taxRate = 5 }) {
  const subtotal = round2(items.reduce((acc, it) => acc + Number(it.line_total || 0), 0));
  const safeDiscountPct = Math.max(0, Math.min(80, Number(discountPct) || 0));
  const discountAmount = round2((subtotal * safeDiscountPct) / 100);
  const taxableAmount = round2(Math.max(0, subtotal - discountAmount));
  const safeTaxRate = Math.max(0, Math.min(28, Number(taxRate) || 0));
  const taxAmount = round2((taxableAmount * safeTaxRate) / 100);
  const grandTotal = round2(taxableAmount + taxAmount);

  return {
    subtotal,
    discount_pct: safeDiscountPct,
    discount_amount: discountAmount,
    tax_rate: safeTaxRate,
    tax_amount: taxAmount,
    grand_total: grandTotal,
  };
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

function generateOrderNumber() {
  const now = new Date();
  const y = String(now.getFullYear()).slice(-2);
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `DOH-${y}${m}${d}-${rand}`;
}

module.exports = {
  round2,
  calculateBill,
  buildUpiUri,
  generateOrderNumber,
};
