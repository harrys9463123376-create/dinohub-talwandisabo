import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, Send } from 'lucide-react';
import { api, formatINR } from '../lib/api';
import { useCart } from '../context/CartContext';
import { useSocket } from '../context/SocketContext';
import { useToast } from '../components/Toast';

const COFFEE_SPOTS = [
  {
    id: 'cold-coffee',
    dbName: 'Cold Coffee',
    mood: 'Chilled & Creamy',
    name: 'Cold Coffee',
    price: 90,
    tagline: 'Velvety, frothy, and blended ice-cold',
    description:
      'Rich espresso swirled with chilled milk and thick creamy foam—our most-loved sip for sunny Talwandi Sabo afternoons and study breaks.',
    pairing: 'Pairs great with Peri Peri Fries (₹119) or Cheese Corn Sandwich (₹100).',
    image: '/assets/cold-coffee.jpg',
    badge: 'Bestseller',
  },
  {
    id: 'hot-coffee',
    dbName: 'Hot Coffee',
    mood: 'Warm & Cozy',
    name: 'Hot Coffee',
    price: 50,
    tagline: 'Comforting, smooth, and steamed to order',
    description:
      'Freshly whipped, aromatic hot coffee crowned with soft foam—made to slow down conversations over pizza or garlic bread.',
    pairing: 'Pairs great with Stuffed Garlic Bread (₹110) or Choco Lava (₹60).',
    image: '/assets/hero-coffee.jpg',
    badge: 'Café Classic',
  },
  {
    id: 'black-coffee',
    dbName: 'Black Coffee',
    mood: 'Bold & Classic',
    name: 'Black Coffee',
    price: 30,
    tagline: 'Pure roast aroma with a clean, crisp finish',
    description:
      'Straightforward, invigorating dark brew with zero fuss—ideal before college lectures or alongside a spicy burger.',
    pairing: 'Pairs great with Aloo Tikki Burger (₹40) or Masala Fries (₹82).',
    image: '/assets/hero-coffee.jpg',
    badge: 'Pure Brew',
  },
];

const HOUSE_NOTES = [
  'Please allow us 20 minutes to serve you as food is freshly prepared upon order.',
  'Outside food & beverages are not allowed.',
  'Any special suggestions or complaints are always welcome.',
  'Contact us for Group Bookings, Events & Party Orders.',
  'Open daily from 11 AM to 10 PM with Free Delivery.',
];

const SIZE_LABEL = { Regular: 'Regular', Medium: 'Medium', Large: 'Large' };

function moveSlidingIndicator(container, indicator, activeEl) {
  if (!container || !indicator || !activeEl) return;
  const cRect = container.getBoundingClientRect();
  const aRect = activeEl.getBoundingClientRect();
  const offsetX = aRect.left - cRect.left + container.scrollLeft;
  indicator.style.width = `${aRect.width}px`;
  indicator.style.transform = `translateX(${offsetX}px)`;
}

