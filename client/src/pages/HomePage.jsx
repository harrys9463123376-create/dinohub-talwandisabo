import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight, Sparkles, Coffee, Clock, MapPin, Phone, Truck,
  QrCode, Star, ChefHat, Flame, Send, Instagram
} from 'lucide-react';
import FloatingFoods from '../components/FloatingFoods';
import MenuItemCard from '../components/MenuItemCard';
import { api, formatINR } from '../lib/api';
import { useToast } from '../components/Toast';

export default function HomePage({ settings }) {
  const [categories, setCategories] = useState([]);
  const [bestsellers, setBestsellers] = useState([]);
  const [combos, setCombos] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [reviewStats, setReviewStats] = useState({ total: 0, avg_rating: 4.9 });
  const [newReview, setNewReview] = useState({ customer_name: '', rating: 5, comment: '', favorite_item: '' });
  const [submittingReview, setSubmittingReview] = useState(false);

  const navigate = useNavigate();
  const { addToast } = useToast();

  useEffect(() => {
    Promise.all([
      api('/menu/categories'),
      api('/menu?bestseller=1'),
      api('/menu?category=combos'),
      api('/reviews'),
    ])
      .then(([catRes, bestRes, comboRes, revRes]) => {
        setCategories(catRes.categories || []);
        setBestsellers((bestRes.items || []).filter((i) => i.category_slug !== 'combos').slice(0, 8));
        setCombos(comboRes.items || []);
        setReviews(revRes.reviews || []);
        setReviewStats(revRes.stats || { total: 0, avg_rating: 4.9 });
      })
      .catch(() => {});
  }, []);

  const handleFloatingClick = (food) => {
    if (food.id.includes('cup') || food.id.includes('beans')) {
      navigate('/menu?category=hot-coffee');
    } else if (food.id.includes('pizza')) {
      navigate('/menu?category=pizza');
    } else if (food.id.includes('shake')) {
      navigate('/menu?category=shakes');
    } else if (food.id.includes('donut')) {
      navigate('/menu?category=desserts');
    } else {
      navigate('/menu');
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

  return (
    <div className="overflow-x-hidden">
      {/* ==================== HERO SECTION ==================== */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-[#140c08] text-[#f8f1e6]">
        {/* Background Photo */}
        <img
          src="/images/hero-cafe.jpg"
          alt="Dine-O-Hub Premium Café Atmosphere"
          className="absolute inset-0 h-full w-full object-cover opacity-50 scale-[1.03]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#140c08]/85 via-[#1a100b]/55 to-[#140c08]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#140c08]/80 via-transparent to-[#140c08]/80" />

        {/* Interactive Floating Café Foods */}
        <FloatingFoods onSelect={handleFloatingClick} />

        {/* Hero Copy */}
        <div className="relative z-20 mx-auto max-w-4xl px-4 py-24 text-center sm:px-6 lg:px-8 animate-fade-in-up">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#d4a44d]/45 bg-[#261710]/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#ecc97b] backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-[#d4a44d]" />
            {cafe.tagline || 'Food That Gets You'} · Talwandi Sabo
          </div>

          <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold leading-[1.08] tracking-tight drop-shadow-2xl">
            Brewed to <span className="gold-gradient-text italic">Perfection,</span>
            <br />
            Crafted for Every Craving.
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-sm sm:text-lg leading-relaxed text-[#e9dcc8]/85">
            Welcome to <strong>{cafe.cafe_name || 'Dine-O-Hub'}</strong> — savor steaming hot coffee, velvety cold coffee,
            hand-stretched paneer pizzas, crispy burgers, thick shakes &amp; warm choco lava with instant QR table ordering.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 rounded-full btn-gold px-7 py-3.5 text-sm sm:text-base shadow-xl animate-pulse-gold"
            >
              Explore Full Menu <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/menu?category=combos"
              className="inline-flex items-center gap-2 rounded-full border border-[#d4a44d]/50 bg-[#261710]/70 px-7 py-3.5 text-sm sm:text-base font-semibold text-[#f8f1e6] backdrop-blur-md hover:border-[#ecc97b] hover:bg-[#3b2316]/80 transition"
            >
              <Flame className="h-4 w-4 text-[#d4a44d]" /> Combos from ₹91
            </Link>
          </div>

          {/* Quick Trust Highlights */}
          <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-3xl mx-auto">
            {[
              { icon: Coffee, label: 'Freshly Brewed', sub: 'Made on order' },
              { icon: Truck, label: 'Free Delivery', sub: 'Fast local drop' },
              { icon: QrCode, label: 'Table QR Order', sub: 'Live kitchen sync' },
              { icon: Star, label: `${reviewStats.avg_rating} / 5 Rating`, sub: `${reviewStats.total}+ happy guests` },
            ].map(({ icon: Icon, label, sub }) => (
              <div
                key={label}
                className="rounded-2xl border border-[#d4a44d]/20 bg-[#261710]/65 px-3 py-3 backdrop-blur-md"
              >
                <Icon className="mx-auto h-5 w-5 text-[#d4a44d] mb-1" />
                <p className="text-xs font-bold text-[#f8f1e6]">{label}</p>
                <p className="text-[10px] text-[#e9dcc8]/65">{sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== COMBO OFFERS SPOTLIGHT ==================== */}
      {combos.length > 0 && (
        <section className="relative py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#b88a63] dark:text-[#d4a44d]">
                Unbeatable Value
              </p>
              <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-[#261710] dark:text-[#f8f1e6]">
                Signature Combo Offers
              </h2>
            </div>
            <Link
              to="/menu?category=combos"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#7c4d32] dark:text-[#ecc97b] hover:underline"
            >
              View All Combos <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {combos.map((combo) => (
              <div
                key={combo.id}
                onClick={() => navigate('/menu?category=combos')}
                className="group cursor-pointer relative overflow-hidden rounded-3xl border border-[#d4a44d]/35 bg-gradient-to-br from-[#261710] to-[#3b2316] p-5 text-[#f8f1e6] shadow-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_24px_45px_-16px_rgba(212,164,77,0.45)]"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="rounded-full bg-[#d4a44d]/20 border border-[#d4a44d]/40 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#ecc97b]">
                    Combo Deal
                  </span>
                  <span className="font-display text-2xl font-extrabold gold-gradient-text">
                    {formatINR(combo.price)}
                  </span>
                </div>
                <img
                  src={combo.image_url}
                  alt={combo.name}
                  className="h-36 w-full rounded-2xl object-cover mb-4 transition-transform duration-500 group-hover:scale-105"
                />
                <h3 className="font-display text-xl font-bold">{combo.name}</h3>
                <p className="mt-1.5 text-xs text-[#e9dcc8]/80 leading-relaxed">{combo.description}</p>
                <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#ecc97b]">
                  Order Combo <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ==================== BROWSE CATEGORIES ==================== */}
      <section className="py-16 bg-[#f1e6d6]/70 dark:bg-[#1a100b]/80 border-y border-[#b88a63]/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#b88a63] dark:text-[#d4a44d]">
              Curated Café Kitchen
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#261710] dark:text-[#f8f1e6]">
              Explore Every Category
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {categories.map((cat) => (
              <Link
                key={cat.slug}
                to={`/menu?category=${cat.slug}`}
                className="group flex flex-col items-center rounded-3xl border border-[#b88a63]/25 bg-[#fffaf2] dark:bg-[#261710] p-4 text-center transition-all duration-300 hover:-translate-y-1.5 hover:border-[#d4a44d]/60 hover:shadow-xl"
              >
                <div className="mb-3 h-20 w-20 overflow-hidden rounded-full border-2 border-[#d4a44d]/40 shadow-md transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3">
                  <img
                    src={cat.image_url}
                    alt={cat.name}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <h3 className="font-display text-sm sm:text-base font-bold text-[#261710] dark:text-[#f8f1e6]">
                  {cat.name}
                </h3>
                <span className="mt-1 text-[11px] text-[#7c4d32] dark:text-[#d4a44d]">
                  {cat.item_count} items
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== BESTSELLERS ==================== */}
      <section className="py-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#b88a63] dark:text-[#d4a44d]">
              Guest Favorites
            </p>
            <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-[#261710] dark:text-[#f8f1e6]">
              Most Loved Picks
            </h2>
          </div>
          <Link
            to="/menu"
            className="inline-flex items-center gap-1.5 rounded-full btn-gold px-5 py-2.5 text-xs sm:text-sm"
          >
            Full Digital Menu <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {bestsellers.map((item) => (
            <MenuItemCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      {/* ==================== HOW QR ORDERING WORKS ==================== */}
      <section className="py-16 bg-gradient-to-br from-[#261710] via-[#1f120c] to-[#140c08] text-[#f8f1e6] border-y border-[#d4a44d]/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#d4a44d]">
              Smart Café Experience
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold">
              Scan, Sip &amp; Track Live
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: QrCode,
                step: '01',
                title: 'Scan Table QR',
                desc: 'Every Dine-O-Hub table has its own unique QR code that opens our digital menu and auto-selects your table number.',
              },
              {
                icon: ChefHat,
                step: '02',
                title: 'Instant Kitchen Sync',
                desc: 'Orders chime straight into our live Kitchen Display System with your exact toppings, sizes, and special cooking notes.',
              },
              {
                icon: Sparkles,
                step: '03',
                title: 'Track & Pay via UPI',
                desc: 'Watch your order go from Preparing to Ready in real time, then pay effortlessly with an auto-generated GST bill & UPI QR.',
              },
            ].map(({ icon: Icon, step, title, desc }) => (
              <div
                key={step}
                className="relative rounded-3xl border border-[#d4a44d]/25 bg-[#2e1b12]/70 p-7 backdrop-blur transition hover:border-[#d4a44d]/60"
              >
                <span className="absolute top-5 right-6 font-display text-4xl font-bold text-[#d4a44d]/20">
                  {step}
                </span>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#d4a44d]/15 text-[#ecc97b]">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="font-display text-xl font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#e9dcc8]/75">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== REVIEWS + FEEDBACK FORM ==================== */}
      <section className="py-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Reviews list */}
          <div className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#b88a63] dark:text-[#d4a44d]">
              Loved by Talwandi Sabo
            </p>
            <div className="mt-1 flex flex-wrap items-center gap-4 mb-8">
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#261710] dark:text-[#f8f1e6]">
                Guest Stories
              </h2>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#d4a44d]/20 border border-[#d4a44d]/40 px-3.5 py-1 text-sm font-bold text-[#5c3723] dark:text-[#ecc97b]">
                <Star className="h-4 w-4 fill-[#d4a44d] text-[#d4a44d]" />
                {reviewStats.avg_rating} ({reviewStats.total} reviews)
              </span>
            </div>

            <div className="space-y-4">
              {reviews.slice(0, 4).map((r) => (
                <div
                  key={r.id}
                  className="rounded-3xl border border-[#b88a63]/25 bg-[#fffaf2] dark:bg-[#22140d] p-5 shadow-sm"
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <div>
                      <h4 className="font-bold text-sm text-[#261710] dark:text-[#f8f1e6]">
                        {r.customer_name}
                      </h4>
                      {r.favorite_item && (
                        <p className="text-[11px] text-[#b88a63] dark:text-[#d4a44d]">
                          Loved: {r.favorite_item}
                        </p>
                      )}
                    </div>
                    <div className="flex gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`h-3.5 w-3.5 ${
                            i < r.rating ? 'fill-[#d4a44d] text-[#d4a44d]' : 'text-[#b88a63]/30'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm leading-relaxed text-[#5c3723] dark:text-[#e9dcc8]/80">
                    “{r.comment}”
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Share feedback form */}
          <div className="lg:col-span-5 glass-card rounded-3xl p-6 sm:p-8 shadow-xl">
            <h3 className="font-display text-2xl font-bold text-[#261710] dark:text-[#f8f1e6]">
              Share Your Experience
            </h3>
            <p className="mt-1 text-xs text-[#7c4d32] dark:text-[#e9dcc8]/70">
              Your feedback helps us brew even better every day.
            </p>

            <form onSubmit={handleReviewSubmit} className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-bold mb-1.5">Your Rating</label>
                <div className="flex gap-1.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setNewReview((v) => ({ ...v, rating: star }))}
                      className="p-1 transition hover:scale-110 cursor-pointer"
                    >
                      <Star
                        className={`h-6 w-6 ${
                          star <= newReview.rating
                            ? 'fill-[#d4a44d] text-[#d4a44d]'
                            : 'text-[#b88a63]/40'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <input
                type="text"
                placeholder="Your Name"
                value={newReview.customer_name}
                onChange={(e) => setNewReview((v) => ({ ...v, customer_name: e.target.value }))}
                className="w-full rounded-xl border border-[#b88a63]/35 bg-[#f8f1e6] dark:bg-[#1a100b] px-3.5 py-2.5 text-sm outline-none focus:border-[#d4a44d]"
              />
              <input
                type="text"
                placeholder="Favorite item (e.g., Cold Coffee, Paneer Pizza)"
                value={newReview.favorite_item}
                onChange={(e) => setNewReview((v) => ({ ...v, favorite_item: e.target.value }))}
                className="w-full rounded-xl border border-[#b88a63]/35 bg-[#f8f1e6] dark:bg-[#1a100b] px-3.5 py-2.5 text-sm outline-none focus:border-[#d4a44d]"
              />
              <textarea
                rows={3}
                placeholder="Tell us what you loved..."
                value={newReview.comment}
                onChange={(e) => setNewReview((v) => ({ ...v, comment: e.target.value }))}
                className="w-full rounded-xl border border-[#b88a63]/35 bg-[#f8f1e6] dark:bg-[#1a100b] px-3.5 py-2.5 text-sm outline-none focus:border-[#d4a44d]"
              />
              <button
                type="submit"
                disabled={submittingReview}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full btn-gold py-3 text-sm cursor-pointer disabled:opacity-50"
              >
                <Send className="h-4 w-4" />
                {submittingReview ? 'Posting...' : 'Submit Review'}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* ==================== VISIT US BANNER ==================== */}
      <section className="pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="relative overflow-hidden rounded-[2rem] border border-[#d4a44d]/35 bg-gradient-to-r from-[#261710] via-[#3b2316] to-[#261710] p-8 sm:p-12 text-[#f8f1e6] shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#d4a44d]">
                Visit Dine-O-Hub
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold">
                Drop In For Good Vibes &amp; Great Coffee
              </h2>
              <div className="mt-6 space-y-3 text-sm text-[#e9dcc8]/85">
                <p className="flex items-start gap-2.5">
                  <MapPin className="h-5 w-5 text-[#d4a44d] shrink-0 mt-0.5" />
                  <span>{cafe.address || 'Opp. Yadavindra College, Rama Road, Talwandi Sabo (BTI.)'}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Phone className="h-5 w-5 text-[#d4a44d] shrink-0" />
                  <span>{cafe.phone_primary || '77175-52505'} &nbsp;|&nbsp; {cafe.phone_secondary || '62399-52505'}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Clock className="h-5 w-5 text-[#d4a44d] shrink-0" />
                  <span>Open Daily: {cafe.timings || '11:00 AM – 10:00 PM'}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Instagram className="h-5 w-5 text-[#d4a44d] shrink-0" />
                  <a href={`https://instagram.com/${cafe.instagram || 'dine.o.hub'}`} target="_blank" rel="noreferrer" className="hover:text-[#ecc97b] underline">
                    @{cafe.instagram || 'dine.o.hub'}
                  </a>
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 lg:justify-end">
              <Link
                to="/menu"
                className="inline-flex items-center justify-center gap-2 rounded-full btn-gold px-7 py-3.5 text-sm"
              >
                Order Online Now <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={`tel:${cafe.phone_primary || '7717552505'}`}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#d4a44d]/50 px-7 py-3.5 text-sm font-semibold hover:bg-[#d4a44d]/15 transition"
              >
                <Phone className="h-4 w-4 text-[#d4a44d]" /> Call For Party Orders
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
