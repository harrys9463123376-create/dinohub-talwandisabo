import React, { createContext, useContext, useEffect, useState } from 'react';
import { io } from 'socket.io-client';
import { liveBus } from '../lib/liveBus';

const SocketContext = createContext(null);

const IS_LOCAL_HOST =
  typeof window !== 'undefined' &&
  (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');

const USE_REAL_SOCKET =
  Boolean(import.meta.env.VITE_API_URL) ||
  (IS_LOCAL_HOST && import.meta.env.VITE_DEMO_MODE !== 'true');

export function SocketProvider({ children }) {
  const [socket, setSocket] = useState(null);
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    if (!USE_REAL_SOCKET) {
      // On Vercel: live cross-tab sync via BroadcastChannel (no console WebSocket errors!)
      setSocket(liveBus);
      setConnected(true);
      return;
    }

    const s = io(import.meta.env.VITE_API_URL || window.location.origin, {
      transports: ['websocket', 'polling'],
      reconnectionAttempts: 5,
    });
    s.on('connect', () => setConnected(true));
    s.on('disconnect', () => setConnected(false));
    s.on('connect_error', () => {
      // Gracefully swap to BroadcastChannel live bus if backend isn't running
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
