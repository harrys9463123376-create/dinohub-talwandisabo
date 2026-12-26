import React, { useState } from 'react';
import { Plus, Minus, Star, Sparkles, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useToast } from './Toast';
import { formatINR } from '../lib/api';

export default function MenuItemCard({ item }) {
  const { addItem, updateQty, items } = useCart();
  const { addToast } = useToast();
  const hasVariants = Array.isArray(item.variants) && item.variants.length > 0;
  const hasAddons = Array.isArray(item.addons) && item.addons.length > 0;

  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [selectedAddons, setSelectedAddons] = useState([]);
  const [showAddons, setShowAddons] = useState(false);

  const selectedVariant = hasVariants ? item.variants[selectedVariantIdx] : null;
  const sizeKey = selectedVariant?.label || 'Regular';
  const basePrice = selectedVariant ? Number(selectedVariant.price) : Number(item.price);
  const addonTotal = selectedAddons.reduce((sum, label) => {
    const def = item.addons?.find((a) => a.label === label);
    return sum + Number(def?.prices?.[sizeKey] ?? def?.price ?? 0);
  }, 0);
  const displayPrice = basePrice + addonTotal;

  // Match exact cart entry for current variant + addons
  const addonKey = [...selectedAddons].sort().join('|');
  const cartKey = `${item.id}__${selectedVariant?.label || ''}__${addonKey}`;
  const cartEntry = items.find((x) => x.key === cartKey);

  const toggleAddon = (label) => {
    setSelectedAddons((prev) =>
      prev.includes(label) ? prev.filter((l) => l !== label) : [...prev, label]
    );
  };

  const handleAdd = () => {
    if (!item.is_available) return;
    addItem(item, { variant: selectedVariant, addons: selectedAddons, qty: 1 });
    addToast(`${item.name}${selectedVariant ? ` (${selectedVariant.label})` : ''} added to cart`);
  };

  return (
    <article
      className={`group relative flex flex-col overflow-hidden rounded-3xl border transition-all duration-300 hover:-translate-y-1.5 ${
        item.is_available
          ? 'border-[#b88a63]/25 bg-[#fffaf2] dark:bg-[#22140d] hover:border-[#d4a44d]/55 hover:shadow-[0_20px_45px_-16px_rgba(212,164,77,0.28)]'
          : 'border-[#b88a63]/15 bg-[#f2e8da]/60 dark:bg-[#1a100b]/60 opacity-75'
      }`}
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden bg-[#261710]">
        <img
          src={item.image_url || '/images/cat-pizza.jpg'}
          alt={item.name}
          loading="lazy"
          className={`h-full w-full object-cover transition-transform duration-500 ${
            item.is_available ? 'group-hover:scale-110' : 'grayscale'
          }`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1a100b]/75 via-transparent to-transparent" />

        {/* Top badges */}
        <div className="absolute top-3 left-3 flex items-center gap-1.5">
          {/* Veg indicator */}
          <span
            className="flex h-5 w-5 items-center justify-center rounded border border-emerald-500 bg-[#fffaf2]/95"
            title={item.is_veg ? 'Pure Veg' : 'Non-Veg'}
          >
            <span className={`h-2.5 w-2.5 rounded-full ${item.is_veg ? 'bg-emerald-600' : 'bg-red-600'}`} />
          </span>
          {item.is_bestseller && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#d4a44d] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#1a100b] shadow">
              <Sparkles className="h-3 w-3" /> Bestseller
            </span>
          )}
        </div>

        <div className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-[#1a100b]/80 px-2.5 py-1 text-xs font-semibold text-[#ecc97b] backdrop-blur">
          <Star className="h-3 w-3 fill-[#d4a44d] text-[#d4a44d]" />
          {Number(item.rating || 4.8).toFixed(1)}
        </div>

        {!item.is_available && (
          <div className="absolute inset-0 flex items-center justify-center bg-[#140c08]/70 backdrop-blur-[2px]">
            <span className="rounded-full border border-red-400/50 bg-red-950/90 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-red-200">
              Sold Out
            </span>
          </div>
        )}

        {item.subcategory && (
          <span className="absolute bottom-3 left-3 rounded-full bg-[#1a100b]/75 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#e9dcc8] backdrop-blur">
            {item.subcategory}
          </span>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-lg font-bold leading-snug text-[#261710] dark:text-[#f8f1e6]">
            {item.name}
          </h3>
          <span className="shrink-0 text-base font-extrabold text-[#7c4d32] dark:text-[#ecc97b]">
            {formatINR(displayPrice)}
          </span>
        </div>

        <p className="mt-1.5 text-xs leading-relaxed text-[#5c3723]/80 dark:text-[#e9dcc8]/70 line-clamp-2">
          {item.description}
        </p>

        {/* Pizza Size Selector (R / M / L) */}
        {hasVariants && (
          <div className="mt-3.5 flex gap-1.5 rounded-xl bg-[#f1e6d6] dark:bg-[#160d09] p-1">
            {item.variants.map((v, i) => (
              <button
                key={v.label}
                type="button"
                onClick={() => setSelectedVariantIdx(i)}
                className={`flex-1 rounded-lg px-2 py-1.5 text-[11px] font-bold transition cursor-pointer ${
                  selectedVariantIdx === i
                    ? 'bg-[#d4a44d] text-[#1a100b] shadow'
                    : 'text-[#5c3723] dark:text-[#e9dcc8]/75 hover:bg-[#d4a44d]/15'
                }`}
              >
                {v.label[0]} · {formatINR(v.price)}
              </button>
            ))}
          </div>
        )}

        {/* Optional Add-ons (Extra Cheese / Extra Topping) */}
        {hasAddons && item.is_available && (
          <div className="mt-2.5">
            <button
              type="button"
              onClick={() => setShowAddons((s) => !s)}
              className="text-[11px] font-semibold text-[#b88a63] dark:text-[#d4a44d] hover:underline cursor-pointer"
            >
              {showAddons ? 'Hide add-ons ▲' : '+ Customize (Cheese / Toppings) ▼'}
            </button>
            {showAddons && (
              <div className="mt-2 flex flex-wrap gap-1.5">
                {item.addons.map((a) => {
                  const active = selectedAddons.includes(a.label);
                  const addonPrice = Number(a.prices?.[sizeKey] ?? a.price ?? 0);
                  return (
                    <button
                      key={a.label}
                      type="button"
                      onClick={() => toggleAddon(a.label)}
                      className={`rounded-full border px-2.5 py-1 text-[10px] font-semibold transition cursor-pointer ${
                        active
                          ? 'border-[#d4a44d] bg-[#d4a44d]/20 text-[#5c3723] dark:text-[#ecc97b]'
                          : 'border-[#b88a63]/30 text-[#7c4d32] dark:text-[#e9dcc8]/70 hover:border-[#d4a44d]/60'
                      }`}
                    >
                      {active ? '✓ ' : '+ '}
                      {a.label} ({formatINR(addonPrice)})
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* Footer action */}
        <div className="mt-auto pt-4 flex items-center justify-between gap-2">
          {cartEntry ? (
            <div className="flex w-full items-center justify-between rounded-full border border-[#d4a44d]/60 bg-[#d4a44d]/15 px-2 py-1">
              <button
                type="button"
                onClick={() => updateQty(cartEntry.key, -1)}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#261710] text-[#ecc97b] hover:bg-[#3b2316] transition cursor-pointer"
                aria-label="Decrease quantity"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="text-sm font-extrabold text-[#261710] dark:text-[#f8f1e6]">
                {cartEntry.quantity} in cart
              </span>
              <button
                type="button"
                onClick={() => updateQty(cartEntry.key, 1)}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#d4a44d] text-[#1a100b] hover:brightness-110 transition cursor-pointer"
                aria-label="Increase quantity"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              disabled={!item.is_available}
              onClick={handleAdd}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full btn-gold px-4 py-2.5 text-xs sm:text-sm disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <ShoppingBag className="h-4 w-4" />
              {item.is_available ? 'Add to Cart' : 'Unavailable'}
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
