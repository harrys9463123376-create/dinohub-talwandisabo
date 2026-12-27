import React, { createContext, useContext, useEffect, useState } from 'react';
import { api } from '../lib/api';
import { isSupabaseConfigured, supabase } from '../lib/supabaseClient';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('doh_user') || 'null');
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState(
    Boolean(isSupabaseConfigured || localStorage.getItem('doh_token'))
  );

  useEffect(() => {
    if (isSupabaseConfigured && supabase) {
      let active = true;
      api('/auth/me')
        .then((res) => {
          if (!active) return;
          setUser(res.user);
          localStorage.setItem('doh_user', JSON.stringify(res.user));
        })
        .catch(() => {
          if (!active) return;
          localStorage.removeItem('doh_token');
          localStorage.removeItem('doh_user');
          setUser(null);
        })
        .finally(() => {
          if (active) setLoading(false);
        });

      const { data: sub } = supabase.auth.onAuthStateChange((event) => {
        if (event === 'SIGNED_OUT') {
          localStorage.removeItem('doh_token');
          localStorage.removeItem('doh_user');
          setUser(null);
        }
      });

      return () => {
        active = false;
        sub?.subscription?.unsubscribe();
      };
    }

    const token = localStorage.getItem('doh_token');
    if (!token) {
      setLoading(false);
      return;
    }
    api('/auth/me')
      .then((res) => {
        setUser(res.user);
        localStorage.setItem('doh_user', JSON.stringify(res.user));
      })
      .catch(() => {
        localStorage.removeItem('doh_token');
        localStorage.removeItem('doh_user');
        setUser(null);
      })
      .finally(() => setLoading(false));
  }, []);

  const login = async (email, password) => {
    const res = await api('/auth/login', {
      method: 'POST',
      body: { email, password },
    });
    localStorage.setItem('doh_token', res.token);
    localStorage.setItem('doh_user', JSON.stringify(res.user));
    setUser(res.user);
    return res.user;
  };

  const logout = async () => {
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut().catch(() => {});
    }
    localStorage.removeItem('doh_token');
    localStorage.removeItem('doh_user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
