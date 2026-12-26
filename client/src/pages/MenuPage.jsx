import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, QrCode, Sparkles, SlidersHorizontal, X, UtensilsCrossed } from 'lucide-react';
import MenuItemCard from '../components/MenuItemCard';
import { api } from '../lib/api';
import { useCart } from '../context/CartContext';
import { useSocket } from '../context/SocketContext';
import { useToast } from '../components/Toast';

const GROUP_FILTERS = [
  { id: 'all', label: 'All Menu' },
  { id: 'combos', label: 'Combos' },
  { id: 'beverages', label: 'Coffee & Drinks' },
  { id: 'food', label: 'Pizzas & Meals' },
  { id: 'snacks', label: 'Snacks & Sides' },
  { id: 'desserts', label: 'Desserts' },
];

export default function MenuPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { tableNumber, setTableNumber } = useCart();
  const { socket } = useSocket();
  const { addToast } = useToast();

  const [categories, setCategories] = useState([]);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [activeGroup, setActiveGroup] = useState('all');
  const [activeCategory, setActiveCategory] = useState(searchParams.get('category') || 'all');
  const [onlyBestsellers, setOnlyBestsellers] = useState(false);

  // Auto-detect table number from QR URL (?table=4)
  useEffect(() => {
    const tbl = searchParams.get('table');
    if (tbl && Number(tbl) > 0) {
      setTableNumber(Number(tbl));
      addToast(`Welcome! Ordering for Table ${String(tbl).padStart(2, '0')}`, 'info');
    }
    const cat = searchParams.get('category');
    if (cat) setActiveCategory(cat);
  }, [searchParams]);

  const loadMenu = () => {
    setLoading(true);
    Promise.all([api('/menu/categories'), api('/menu')])
      .then(([catRes, itemRes]) => {
        setCategories(catRes.categories || []);
        setItems(itemRes.items || []);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadMenu();
  }, []);

  // Refresh menu live when owner edits prices / availability
  useEffect(() => {
    if (!socket) return;
    const handler = () => loadMenu();
    socket.on('menu:updated', handler);
    return () => socket.off('menu:updated', handler);
  }, [socket]);

  const selectCategory = (slug) => {
    setActiveCategory(slug);
    setActiveGroup('all');
    const next = new URLSearchParams(searchParams);
    if (slug === 'all') next.delete('category');
    else next.set('category', slug);
    setSearchParams(next, { replace: true });
  };

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((it) => {
      if (activeCategory !== 'all' && it.category_slug !== activeCategory) return false;
      if (activeGroup !== 'all') {
        const cat = categories.find((c) => c.slug === it.category_slug);
        if (cat?.group_type !== activeGroup) return false;
      }
      if (onlyBestsellers && !it.is_bestseller) return false;
      if (q) {
        const hay = `${it.name} ${it.description} ${it.subcategory} ${it.category_slug}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [items, categories, activeCategory, activeGroup, onlyBestsellers, search]);

  return (
    <div className="min-h-screen mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#b88a63] dark:text-[#d4a44d]">
            Dine-O-Hub Digital Menu
          </p>
          <h1 className="mt-1 font-display text-3xl sm:text-5xl font-bold text-[#261710] dark:text-[#f8f1e6]">
            Crafted Fresh Upon Order
          </h1>
          <p className="mt-2 text-xs sm:text-sm text-[#7c4d32] dark:text-[#e9dcc8]/75">
            Please allow 20 minutes as every pizza, brew, and snack is freshly prepared for you.
          </p>
        </div>

        {/* QR Table Indicator */}
        {tableNumber ? (
          <div className="inline-flex items-center gap-3 rounded-2xl border border-[#d4a44d]/50 bg-[#d4a44d]/15 px-4 py-2.5">
            <QrCode className="h-5 w-5 text-[#d4a44d]" />
            <div>
              <p className="text-[10px] uppercase tracking-wider text-[#7c4d32] dark:text-[#ecc97b] font-semibold">
                QR Table Connected
              </p>
              <p className="text-sm font-extrabold text-[#261710] dark:text-[#f8f1e6]">
                Table {String(tableNumber).padStart(2, '0')}
              </p>
            </div>
            <button
              onClick={() => setTableNumber(null)}
              className="ml-2 text-[#7c4d32] dark:text-[#e9dcc8]/60 hover:text-red-500 cursor-pointer"
              title="Clear table selection"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ) : null}
      </div>

      {/* Search & Group Filter Bar */}
      <div className="glass-card rounded-3xl p-4 mb-6 space-y-4 shadow-md">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#b88a63]" />
            <input
              type="text"
              placeholder="Search cold coffee, paneer pizza, fries, Oreo shake, combo..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-full border border-[#b88a63]/35 bg-[#fffaf2] dark:bg-[#1a100b] pl-11 pr-10 py-2.5 text-sm outline-none focus:border-[#d4a44d]"
            />
            {search && (
              <button
                onClick={() => setSearch('')}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#b88a63] hover:text-[#d4a44d] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <button
            onClick={() => setOnlyBestsellers((v) => !v)}
            className={`inline-flex items-center justify-center gap-2 rounded-full border px-4 py-2.5 text-xs font-bold transition cursor-pointer ${
              onlyBestsellers
                ? 'border-[#d4a44d] bg-[#d4a44d] text-[#1a100b]'
                : 'border-[#b88a63]/35 text-[#5c3723] dark:text-[#e9dcc8] hover:border-[#d4a44d]'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" /> Bestsellers Only
          </button>
        </div>

        {/* High-level group chips */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          <SlidersHorizontal className="h-4 w-4 shrink-0 text-[#b88a63] mr-1" />
          {GROUP_FILTERS.map((g) => (
            <button
              key={g.id}
              onClick={() => { setActiveGroup(g.id); setActiveCategory('all'); }}
              className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-bold transition cursor-pointer ${
                activeGroup === g.id && activeCategory === 'all'
                  ? 'bg-[#261710] dark:bg-[#d4a44d] text-[#f8f1e6] dark:text-[#1a100b]'
                  : 'border border-[#b88a63]/30 text-[#5c3723] dark:text-[#e9dcc8]/80 hover:border-[#d4a44d]'
              }`}
            >
              {g.label}
            </button>
          ))}
        </div>
      </div>

      {/* Category Pill Strip */}
      <div className="flex gap-2.5 overflow-x-auto no-scrollbar pb-4 mb-6">
        <button
          onClick={() => selectCategory('all')}
          className={`shrink-0 flex items-center gap-2 rounded-2xl border px-4 py-2 text-xs font-bold transition cursor-pointer ${
            activeCategory === 'all'
              ? 'border-[#d4a44d] bg-[#d4a44d]/20 text-[#261710] dark:text-[#ecc97b]'
              : 'border-[#b88a63]/25 bg-[#fffaf2] dark:bg-[#22140d] hover:border-[#d4a44d]/50'
          }`}
        >
          <UtensilsCrossed className="h-3.5 w-3.5 text-[#d4a44d]" />
          All ({items.length})
        </button>
        {categories.map((cat) => (
          <button
            key={cat.slug}
            onClick={() => selectCategory(cat.slug)}
            className={`shrink-0 flex items-center gap-2 rounded-2xl border px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
              activeCategory === cat.slug
                ? 'border-[#d4a44d] bg-[#d4a44d]/20 text-[#261710] dark:text-[#ecc97b] shadow'
                : 'border-[#b88a63]/25 bg-[#fffaf2] dark:bg-[#22140d] hover:border-[#d4a44d]/50'
            }`}
          >
            <img src={cat.image_url} alt="" className="h-6 w-6 rounded-full object-cover" />
            {cat.name}
            <span className="opacity-60">({cat.item_count})</span>
          </button>
        ))}
      </div>

      {/* Results count */}
      <div className="mb-5 flex items-center justify-between text-xs text-[#7c4d32] dark:text-[#e9dcc8]/70">
        <span>
          Showing <strong>{filteredItems.length}</strong> dishes
          {activeCategory !== 'all' ? ` in ${categories.find((c) => c.slug === activeCategory)?.name || activeCategory}` : ''}
        </span>
        {(search || activeCategory !== 'all' || onlyBestsellers || activeGroup !== 'all') && (
          <button
            onClick={() => { setSearch(''); setActiveGroup('all'); setOnlyBestsellers(false); selectCategory('all'); }}
            className="font-bold text-[#d4a44d] hover:underline cursor-pointer"
          >
            Reset Filters
          </button>
        )}
      </div>

      {/* Grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="h-80 rounded-3xl border border-[#b88a63]/15 bg-[#e9dcc8]/50 dark:bg-[#261710]/60 animate-pulse" />
          ))}
        </div>
      ) : filteredItems.length === 0 ? (
        <div className="rounded-3xl border border-[#b88a63]/25 bg-[#fffaf2] dark:bg-[#22140d] py-20 text-center">
          <p className="font-display text-2xl font-bold">No items matched your search</p>
          <p className="mt-2 text-sm text-[#7c4d32] dark:text-[#e9dcc8]/70">
            Try searching for Pizza, Cold Coffee, Burger, Pasta, or Choco Lava.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filteredItems.map((item) => (
            <MenuItemCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}
