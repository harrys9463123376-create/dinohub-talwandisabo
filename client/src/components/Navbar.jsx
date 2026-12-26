import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Sun, Moon, QrCode, LogOut, ChefHat, LayoutDashboard } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function Navbar({ settings }) {
  const { theme, toggleTheme } = useTheme();
  const { totals, setIsOpen, tableNumber, activeOrderNumber } = useCart();
  const { user, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [bump, setBump] = useState(false);
  const [prevCount, setPrevCount] = useState(totals.count);
  const location = useLocation();
  const navigate = useNavigate();

  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (totals.count > prevCount) {
      setBump(true);
      const t = setTimeout(() => setBump(false), 450);
      setPrevCount(totals.count);
      return () => clearTimeout(t);
    }
    setPrevCount(totals.count);
  }, [totals.count]);

  const hour = new Date().getHours();
  const isOpenNow = hour >= 11 && hour < 22;

  const closeMobile = () => setMobileOpen(false);

  const goSection = (hash) => {
    closeMobile();
    if (!isHome) {
      navigate('/');
      setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    } else {
      document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header className={`no-print site-header ${scrolled || !isHome ? 'is-scrolled' : ''}`} id="siteHeader">
        <div className="dino-container nav-inner">
          <Link to="/" className="brand" aria-label="Dine-O-Hub Home">
            <span className="brand-mark" aria-hidden="true">
              <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
                <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
                <line x1="6" y1="2" x2="6" y2="4" />
                <line x1="10" y1="2" x2="10" y2="4" />
                <line x1="14" y1="2" x2="14" y2="4" />
              </svg>
            </span>
            <span className="brand-text">
              <span className="brand-name">{(settings?.cafe_name || 'DINE-O-HUB').toUpperCase()}</span>
              <span className="brand-sub">{settings?.tagline || 'Food That Gets You'}</span>
            </span>
          </Link>

          <nav className="nav-links" aria-label="Primary Navigation">
            <button type="button" onClick={() => goSection('home')} className={`nav-link cursor-pointer bg-transparent border-0 ${isHome ? 'is-active' : ''}`}>Home</button>
            <button type="button" onClick={() => goSection('coffee')} className="nav-link cursor-pointer bg-transparent border-0">Coffee</button>
            <Link to="/menu" className={`nav-link ${location.pathname === '/menu' ? 'is-active' : ''}`}>Menu</Link>
            <button type="button" onClick={() => goSection('combos')} className="nav-link cursor-pointer bg-transparent border-0">Combos</button>
            <Link to={activeOrderNumber ? `/track/${activeOrderNumber}` : '/track'} className={`nav-link ${location.pathname.startsWith('/track') ? 'is-active' : ''}`}>Track</Link>
            <Link to="/kitchen" className={`nav-link inline-flex items-center gap-1 ${location.pathname === '/kitchen' ? 'is-active' : ''}`}>
              <ChefHat className="h-3.5 w-3.5" /> Kitchen
            </Link>
            <Link to="/dashboard" className={`nav-link inline-flex items-center gap-1 ${location.pathname === '/dashboard' ? 'is-active' : ''}`}>
              <LayoutDashboard className="h-3.5 w-3.5" /> Admin
            </Link>
          </nav>

          <div className="nav-actions">
            {tableNumber ? (
              <Link
                to={`/menu?table=${tableNumber}`}
                className="status-pill"
                title="Active Table QR"
              >
                <QrCode className="h-3.5 w-3.5" />
                <span>Table {String(tableNumber).padStart(2, '0')}</span>
              </Link>
            ) : (
              <span className={`status-pill ${isOpenNow ? '' : 'is-closed'}`} aria-live="polite">
                <span className="status-dot" />
                <span>{isOpenNow ? 'Open · Till 10 PM' : 'Opens 11 AM'}</span>
              </span>
            )}

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle dark/light mode"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-card)] text-[var(--ink)] hover:border-[var(--caramel)] transition cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4 text-[#e8b37a]" /> : <Moon className="h-4 w-4" />}
            </button>

            <button
              className={`bag-trigger ${bump ? 'is-bump' : ''}`}
              type="button"
              onClick={() => setIsOpen(true)}
              aria-label="Open order bag"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
                <path d="M3 6h18" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              <span className="hidden sm:inline">Order</span>
              <span className="bag-count">{totals.count}</span>
            </button>

            {user && (
              <button
                type="button"
                onClick={() => { logout(); navigate('/'); }}
                title={`Logout (${user.role})`}
                className="hidden xl:flex h-9 items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--bg-card)] px-3 text-xs font-bold text-[var(--ink)] hover:border-[var(--caramel)] cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span className="capitalize">{user.role}</span>
              </button>
            )}

            <button
              className="mobile-menu-btn"
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <line x1="4" y1="7" x2="20" y2="7" />
                <line x1="4" y1="12" x2="20" y2="12" />
                <line x1="4" y1="17" x2="20" y2="17" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <div className={`no-print mobile-nav ${mobileOpen ? 'is-open' : ''}`} aria-hidden={!mobileOpen}>
        <div className="mobile-nav-backdrop" onClick={closeMobile} />
        <div className="mobile-nav-panel">
          <div className="mobile-nav-head">
            <span className="brand-name">DINE-O-HUB</span>
            <button className="icon-close" type="button" onClick={closeMobile} aria-label="Close menu">&times;</button>
          </div>
          <div className="mobile-nav-links">
            <button type="button" className="text-left bg-transparent border-0 cursor-pointer" onClick={() => goSection('home')}>Home</button>
            <button type="button" className="text-left bg-transparent border-0 cursor-pointer" onClick={() => goSection('coffee')}>Coffee Bar</button>
            <Link to="/menu" onClick={closeMobile}>Full Digital Menu</Link>
            <button type="button" className="text-left bg-transparent border-0 cursor-pointer" onClick={() => goSection('combos')}>Combo Offers</button>
            <Link to={activeOrderNumber ? `/track/${activeOrderNumber}` : '/track'} onClick={closeMobile}>Track Your Order</Link>
            <Link to="/kitchen" onClick={closeMobile}>Kitchen Order Screen</Link>
            <Link to="/dashboard" onClick={closeMobile}>Owner Dashboard</Link>
            {user ? (
              <button type="button" className="text-left bg-transparent border-0 text-red-500 cursor-pointer" onClick={() => { logout(); closeMobile(); navigate('/'); }}>
                Logout ({user.role})
              </button>
            ) : (
              <Link to="/login" onClick={closeMobile}>Staff / Owner Login</Link>
            )}
          </div>
          <div style={{ marginTop: 'auto', display: 'grid', gap: '0.65rem' }}>
            <a className="btn btn-primary" href={`tel:+91${(settings?.phone_primary || '7717552505').replace(/\D/g, '')}`}>
              Call {settings?.phone_primary || '77175-52505'}
            </a>
            <a className="btn btn-outline" href={`tel:+91${(settings?.phone_secondary || '6239952505').replace(/\D/g, '')}`}>
              Call {settings?.phone_secondary || '62399-52505'}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
