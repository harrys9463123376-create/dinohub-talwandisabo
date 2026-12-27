import { handleLocalApi } from './localBackend';
import { isSupabaseConfigured } from './supabaseClient';
import { handleSupabaseApi } from './supabaseBackend';

const API_BASE = '/api';
const IS_LOCAL_HOST =
  typeof window !== 'undefined' &&
  (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');

// Priority:
// 1. Supabase Cloud DB (when VITE_SUPABASE_URL + VITE_SUPABASE_ANON_KEY are configured)
// 2. Express + SQLite API (localhost or VITE_API_URL)
// 3. Browser localStorage fallback (standalone static preview)
let forceLocalMode =
  !isSupabaseConfigured &&
  (import.meta.env.VITE_DEMO_MODE === 'true' || (!IS_LOCAL_HOST && !import.meta.env.VITE_API_URL));

export function getBackendMode() {
  if (isSupabaseConfigured) return 'supabase';
  if (forceLocalMode) return 'local';
  return 'express';
}

export function isLocalMode() {
  return getBackendMode() === 'local';
}

export function getToken() {
  return localStorage.getItem('doh_token') || '';
}

export async function api(path, options = {}) {
  if (isSupabaseConfigured) {
    return handleSupabaseApi(path, options);
  }

  if (forceLocalMode) {
    return handleLocalApi(path, options);
  }

  const base = import.meta.env.VITE_API_URL || API_BASE;
  const token = getToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {}),
  };

  try {
    const res = await fetch(`${base}${path}`, {
      ...options,
      headers,
      body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
    });

    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      forceLocalMode = true;
      return handleLocalApi(path, options);
    }

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data.error || `Request failed (${res.status})`);
    }
    return data;
  } catch (err) {
    if (err instanceof TypeError) {
      forceLocalMode = true;
      return handleLocalApi(path, options);
    }
    throw err;
  }
}

export function formatINR(amount) {
  const num = Number(amount || 0);
  return `₹${num % 1 === 0 ? num.toFixed(0) : num.toFixed(2)}`;
}

export function formatDateTime(ts) {
  if (!ts) return '';
  const normalized = ts.includes('T') ? ts : ts.replace(' ', 'T');
  const d = new Date(normalized);
  if (Number.isNaN(d.getTime())) return ts;
  return d.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function formatTimeAgo(ts) {
  if (!ts) return '';
  const normalized = ts.includes('T') ? ts : ts.replace(' ', 'T');
  const d = new Date(normalized);
  if (Number.isNaN(d.getTime())) return '';
  const diffSec = Math.max(0, Math.floor((Date.now() - d.getTime()) / 1000));
  if (diffSec < 60) return `${diffSec}s ago`;
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h ago`;
  return `${Math.floor(diffHr / 24)}d ago`;
}
