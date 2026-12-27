import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Coffee, Lock, Mail, ArrowRight, ShieldCheck, ChefHat, LayoutDashboard } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/Toast';
import { isSupabaseConfigured } from '../lib/supabaseClient';

export default function LoginPage() {
  const { login } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState(isSupabaseConfigured ? '' : 'owner@dineohub.com');
  const [password, setPassword] = useState(isSupabaseConfigured ? '' : 'owner123');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const user = await login(email, password);
      addToast(`Welcome back, ${user.name}!`);
      const from = location.state?.from;
      if (from) navigate(from, { replace: true });
      else if (user.role === 'kitchen') navigate('/kitchen', { replace: true });
      else navigate('/dashboard', { replace: true });
    } catch (err) {
      addToast(err.message || 'Login failed', 'error');
    } finally {
      setLoading(false);
    }
  };

  const quickFill = (e, p) => {
    setEmail(e);
    setPassword(p);
  };

  return (
    <div className="min-h-[82vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md glass-card rounded-[2rem] p-8 shadow-2xl animate-fade-in-up">
        <div className="text-center mb-7">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#e5bb67] to-[#9b6c27] text-[#1a100b] shadow-lg">
            <Coffee className="h-7 w-7" />
          </div>
          <h1 className="font-display text-3xl font-bold text-[#261710] dark:text-[#f8f1e6]">
            Staff &amp; Owner Portal
          </h1>
          <p className="mt-1 text-xs text-[#7c4d32] dark:text-[#e9dcc8]/70">
            Secure role-based access for Dine-O-Hub management
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#b88a63]" />
            <input
              type="email"
              required
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-[#b88a63]/35 bg-[#fffaf2] dark:bg-[#1a100b] pl-10 pr-4 py-3 text-sm outline-none focus:border-[#d4a44d]"
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#b88a63]" />
            <input
              type="password"
              required
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-[#b88a63]/35 bg-[#fffaf2] dark:bg-[#1a100b] pl-10 pr-4 py-3 text-sm outline-none focus:border-[#d4a44d]"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 rounded-full btn-gold py-3 text-sm cursor-pointer disabled:opacity-50"
          >
            {loading ? 'Signing in...' : 'Sign In'} <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        {/* Demo role quick pills (hidden when connected to Supabase Cloud Auth) */}
        {!isSupabaseConfigured && (
          <div className="mt-7 border-t border-[#b88a63]/20 pt-5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-center text-[#b88a63] dark:text-[#d4a44d] mb-3">
              Quick Fill Demo Accounts
            </p>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => quickFill('owner@dineohub.com', 'owner123')}
                className="flex flex-col items-center gap-1 rounded-xl border border-[#b88a63]/30 p-2.5 text-[10px] font-bold hover:border-[#d4a44d] hover:bg-[#d4a44d]/10 transition cursor-pointer"
              >
                <LayoutDashboard className="h-4 w-4 text-[#d4a44d]" />
                Owner
              </button>
              <button
                type="button"
                onClick={() => quickFill('kitchen@dineohub.com', 'kitchen123')}
                className="flex flex-col items-center gap-1 rounded-xl border border-[#b88a63]/30 p-2.5 text-[10px] font-bold hover:border-[#d4a44d] hover:bg-[#d4a44d]/10 transition cursor-pointer"
              >
                <ChefHat className="h-4 w-4 text-[#d4a44d]" />
                Kitchen
              </button>
              <button
                type="button"
                onClick={() => quickFill('staff@dineohub.com', 'staff123')}
                className="flex flex-col items-center gap-1 rounded-xl border border-[#b88a63]/30 p-2.5 text-[10px] font-bold hover:border-[#d4a44d] hover:bg-[#d4a44d]/10 transition cursor-pointer"
              >
                <ShieldCheck className="h-4 w-4 text-[#d4a44d]" />
                Staff
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
