import React from 'react';
import { Link } from 'react-router-dom';
import { Coffee, MapPin, Phone, Clock, Instagram, Truck } from 'lucide-react';

export default function Footer({ settings }) {
  const cafe = settings || {};
  return (
    <footer className="no-print border-t border-[#b88a63]/25 bg-[#261710] text-[#e9dcc8]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#e5bb67] to-[#9b6c27] text-[#1a100b]">
                <Coffee className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-[#f8f1e6]">
                  {cafe.cafe_name || 'Dine-O-Hub'}
                </h3>
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#d4a44d]">
                  {cafe.tagline || 'Food That Gets You'}
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-[#e9dcc8]/75">
              Freshly brewed coffee, wood-baked signature pizzas, loaded burgers, thick shakes & warm hospitality—right in the heart of Talwandi Sabo.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#d4a44d]/40 bg-[#d4a44d]/10 px-3 py-1.5 text-xs font-semibold text-[#ecc97b]">
              <Truck className="h-3.5 w-3.5" /> Free Delivery Available
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-base font-semibold text-[#f8f1e6] mb-4">Explore</h4>
            <ul className="space-y-2.5 text-sm text-[#e9dcc8]/75">
              <li><Link to="/" className="hover:text-[#d4a44d] transition">Home</Link></li>
              <li><Link to="/menu" className="hover:text-[#d4a44d] transition">Digital Menu</Link></li>
              <li><Link to="/menu?category=combos" className="hover:text-[#d4a44d] transition">Combo Offers</Link></li>
              <li><Link to="/track" className="hover:text-[#d4a44d] transition">Track Your Order</Link></li>
              <li><Link to="/kitchen" className="hover:text-[#d4a44d] transition">Kitchen Order Screen</Link></li>
              <li><Link to="/dashboard" className="hover:text-[#d4a44d] transition">Owner Dashboard</Link></li>
            </ul>
          </div>

          {/* Visit & Contact */}
          <div>
            <h4 className="font-display text-base font-semibold text-[#f8f1e6] mb-4">Contact & Location</h4>
            <ul className="space-y-3 text-sm text-[#e9dcc8]/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-[#d4a44d] mt-0.5" />
                <span>{cafe.address || 'Opp. Yadavindra College, Rama Road, Talwandi Sabo (BTI.)'}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#d4a44d]" />
                <span>
                  <a href={`tel:${cafe.phone_primary || '7717552505'}`} className="hover:text-[#ecc97b]">{cafe.phone_primary || '77175-52505'}</a>
                  {' · '}
                  <a href={`tel:${cafe.phone_secondary || '6239952505'}`} className="hover:text-[#ecc97b]">{cafe.phone_secondary || '62399-52505'}</a>
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-[#d4a44d]" />
                <span>{cafe.timings || '11:00 AM – 10:00 PM'} (Daily)</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Instagram className="h-4 w-4 shrink-0 text-[#d4a44d]" />
                <a
                  href={`https://instagram.com/${cafe.instagram || 'dine.o.hub'}`}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#ecc97b]"
                >
                  @{cafe.instagram || 'dine.o.hub'}
                </a>
              </li>
            </ul>
          </div>

          {/* House Notes (extracted directly from Dine-O-Hub printed menu!) */}
          <div>
            <h4 className="font-display text-base font-semibold text-[#f8f1e6] mb-4">Good To Know</h4>
            <ul className="space-y-2 text-xs leading-relaxed text-[#e9dcc8]/70">
              <li>• Please allow 20 minutes as food is freshly prepared upon order.</li>
              <li>• Outside food & beverages are not allowed.</li>
              <li>• Group bookings, events & party orders warmly welcomed.</li>
              <li>• Special suggestions & feedback are always appreciated.</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#d4a44d]/15 pt-6 text-xs text-[#e9dcc8]/60">
          <p>© {new Date().getFullYear()} {cafe.cafe_name || 'Dine-O-Hub'}. All rights reserved.</p>
          <p>Crafted with freshly brewed coffee, warm gold aesthetics & live QR ordering.</p>
        </div>
      </div>
    </footer>
  );
}
