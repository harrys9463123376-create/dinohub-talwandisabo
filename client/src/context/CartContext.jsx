import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

const CartContext = createContext();

function makeCartKey({ menu_item_id, variant_label = '', addons = [] }) {
  const addonKey = [...addons].map((a) => (typeof a === 'string' ? a : a.label)).sort().join('|');
  return `${menu_item_id}__${variant_label}__${addonKey}`;
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('doh_cart') || '[]');
    } catch {
      return [];
    }
  });
  const [tableNumber, setTableNumber] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    const fromUrl = params.get('table');
    if (fromUrl && Number(fromUrl) > 0) return Number(fromUrl);
    const saved = localStorage.getItem('doh_table');
    return saved ? Number(saved) : null;
  });
  const [isOpen, setIsOpen] = useState(false);
  const [activeOrderNumber, setActiveOrderNumber] = useState(() => localStorage.getItem('doh_last_order') || '');

  useEffect(() => {
    localStorage.setItem('doh_cart', JSON.stringify(items));
  }, [items]);

  useEffect(() => {
    if (tableNumber) {
      localStorage.setItem('doh_table', String(tableNumber));
    } else {
      localStorage.removeItem('doh_table');
    }
  }, [tableNumber]);

  useEffect(() => {
    if (activeOrderNumber) {
      localStorage.setItem('doh_last_order', activeOrderNumber);
    }
  }, [activeOrderNumber]);

  const addItem = (item, { variant = null, addons = [], qty = 1, notes = '' } = {}) => {
    const variantLabel = variant?.label || '';
    const basePrice = variant ? Number(variant.price) : Number(item.price);
    const sizeKey = variantLabel || 'Regular';

    const normalizedAddons = addons.map((a) => {
      if (typeof a === 'object' && a.price !== undefined) return a;
      const label = typeof a === 'string' ? a : a.label;
      const def = item.addons?.find((d) => d.label === label);
      const price = Number(def?.prices?.[sizeKey] ?? def?.price ?? 0);
      return { label, price };
    });

    const addonsTotal = normalizedAddons.reduce((s, a) => s + Number(a.price || 0), 0);
    const unitPrice = basePrice + addonsTotal;
    const key = makeCartKey({ menu_item_id: item.id, variant_label: variantLabel, addons: normalizedAddons });

    setItems((prev) => {
      const idx = prev.findIndex((x) => x.key === key);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + qty };
        return next;
      }
      return [
        ...prev,
        {
          key,
          menu_item_id: item.id,
          name: item.name,
          image_url: item.image_url,
          category_slug: item.category_slug,
          variant_label: variantLabel,
          addons: normalizedAddons,
          unit_price: unitPrice,
          quantity: qty,
          notes,
        },
      ];
    });
  };

  const updateQty = (key, delta) => {
    setItems((prev) =>
      prev
        .map((it) => (it.key === key ? { ...it, quantity: it.quantity + delta } : it))
        .filter((it) => it.quantity > 0)
    );
  };

  const removeItem = (key) => {
    setItems((prev) => prev.filter((it) => it.key !== key));
  };

  const clearCart = () => setItems([]);

  const getItemQty = (menuItemId, variantLabel = '') => {
    return items
      .filter((it) => it.menu_item_id === menuItemId && (!variantLabel || it.variant_label === variantLabel))
      .reduce((sum, it) => sum + it.quantity, 0);
  };

  const totals = useMemo(() => {
    const count = items.reduce((s, it) => s + it.quantity, 0);
    const subtotal = items.reduce((s, it) => s + it.unit_price * it.quantity, 0);
    return { count, subtotal };
  }, [items]);

  return (
    <CartContext.Provider
      value={{
        items,
        tableNumber,
        setTableNumber,
        isOpen,
        setIsOpen,
        addItem,
        updateQty,
        removeItem,
        clearCart,
        getItemQty,
        totals,
        activeOrderNumber,
        setActiveOrderNumber,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
