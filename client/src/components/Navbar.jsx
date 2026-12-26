import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Coffee, ShoppingBag, Sun, Moon, Menu as MenuIcon, X,
  LayoutDashboard, ChefHat, QrCode, LogOut, ClipboardList
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { totals, setIsOpen, tableNumber, activeOrderNumber } = useCart();
  const { user, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const navLinkClass = ({ isActive }) =>
    `relative text-sm font-medium transition-colors duration-200 ${
      isActive
        ? 'text-[#d4a44d]'
        : 'text-[#3b2316] dark:text-[#e9dcc8]/90 hover:text-[#d4a44d]'
    }`;

  return (
    <header className="no-print sticky top-0 z-40 border-b border-[#b88a63]/25 bg-[#fffaf2]/85 dark:bg-[#140c08]/85 backdrop-blur-xl transition-colors">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#e5bb67] to-[#9b6c27] text-[#1a100b] shadow-lg shadow-[#d4a44d]/20 transition-transform group-hover:scale-105">
            <Coffee className="h-5 w-5" />
          </div>
          <div className="leading-tight">
            <span className="block font-display text-lg font-bold tracking-wide text-[#261710] dark:text-[#f8f1e6]">
              Dine-O-Hub
            </span>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-[#b88a63] dark:text-[#d4a44d]">
              Food That Gets You
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-7">
          <NavLink to="/" className={navLinkClass}>Home</NavLink>
          <NavLink to="/menu" className={navLinkClass}>Menu</NavLink>
          <NavLink
            to={activeOrderNumber ? `/track/${activeOrderNumber}` : '/track'}
            className={navLinkClass}
          >
            Track Order
          </NavLink>
          <NavLink to="/kitchen" className={navLinkClass}>
            <span className="inline-flex items-center gap-1.5">
              <ChefHat className="h-4 w-4" /> Kitchen
            </span>
          </NavLink>
          <NavLink to="/dashboard" className={navLinkClass}>
            <span className="inline-flex items-center gap-1.5">
              <LayoutDashboard className="h-4 w-4" /> Dashboard
            </span>
          </NavLink>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {tableNumber && (
            <Link
              to={`/menu?table=${tableNumber}`}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[#d4a44d]/50 bg-[#d4a44d]/15 px-3 py-1 text-xs font-bold text-[#7c4d32] dark:text-[#ecc97b]"
              title="Detected from Table QR"
            >
              <QrCode className="h-3.5 w-3.5" />
              Table {String(tableNumber).padStart(2, '0')}
            </Link>
          )}

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle dark/light mode"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#b88a63]/30 bg-[#f8f1e6] dark:bg-[#261710] text-[#5c3723] dark:text-[#ecc97b] transition hover:border-[#d4a44d]"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          {/* Cart Button */}
          <button
            onClick={() => setIsOpen(true)}
            className="relative flex items-center gap-2 rounded-full btn-gold px-3.5 py-2 text-xs sm:text-sm cursor-pointer"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">Cart</span>
            <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#1a100b] px-1.5 text-[11px] font-bold text-[#ecc97b]">
              {totals.count}
            </span>
          </button>

          {user ? (
            <button
              onClick={() => { logout(); navigate('/'); }}
              title={`Logout (${user.role})`}
              className="hidden lg:flex h-9 items-center gap-1.5 rounded-full border border-[#b88a63]/30 px-3 text-xs font-semibold text-[#5c3723] dark:text-[#e9dcc8] hover:border-[#d4a44d]"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="capitalize">{user.role}</span>
            </button>
          ) : (
            <Link
              to="/login"
              className="hidden lg:inline-flex items-center rounded-full border border-[#b88a63]/40 px-3.5 py-1.5 text-xs font-semibold text-[#3b2316] dark:text-[#e9dcc8] hover:border-[#d4a44d] hover:text-[#d4a44d] transition"
            >
              Staff Login
            </Link>
          )}

          {/* Mobile Drawer Trigger */}
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="md:hidden flex h-9 w-9 items-center justify-center rounded-full border border-[#b88a63]/30 text-[#3b2316] dark:text-[#f8f1e6]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#b88a63]/20 bg-[#fffaf2] dark:bg-[#1a100b] px-4 py-4 space-y-2 animate-fade-in-up">
          {tableNumber && (
            <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-[#d4a44d]/40 bg-[#d4a44d]/15 px-3 py-1 text-xs font-bold text-[#7c4d32] dark:text-[#ecc97b]">
              <QrCode className="h-3.5 w-3.5" /> Active Table {String(tableNumber).padStart(2, '0')}
            </div>
          )}
          <Link onClick={() => setMobileOpen(false)} to="/" className="block rounded-xl px-3 py-2 text-sm font-medium hover:bg-[#d4a44d]/10">Home</Link>
          <Link onClick={() => setMobileOpen(false)} to="/menu" className="block rounded-xl px-3 py-2 text-sm font-medium hover:bg-[#d4a44d]/10">Digital Menu</Link>
          <Link onClick={() => setMobileOpen(false)} to={activeOrderNumber ? `/track/${activeOrderNumber}` : '/track'} className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium hover:bg-[#d4a44d]/10">
            <ClipboardList className="h-4 w-4 text-[#d4a44d]" /> Track Order
          </Link>
          <Link onClick={() => setMobileOpen(false)} to="/kitchen" className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium hover:bg-[#d4a44d]/10">
            <ChefHat className="h-4 w-4 text-[#d4a44d]" /> Kitchen Display
          </Link>
          <Link onClick={() => setMobileOpen(false)} to="/dashboard" className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium hover:bg-[#d4a44d]/10">
            <LayoutDashboard className="h-4 w-4 text-[#d4a44d]" /> Owner Dashboard
          </Link>
          {user ? (
            <button onClick={() => { logout(); setMobileOpen(false); navigate('/'); }} className="w-full text-left rounded-xl px-3 py-2 text-sm font-medium text-red-500 hover:bg-red-500/10">
              Logout ({user.role})
            </button>
          ) : (
            <Link onClick={() => setMobileOpen(false)} to="/login" className="block rounded-xl px-3 py-2 text-sm font-semibold text-[#d4a44d] hover:bg-[#d4a44d]/10">
              Owner / Staff Login
            </Link>
          )}
        </div>
      )}
    </header>
  );
}
