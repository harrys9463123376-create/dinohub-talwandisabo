import React, { useEffect, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import LoadingScreen from './components/LoadingScreen';
import ProtectedRoute from './components/ProtectedRoute';
import { ToastProvider } from './components/Toast';
import HomePage from './pages/HomePage';
import MenuPage from './pages/MenuPage';
import OrderTrackPage from './pages/OrderTrackPage';
import LoginPage from './pages/LoginPage';
import KitchenPage from './pages/KitchenPage';
import DashboardPage from './pages/DashboardPage';
import { api } from './lib/api';
import { useSocket } from './context/SocketContext';

export default function App() {
  const [settings, setSettings] = useState(null);
  const [splashDone, setSplashDone] = useState(false);
  const { socket } = useSocket();
  const location = useLocation();

  useEffect(() => {
    api('/settings')
      .then((res) => setSettings(res.settings))
      .catch(() => setSettings({ cafe_name: 'Dine-O-Hub', tagline: 'Food That Gets You', tax_rate: 5 }));

    const timer = setTimeout(() => setSplashDone(true), 700);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  useEffect(() => {
    if (!socket) return;
    const handler = (updated) => setSettings(updated);
    socket.on('settings:updated', handler);
    return () => socket.off('settings:updated', handler);
  }, [socket]);

  const isHome = location.pathname === '/';
  const hideFooter = location.pathname.startsWith('/kitchen');

  return (
    <ToastProvider>
      {!splashDone && <LoadingScreen />}
      <div className="min-h-screen flex flex-col">
        <Navbar settings={settings} />
        <main className={`flex-1 ${isHome ? '' : 'pt-[76px]'}`}>
          <Routes>
            <Route path="/" element={<HomePage settings={settings} />} />
            <Route path="/menu" element={<MenuPage />} />
            <Route path="/track" element={<OrderTrackPage />} />
            <Route path="/track/:orderNumber" element={<OrderTrackPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route
              path="/kitchen"
              element={
                <ProtectedRoute roles={['owner', 'kitchen', 'staff']}>
                  <KitchenPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute roles={['owner', 'staff']}>
                  <DashboardPage onSettingsUpdated={setSettings} />
                </ProtectedRoute>
              }
            />
          </Routes>
        </main>
        {!hideFooter && <Footer settings={settings} />}
        <CartDrawer settings={settings} />
      </div>
    </ToastProvider>
  );
}