export default function HomePage({ settings }) {
  const { addItem, setIsOpen } = useCart();
  const { socket } = useSocket();
  const { addToast } = useToast();

  // Live backend data
  const [categories, setCategories] = useState([]);
  const [menuItems, setMenuItems] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [reviewStats, setReviewStats] = useState({ total: 0, avg_rating: 4.9 });

  // Interactive UI states
  const [activeCoffeeId, setActiveCoffeeId] = useState('cold-coffee');
  const [coffeeSwitching, setCoffeeSwitching] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');
  const [pizzaSize, setPizzaSize] = useState('Regular');
  const [search, setSearch] = useState('');
  const [newReview, setNewReview] = useState({ customer_name: '', rating: 5, comment: '', favorite_item: '' });
  const [submittingReview, setSubmittingReview] = useState(false);

  // Refs for DOM motion & sliding pill indicators
  const scrollProgressRef = useRef(null);
  const heroStageRef = useRef(null);
  const moodTabsRef = useRef(null);
  const moodIndRef = useRef(null);
  const catTabsRef = useRef(null);
  const catIndRef = useRef(null);
  const sizeToggleRef = useRef(null);
  const sizeIndRef = useRef(null);

  const loadData = () => {
    Promise.all([
      api('/menu/categories'),
      api('/menu'),
      api('/reviews'),
    ])
      .then(([catRes, menuRes, revRes]) => {
        setCategories(catRes.categories || []);
        setMenuItems(menuRes.items || []);
        setReviews(revRes.reviews || []);
        setReviewStats(revRes.stats || { total: 0, avg_rating: 4.9 });
      })
      .catch(() => {});
  };

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    if (!socket) return;
    const onMenuUpdate = () => loadData();
    socket.on('menu:updated', onMenuUpdate);
    return () => socket.off('menu:updated', onMenuUpdate);
  }, [socket]);

  // Scroll progress bar & ambient bean parallax
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const parallaxBeans = Array.from(document.querySelectorAll('[data-scroll-parallax]'));
    const onScroll = () => {
      const y = window.scrollY;
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docH > 0 ? Math.min(1, Math.max(0, y / docH)) : 0;
      if (scrollProgressRef.current) {
        scrollProgressRef.current.style.transform = `scaleX(${pct})`;
      }
      if (!prefersReduced) {
        parallaxBeans.forEach((el) => {
          const speed = parseFloat(el.dataset.scrollParallax || '0.12');
          const dy = y * speed;
          el.style.transform = `translate3d(0, ${dy.toFixed(1)}px, 0) rotate(${(dy * 0.04).toFixed(1)}deg)`;
        });
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Mouse-driven floating stage parallax
  useEffect(() => {
    const stage = heroStageRef.current;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!stage || prefersReduced) return;

    const floatEls = Array.from(stage.querySelectorAll('[data-depth]'));
    let tx = 0, ty = 0, cx = 0, cy = 0, raf = null;

    const tick = () => {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      floatEls.forEach((el) => {
        const d = parseFloat(el.dataset.depth || '0.5');
        const mx = cx * 22 * d;
        const my = cy * 18 * d;
        if (el.classList.contains('float-main-coffee')) {
          el.style.transform = `translate(calc(-50% + ${mx.toFixed(1)}px), calc(-50% + ${my.toFixed(1)}px))`;
        } else {
          el.style.transform = `translate3d(${mx.toFixed(1)}px, ${my.toFixed(1)}px, 0)`;
        }
      });
      if (Math.abs(tx - cx) > 0.001 || Math.abs(ty - cy) > 0.001) {
        raf = requestAnimationFrame(tick);
      } else {
        raf = null;
      }
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };
    const onMove = (e) => {
      const r = stage.getBoundingClientRect();
      tx = (e.clientX - r.left) / r.width - 0.5;
      ty = (e.clientY - r.top) / r.height - 0.5;
      kick();
    };
    const onLeave = () => { tx = 0; ty = 0; kick(); };

    stage.addEventListener('pointermove', onMove);
    stage.addEventListener('pointerleave', onLeave);
    return () => {
      stage.removeEventListener('pointermove', onMove);
      stage.removeEventListener('pointerleave', onLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // Scroll reveal observer
  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]');
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-revealed'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-revealed');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [categories.length]);

  // Sliding pill indicators alignment
  useEffect(() => {
    const align = () => {
      const mActive = moodTabsRef.current?.querySelector('.mood-tab.is-active');
      const cActive = catTabsRef.current?.querySelector('.cat-tab.is-active');
      const sActive = sizeToggleRef.current?.querySelector('.size-btn.is-active');
      moveSlidingIndicator(moodTabsRef.current, moodIndRef.current, mActive);
      moveSlidingIndicator(catTabsRef.current, catIndRef.current, cActive);
      moveSlidingIndicator(sizeToggleRef.current, sizeIndRef.current, sActive);
    };
    requestAnimationFrame(align);
    window.addEventListener('resize', align);
    return () => window.removeEventListener('resize', align);
  }, [activeCoffeeId, activeCategory, pizzaSize, categories.length]);

  const activeCoffee = COFFEE_SPOTS.find((c) => c.id === activeCoffeeId) || COFFEE_SPOTS[0];

  const switchCoffee = (id) => {
    if (id === activeCoffeeId) return;
    setCoffeeSwitching(true);
    setTimeout(() => {
      setActiveCoffeeId(id);
      setCoffeeSwitching(false);
    }, 150);
  };

  const addCoffeeToOrder = (spot) => {
    const found = menuItems.find((m) => m.name.toLowerCase() === spot.dbName.toLowerCase());
    if (found) {
      addItem(found, { qty: 1 });
      addToast(`Added ${found.name} to your order`);
    } else {
      addItem({ id: 9999, name: spot.name, price: spot.price, image_url: spot.image, category_slug: 'hot-coffee' }, { qty: 1 });
      addToast(`Added ${spot.name} to your order`);
    }
  };

  const combos = useMemo(
    () => menuItems.filter((m) => m.category_slug === 'combos'),
    [menuItems]
  );

  // Organize full interactive menu matching dino-hub- layout
  const menuTabs = useMemo(
    () => [{ slug: 'all', name: 'All Menu' }, ...categories.filter((c) => c.slug !== 'combos')],
    [categories]
  );

  const groupedMenu = useMemo(() => {
    const q = search.trim().toLowerCase();
    const match = (it) => {
      if (!q) return true;
      return `${it.name} ${it.description} ${it.subcategory} ${it.category_slug}`.toLowerCase().includes(q);
    };

    const groups = [];
    const targetCats =
      activeCategory === 'all'
        ? categories.filter((c) => c.slug !== 'combos')
        : categories.filter((c) => c.slug === activeCategory);

    targetCats.forEach((cat) => {
      const catItems = menuItems.filter((it) => it.category_slug === cat.slug && match(it));
      if (catItems.length === 0) return;

      if (cat.slug === 'pizza') {
        const subMap = new Map();
        catItems.forEach((it) => {
          const k = it.subcategory || 'Pizzas';
          if (!subMap.has(k)) subMap.set(k, []);
          subMap.get(k).push(it);
        });
        subMap.forEach((subItems, subName) => {
          const sample = subItems[0];
          const priceLine =
            sample?.variants?.length === 3
              ? `R ₹${sample.variants[0].price} · M ₹${sample.variants[1].price} · L ₹${sample.variants[2].price}`
              : '';
          groups.push({ key: `pizza-${subName}`, title: `${subName} Pizza`, sub: `${subItems.length} items`, priceLine, items: subItems, isPizza: true });
        });
      } else {
        groups.push({ key: cat.slug, title: cat.name, sub: `${catItems.length} ${catItems.length === 1 ? 'item' : 'items'}`, priceLine: '', items: catItems, isPizza: false });
      }
    });
    return groups;
  }, [categories, menuItems, activeCategory, search]);

  const handleAddMenuItem = (item) => {
    if (!item.is_available) return;
    if (item.variants && item.variants.length > 0) {
      const v = item.variants.find((x) => x.label === pizzaSize) || item.variants[0];
      addItem(item, { variant: v, qty: 1 });
      addToast(`Added ${item.name} (${v.label}) to your order`);
    } else {
      addItem(item, { qty: 1 });
      addToast(`Added ${item.name} to your order`);
    }
  };

  const copyPhone = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      addToast(`Copied ${text}`);
    } catch {
      addToast(`Call ${text}`);
    }
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!newReview.customer_name.trim() || !newReview.comment.trim()) {
      addToast('Please enter your name and feedback.', 'error');
      return;
    }
    setSubmittingReview(true);
    try {
      const res = await api('/reviews', { method: 'POST', body: newReview });
      setReviews((prev) => [res.review, ...prev]);
      setReviewStats((s) => ({
        total: s.total + 1,
        avg_rating: Number((((s.avg_rating * s.total) + newReview.rating) / (s.total + 1)).toFixed(1)),
      }));
      setNewReview({ customer_name: '', rating: 5, comment: '', favorite_item: '' });
      addToast('Thank you for rating Dine-O-Hub!');
    } catch (err) {
      addToast(err.message, 'error');
    } finally {
      setSubmittingReview(false);
    }
  };

  const cafe = settings || {};
  const showPizzaToggle = activeCategory === 'all' || activeCategory === 'pizza';

  return (
    <div>
      {/* Scroll Progress Indicator */}
      <div className="scroll-progress" ref={scrollProgressRef} aria-hidden="true" />

      {/* ==================== HERO SECTION ==================== */}
      <section className="hero" id="home">
        <div className="hero-glow hero-glow--one" aria-hidden="true" />
        <div className="hero-glow hero-glow--two" aria-hidden="true" />

        <img src="/assets/coffee-beans.png" alt="" className="ambient-bean ambient-bean--hero-l" data-scroll-parallax="0.18" aria-hidden="true" />
        <img src="/assets/coffee-beans.png" alt="" className="ambient-bean ambient-bean--hero-b" data-scroll-parallax="-0.14" aria-hidden="true" />

        <div className="dino-container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow eyebrow--warm">Opp. Yadavindra College · Free Delivery</span>
            <h1 className="hero-title">
              Warm pours &amp; fresh bites, crafted for <em>your table.</em>
            </h1>
            <p className="hero-desc">
              Welcome to <strong>{cafe.cafe_name || 'Dine-O-Hub'}</strong> — <em>{cafe.tagline || 'Food That Gets You'}</em>. Start with our silky Cold Coffee, rich Hot Coffee, or bold Black Coffee, paired with freshly baked veg pizzas, crispy burgers, loaded pasta, shakes, and college-friendly combos in Talwandi Sabo.
            </p>
            <div className="hero-ctas">
              <a href="#menu" className="btn btn-primary">
                <span>Explore Full Menu</span>
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>
              </a>
              <a href="#combos" className="btn btn-outline">View Combos from ₹91</a>
            </div>
            <div className="hero-highlights">
              <div className="hero-stat">
                <strong>100% Veg</strong>
                <span>Freshly prepared</span>
              </div>
              <div className="hero-stat">
                <strong>20 Mins</strong>
                <span>Made to order</span>
              </div>
              <div className="hero-stat">
                <strong>11 AM – 10 PM</strong>
                <span>Free delivery</span>
              </div>
            </div>
          </div>

          {/* Interactive Floating Coffee & Food Stage */}
          <div className="hero-stage" ref={heroStageRef} aria-label="Featured coffee, pizza, and burger visuals">
            <div className="stage-ring" aria-hidden="true" />
            <div className="stage-ring stage-ring--inner" aria-hidden="true" />

            <div className="float-item float-beans-top" data-depth="0.9">
              <div className="float-item-inner">
                <img src="/assets/coffee-beans.png" alt="" aria-hidden="true" />
              </div>
            </div>

            <div className="float-item float-main-coffee" data-depth="0.45">
              <div className="float-item-inner">
                <div className="steam-wrap" aria-hidden="true">
                  <span className="steam-wisp" />
                  <span className="steam-wisp" />
                  <span className="steam-wisp" />
                </div>
                <img src="/assets/hero-coffee.jpg" alt="Freshly poured Dine-O-Hub latte coffee" className="blend-multiply" />
              </div>
            </div>

            <div className="float-item float-cold-coffee" data-depth="1.15">
              <div className="float-item-inner">
                <img src="/assets/cold-coffee.jpg" alt="Tall frosted glass of creamy iced Cold Coffee" className="blend-multiply" />
              </div>
            </div>

            <div className="float-item float-pizza" data-depth="0.85">
              <div className="float-item-inner">
                <img src="/assets/veg-pizza.jpg" alt="Artisanal vegetarian paneer pizza" className="blend-multiply" />
              </div>
            </div>

            <div className="float-item float-burger" data-depth="1.05">
              <div className="float-item-inner">
                <img src="/assets/gourmet-burger.jpg" alt="Crispy golden veg burger with melted cheddar" className="blend-multiply" />
              </div>
            </div>

            <div className="float-chip float-chip--delivery" data-depth="1.25">
              <span>Free Delivery</span>
              <strong>BTI.</strong>
            </div>
            <div className="float-chip float-chip--coffee" data-depth="1.1">
              <span>Hot · Cold · Black</span>
              <strong>₹30+</strong>
            </div>
            <div className="float-chip float-chip--pizza" data-depth="0.95">
              <span>Veg Pizzas</span>
              <strong>from ₹109</strong>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== MARQUEE TICKER RIBBON ==================== */}
      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">
          {[...Array(2)].map((_, loop) => (
            <React.Fragment key={loop}>
              <span className="ticker-item"><span className="ticker-dot" />Freshly Brewed Coffee</span>
              <span className="ticker-item"><span className="ticker-dot" />Food That Gets You</span>
              <span className="ticker-item"><span className="ticker-dot" />100% Vegetarian Kitchen</span>
              <span className="ticker-item"><span className="ticker-dot" />Signature Paneer Pizzas</span>
              <span className="ticker-item"><span className="ticker-dot" />Value Combos from ₹91</span>
              <span className="ticker-item"><span className="ticker-dot" />Live Table QR Ordering</span>
              <span className="ticker-item"><span className="ticker-dot" />Free Local Delivery</span>
              <span className="ticker-item"><span className="ticker-dot" />Open 11 AM – 10 PM</span>
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* ==================== COFFEE SPOTLIGHT SECTION ==================== */}
      <section className="coffee-section" id="coffee">
        <div className="dino-container coffee-grid">
          <div className="coffee-visual-card" data-reveal>
            <div className="coffee-visual-halo" aria-hidden="true" />
            <span className="coffee-badge-float">{activeCoffee.badge}</span>
            <img
              src={activeCoffee.image}
              alt={`Dine-O-Hub ${activeCoffee.name}`}
              className={`coffee-spotlight-img blend-multiply ${coffeeSwitching ? 'is-switching' : ''}`}
            />
            <span className="coffee-price-float">₹{activeCoffee.price}</span>
          </div>

          <div data-reveal>
            <span className="eyebrow">Coffee First</span>
            <h2 className="section-heading">Every great hangout begins with <em>good coffee.</em></h2>
            <p className="section-lead">
              Whether you’re cooling down after lectures or lingering over a pizza table with friends, choose the pour that fits your mood.
            </p>

            <div className="mood-tabs" ref={moodTabsRef} role="tablist" aria-label="Choose your coffee mood">
              <span className="mood-indicator" ref={moodIndRef} aria-hidden="true" />
              {COFFEE_SPOTS.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  role="tab"
                  aria-selected={activeCoffeeId === c.id}
                  onClick={() => switchCoffee(c.id)}
                  className={`mood-tab ${activeCoffeeId === c.id ? 'is-active' : ''}`}
                >
                  {c.mood}
                </button>
              ))}
            </div>

            <div className={`coffee-detail-card ${coffeeSwitching ? 'is-switching' : ''}`}>
              <div className="coffee-detail-head">
                <h3 className="coffee-detail-title">{activeCoffee.name}</h3>
                <button className="add-btn" type="button" onClick={() => addCoffeeToOrder(activeCoffee)}>
                  + Add to Order
                </button>
              </div>
              <p className="coffee-detail-tagline">{activeCoffee.tagline}</p>
              <p style={{ margin: 0, color: 'var(--ink-soft)', fontSize: '0.96rem' }}>{activeCoffee.description}</p>
              <div className="coffee-pairing">{activeCoffee.pairing}</div>
            </div>

            <div className="coffee-mini-row">
              {COFFEE_SPOTS.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => switchCoffee(c.id)}
                  className={`coffee-mini-card ${activeCoffeeId === c.id ? 'is-active' : ''}`}
                >
                  <strong>{c.name}</strong>
                  <span>₹{c.price}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== INTERACTIVE FULL MENU ==================== */}
      <section className="menu-section" id="menu">
        <div className="dino-container">
          <div className="section-header-center" data-reveal>
            <span className="eyebrow eyebrow--warm">Full Café Menu</span>
            <h2 className="section-heading">Freshly made, straight from our <em>kitchen.</em></h2>
            <p className="section-lead">
              Every pizza, burger, sandwich, wrap, pasta, Maggi bowl, side, coffee, shake, and mocktail from our printed café menu—synced live with our kitchen order system.
            </p>
          </div>

          <div className="menu-controls" data-reveal>
            <div className="menu-toolbar">
              <div className="search-wrap">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
                <label htmlFor="homeMenuSearch" className="sr-only">Search menu items</label>
                <input
                  id="homeMenuSearch"
                  type="text"
                  className="search-input"
                  placeholder="Search paneer, oreo, cold coffee, peri peri..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
                {search && (
                  <button type="button" className="search-clear is-visible" onClick={() => setSearch('')} aria-label="Clear search">
                    &times;
                  </button>
                )}
              </div>

              <div className="size-toggle-wrap" style={{ opacity: showPizzaToggle ? 1 : 0.4, pointerEvents: showPizzaToggle ? 'auto' : 'none' }}>
                <span className="size-label">Pizza Size:</span>
                <div className="size-toggle" ref={sizeToggleRef} role="group" aria-label="Select pizza size">
                  <span className="size-indicator" ref={sizeIndRef} aria-hidden="true" />
                  {['Regular', 'Medium', 'Large'].map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setPizzaSize(sz)}
                      className={`size-btn ${pizzaSize === sz ? 'is-active' : ''}`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="category-tabs-shell">
              <div className="category-tabs" ref={catTabsRef} role="tablist" aria-label="Menu categories">
                <span className="cat-indicator" ref={catIndRef} aria-hidden="true" />
                {menuTabs.map((cat) => (
                  <button
                    key={cat.slug}
                    type="button"
                    role="tab"
                    aria-selected={activeCategory === cat.slug}
                    onClick={() => setActiveCategory(cat.slug)}
                    className={`cat-tab ${activeCategory === cat.slug ? 'is-active' : ''}`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {groupedMenu.length === 0 ? (
            <div className="menu-empty">
              <p style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--ink)', marginBottom: '0.4rem' }}>
                {menuItems.length === 0 ? 'Loading fresh menu...' : `No dishes matched “${search}”`}
              </p>
              {search && (
                <button type="button" className="btn btn-outline btn-sm" onClick={() => { setSearch(''); setActiveCategory('all'); }}>
                  Show Full Menu
                </button>
              )}
            </div>
          ) : (
            groupedMenu.map((group) => (
              <div key={group.key} className="menu-group">
                {group.key === 'pizza-Simple Veg.' && (
                  <div className="pizza-addons-bar">
                    <strong>Pizza Add-ons ({SIZE_LABEL[pizzaSize]}):</strong>
                    <span className="addon-chip">Extra Cheese <span>+₹{pizzaSize === 'Regular' ? 40 : pizzaSize === 'Medium' ? 60 : 80}</span></span>
                    <span className="addon-chip">Extra Topping <span>+₹{pizzaSize === 'Regular' ? 30 : pizzaSize === 'Medium' ? 40 : 50}</span></span>
                  </div>
                )}
                <div className="menu-group-header">
                  <div>
                    <h3 className="menu-group-title">{group.title}</h3>
                    <span className="menu-group-sub">{group.sub}</span>
                  </div>
                  {group.priceLine && <span className="menu-group-price">{group.priceLine}</span>}
                </div>

                <div className="menu-grid">
                  {group.items.map((item) => {
                    const variant = item.variants?.find((v) => v.label === pizzaSize) || null;
                    const price = variant ? variant.price : item.price;
                    return (
                      <article key={item.id} className="menu-card" style={{ opacity: item.is_available ? 1 : 0.55 }}>
                        <div>
                          <div className="menu-card-meta">
                            <span className="veg-dot" title="100% Vegetarian" />
                            {item.is_bestseller && <span className="pill-tag">Popular</span>}
                            {!item.is_available && <span className="pill-tag pill-tag--spicy">Sold Out</span>}
                            {item.subcategory && group.isPizza && <span className="pill-tag pill-tag--cat">{item.subcategory}</span>}
                          </div>
                          <h4 className="menu-card-name">{item.name}</h4>
                          {item.description && <p className="menu-card-desc">{item.description}</p>}
                        </div>
                        <div className="menu-card-foot">
                          <span className="price-tag">
                            {formatINR(price)}
                            {variant && <small>{variant.label}</small>}
                          </span>
                          <button
                            type="button"
                            disabled={!item.is_available}
                            onClick={() => handleAddMenuItem(item)}
                            className="add-btn"
                          >
                            {item.is_available ? '+ Add' : 'Sold Out'}
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            ))
          )}

          <div className="text-center mt-8">
            <Link to="/menu" className="btn btn-outline">
              Open Photo Grid Menu &amp; Customize Toppings →
            </Link>
          </div>
        </div>
      </section>

      {/* ==================== COMBO OFFERS (ESPRESSO BAND) ==================== */}
      <section className="combos-section" id="combos">
        <div className="combos-glow" aria-hidden="true" />
        <div className="dino-container">
          <div className="section-header-center" data-reveal>
            <span className="eyebrow eyebrow--dark">Combo Offers</span>
            <h2 className="section-heading">More flavour, built for <em>sharing.</em></h2>
            <p className="section-lead">
              Hungry solo, studying with a friend, or ordering for the whole hostel squad? Grab our value combos with free delivery across Talwandi Sabo.
            </p>
          </div>

          <div className="combos-grid" data-reveal>
            {combos.map((combo, idx) => (
              <article key={combo.id} className={`combo-card ${idx === 1 ? 'is-popular' : ''}`}>
                <div>
                  <span className="combo-badge">{idx === 0 ? 'Value Pick' : idx === 1 ? 'Most Popular' : idx === 2 ? 'Shareable' : 'Group Favourite'}</span>
                  <h3 className="combo-title">{combo.name}</h3>
                  <p className="combo-serves">{idx === 0 ? 'For 1' : idx === 1 ? 'For 2' : idx === 2 ? 'For 3–4' : 'For 5–6'}</p>
                  <p className="combo-items">{combo.description}</p>
                </div>
                <div className="combo-foot">
                  <span className="combo-price">{formatINR(combo.price)}/-</span>
                  <button
                    type="button"
                    className="btn btn-cream btn-sm"
                    onClick={() => {
                      addItem(combo, { qty: 1 });
                      addToast(`Added ${combo.name} to your order`);
                    }}
                  >
                    + Add Combo
                  </button>
                </div>
              </article>
            ))}
          </div>

          <div className="delivery-ribbon" data-reveal>
            <p><strong>Free Delivery</strong> · Order directly online or call for combo customization.</p>
            <div className="delivery-phones">
              <a href={`tel:+91${(cafe.phone_primary || '7717552505').replace(/\D/g, '')}`} className="btn btn-cream btn-sm">Call {cafe.phone_primary || '77175-52505'}</a>
              <a href={`tel:+91${(cafe.phone_secondary || '6239952505').replace(/\D/g, '')}`} className="btn btn-cream btn-sm">Call {cafe.phone_secondary || '62399-52505'}</a>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== STORY, GALLERY & HOUSE NOTES ==================== */}
      <section className="story-section" id="story">
        <div className="dino-container story-grid">
          <div className="gallery-collage" data-reveal>
            <figure className="gallery-card gallery-card--tall" style={{ margin: 0 }}>
              <img src="/assets/hero-coffee.jpg" alt="Freshly poured Dine-O-Hub latte art coffee" style={{ background: 'var(--bg-cream)' }} />
              <figcaption className="gallery-caption">Fresh Pours · Hot &amp; Black Coffee</figcaption>
            </figure>
            <figure className="gallery-card gallery-card--short" style={{ margin: 0 }}>
              <img src="/assets/veg-pizza.jpg" alt="Loaded paneer and jalapeno veg pizza" style={{ background: 'var(--bg-cream)' }} />
              <figcaption className="gallery-caption">Paneer &amp; Zesty Pizzas</figcaption>
            </figure>
            <figure className="gallery-card gallery-card--short" style={{ margin: 0 }}>
              <img src="/assets/gourmet-burger.jpg" alt="Crispy golden burger with cheese" style={{ background: 'var(--bg-cream)' }} />
              <figcaption className="gallery-caption">Crispy Burgers &amp; Cold Coffee</figcaption>
            </figure>
          </div>

          <div data-reveal>
            <span className="eyebrow">Good To Know</span>
            <h2 className="section-heading">Made fresh upon order, served with <em>warmth.</em></h2>
            <p className="section-lead">
              Right across from Yadavindra College on Rama Road, Dine-O-Hub is designed for easy conversations, comforting vegetarian food, and unhurried coffee breaks—now paired with live table QR ordering and UPI billing.
            </p>
            <ul className="notes-list">
              {HOUSE_NOTES.map((note, idx) => (
                <li key={idx}>
                  <span className="note-num">{idx + 1}</span>
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ==================== GUEST REVIEWS (MATCHING EDITORIAL STYLE) ==================== */}
      <section className="menu-section" id="reviews" style={{ paddingTop: '4.5rem', paddingBottom: '2.5rem' }}>
        <div className="dino-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7">
              <span className="eyebrow">Loved by Talwandi Sabo</span>
              <h2 className="section-heading">Guest stories · <em>{reviewStats.avg_rating}/5</em></h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
                {reviews.slice(0, 4).map((r) => (
                  <div key={r.id} className="coffee-detail-card">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <strong style={{ fontSize: '0.94rem' }}>{r.customer_name}</strong>
                      <div className="flex gap-0.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} className={`h-3.5 w-3.5 ${i < r.rating ? 'fill-[#c47b38] text-[#c47b38]' : 'opacity-25'}`} />
                        ))}
                      </div>
                    </div>
                    <p style={{ fontSize: '0.88rem', color: 'var(--ink-soft)', margin: 0 }}>“{r.comment}”</p>
                    {r.favorite_item && (
                      <p style={{ fontSize: '0.76rem', color: 'var(--caramel-deep)', fontWeight: 700, marginTop: '0.55rem', marginBottom: 0 }}>
                        Favourite: {r.favorite_item}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 coffee-detail-card" style={{ padding: '1.8rem' }}>
              <h3 className="coffee-detail-title" style={{ fontSize: '1.5rem' }}>Share Your Experience</h3>
              <p style={{ fontSize: '0.86rem', color: 'var(--ink-muted)', marginTop: '0.25rem' }}>
                Rate your coffee, pizza, or table QR experience.
              </p>
              <form onSubmit={handleReviewSubmit} className="mt-4 space-y-3">
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button key={star} type="button" onClick={() => setNewReview((v) => ({ ...v, rating: star }))} className="bg-transparent border-0 p-1 cursor-pointer">
                      <Star className={`h-5 w-5 ${star <= newReview.rating ? 'fill-[#c47b38] text-[#c47b38]' : 'opacity-30'}`} />
                    </button>
                  ))}
                </div>
                <input
                  type="text"
                  placeholder="Your Name"
                  value={newReview.customer_name}
                  onChange={(e) => setNewReview((v) => ({ ...v, customer_name: e.target.value }))}
                  className="search-input"
                  style={{ paddingLeft: '1.1rem', borderRadius: '14px' }}
                />
                <input
                  type="text"
                  placeholder="Favourite item (e.g. Cold Coffee)"
                  value={newReview.favorite_item}
                  onChange={(e) => setNewReview((v) => ({ ...v, favorite_item: e.target.value }))}
                  className="search-input"
                  style={{ paddingLeft: '1.1rem', borderRadius: '14px' }}
                />
                <textarea
                  rows={3}
                  placeholder="Tell us what you loved..."
                  value={newReview.comment}
                  onChange={(e) => setNewReview((v) => ({ ...v, comment: e.target.value }))}
                  className="search-input"
                  style={{ paddingLeft: '1.1rem', borderRadius: '14px' }}
                />
                <button type="submit" disabled={submittingReview} className="btn btn-primary w-full">
                  <Send className="h-4 w-4" />
                  {submittingReview ? 'Posting...' : 'Submit Review'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== VISIT & CONTACT ==================== */}
      <section className="visit-section" id="visit">
        <div className="dino-container visit-grid">
          <div className="visit-card" data-reveal>
            <div>
              <span className="eyebrow eyebrow--warm">Find Us</span>
              <h2 className="section-heading" style={{ fontSize: 'clamp(1.85rem, 3vw, 2.5rem)' }}>
                Drop in or order straight to your door.
              </h2>

              <div className="info-rows" style={{ marginTop: '1.5rem' }}>
                <div className="info-row">
                  <div className="info-icon" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg>
                  </div>
                  <div>
                    <h4>Location</h4>
                    <p>{cafe.address || 'Opp. Yadavindra College, Rama Road, Talwandi Sabo (BTI.)'}</p>
                  </div>
                </div>

                <div className="info-row">
                  <div className="info-icon" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
                  </div>
                  <div>
                    <h4>Opening Hours</h4>
                    <p>Daily · {cafe.timings || '11:00 AM – 10:00 PM'}</p>
                  </div>
                </div>

                <div className="info-row">
                  <div className="info-icon" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
                  </div>
                  <div>
                    <h4>Call / Free Delivery</h4>
                    <div className="phone-list">
                      <button type="button" className="phone-chip" onClick={() => copyPhone(cafe.phone_primary || '77175-52505')}>{cafe.phone_primary || '77175-52505'}</button>
                      <button type="button" className="phone-chip" onClick={() => copyPhone(cafe.phone_secondary || '62399-52505')}>{cafe.phone_secondary || '62399-52505'}</button>
                    </div>
                  </div>
                </div>

                <div className="info-row">
                  <div className="info-icon" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></svg>
                  </div>
                  <div>
                    <h4>Follow Us on Instagram</h4>
                    <a href={`https://www.instagram.com/${cafe.instagram || 'dine.o.hub'}/`} target="_blank" rel="noopener noreferrer">
                      @{cafe.instagram || 'dine.o.hub'}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              <a href={`tel:+91${(cafe.phone_primary || '7717552505').replace(/\D/g, '')}`} className="btn btn-primary">Call to Order</a>
              <a href={`https://www.instagram.com/${cafe.instagram || 'dine.o.hub'}/`} target="_blank" rel="noopener noreferrer" className="btn btn-outline">Open Instagram</a>
            </div>
          </div>

          <div className="party-card" data-reveal>
            <div>
              <span className="eyebrow eyebrow--dark">Groups &amp; Events</span>
              <h3>Planning a birthday, hangout, or party order?</h3>
              <p>
                We welcome group bookings, campus celebrations, and bulk party orders—with fresh hot pizzas, wraps, burgers, shakes, and cold coffee ready right on time.
              </p>
              <div className="party-perks">
                <span className="party-perk">Group Bookings</span>
                <span className="party-perk">Live QR Billing</span>
                <span className="party-perk">Party Boxes</span>
                <span className="party-perk">Free Delivery</span>
              </div>
            </div>

            <div style={{ position: 'relative', zIndex: 2, display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              <a href={`tel:+91${(cafe.phone_secondary || '6239952505').replace(/\D/g, '')}`} className="btn btn-cream">Book on {cafe.phone_secondary || '62399-52505'}</a>
              <button
                type="button"
                onClick={() => setIsOpen(true)}
                className="btn btn-outline"
                style={{ background: 'rgba(255,255,255,0.12)', color: '#fff', borderColor: 'rgba(255,255,255,0.28)' }}
              >
                Review My Order List
              </button>
            </div>
            <img src="/assets/cold-coffee.jpg" alt="" className="party-floating-cup blend-multiply" aria-hidden="true" />
          </div>
        </div>
      </section>
    </div>
  );
}
