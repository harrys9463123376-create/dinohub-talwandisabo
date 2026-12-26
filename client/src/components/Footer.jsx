import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer({ settings }) {
  const cafe = settings || {};
  return (
    <footer className="no-print site-footer">
      <div className="dino-container">
        <div className="footer-inner">
          <Link to="/" className="brand footer-brand">
            <span className="brand-mark" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
                <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
              </svg>
            </span>
            <span className="brand-text">
              <span className="brand-name">{(cafe.cafe_name || 'DINE-O-HUB').toUpperCase()}</span>
              <span className="brand-sub">{cafe.tagline || 'Food That Gets You'}</span>
            </span>
          </Link>

          <div className="footer-links">
            <Link to="/menu">Menu</Link>
            <Link to="/track">Track Order</Link>
            <Link to="/kitchen">Kitchen Display</Link>
            <Link to="/dashboard">Owner Dashboard</Link>
            <a
              href={`https://www.instagram.com/${cafe.instagram || 'dine.o.hub'}/`}
              target="_blank"
              rel="noopener noreferrer"
            >
              @{cafe.instagram || 'dine.o.hub'}
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>{cafe.address || 'Opp. Yadavindra College, Rama Road, Talwandi Sabo (BTI.)'}</span>
          <span>
            Open Daily {cafe.timings || '11:00 AM – 10:00 PM'} · Free Delivery ·{' '}
            {cafe.phone_primary || '77175-52505'} / {cafe.phone_secondary || '62399-52505'}
          </span>
        </div>
      </div>
    </footer>
  );
}
