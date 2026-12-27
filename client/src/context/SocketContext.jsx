import React, { createContext, useContext, useEffect, useState } from 'react';
import { io } from 'socket.io-client';
import { liveBus } from '../lib/liveBus';
import { isSupabaseConfigured, supabase } from '../lib/supabaseClient';
import { fetchOrderWithItemsById } from '../lib/supabaseBackend';

const SocketContext = createContext(null);

const IS_LOCAL_HOST =
  typeof window !== 'undefined' &&
  (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');

const USE_REAL_SOCKET =
  !isSupabaseConfigured &&
  (Boolean(import.meta.env.VITE_API_URL) ||
    (IS_LOCAL_HOST && import.meta.env.VITE_DEMO_MODE !== 'true'));

export function SocketProvider({ children }) {
  const [socket, setSocket] = useState(null);
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    // 1. Supabase Realtime — syncs ALL devices live across phones, kitchen tablets & laptops!
    if (isSupabaseConfigured && supabase) {
      setSocket(liveBus);

      const channel = supabase
        .channel('dineohub-cloud-realtime')
        .on(
          'postgres_changes',
          { event: 'INSERT', schema: 'public', table: 'orders' },
          async (payload) => {
            try {
              const order = await fetchOrderWithItemsById(payload.new.id);
              liveBus.emit('order:new', order);
            } catch {
              liveBus.emit('order:new', { ...payload.new, items: [] });
            }
          }
        )
        .on(
          'postgres_changes',
          { event: 'UPDATE', schema: 'public', table: 'orders' },
          async (payload) => {
            try {
              const order = await fetchOrderWithItemsById(payload.new.id);
              liveBus.emit('order:updated', order);
              liveBus.emit('order:status', order);
            } catch {
              liveBus.emit('order:updated', payload.new);
              liveBus.emit('order:status', payload.new);
            }
          }
        )
        .on(
          'postgres_changes',
          { event: 'DELETE', schema: 'public', table: 'orders' },
          () => {
            liveBus.emit('order:updated', { cleared: true });
          }
        )
        .on(
          'postgres_changes',
          { event: '*', schema: 'public', table: 'menu_items' },
          (payload) => {
            liveBus.emit('menu:updated', { action: payload.eventType });
          }
        )
        .on(
          'postgres_changes',
          { event: '*', schema: 'public', table: 'cafe_tables' },
          () => {
            liveBus.emit('tables:updated');
          }
        )
        .on(
          'postgres_changes',
          { event: '*', schema: 'public', table: 'settings' },
          async () => {
            const { data } = await supabase.from('settings').select('key, value');
            if (data) {
              const map = {};
              data.forEach((r) => { map[r.key] = r.value; });
              liveBus.emit('settings:updated', map);
            }
          }
        )
        .subscribe((status) => {
          setConnected(status === 'SUBSCRIBED');
        });

      return () => {
        supabase.removeChannel(channel);
      };
    }

    // 2. Standalone localStorage mode (BroadcastChannel across tabs)
    if (!USE_REAL_SOCKET) {
      setSocket(liveBus);
      setConnected(true);
      return;
    }

    // 3. Local Express + Socket.IO server
    const s = io(import.meta.env.VITE_API_URL || window.location.origin, {
      transports: ['websocket', 'polling'],
      reconnectionAttempts: 5,
    });
    s.on('connect', () => setConnected(true));
    s.on('disconnect', () => setConnected(false));
    s.on('connect_error', () => {
      setSocket(liveBus);
      setConnected(true);
    });
    setSocket(s);
    return () => {
      s.disconnect();
    };
  }, []);

  return (
    <SocketContext.Provider value={{ socket, connected }}>
      {children}
    </SocketContext.Provider>
  );
}

export const useSocket = () => useContext(SocketContext);
