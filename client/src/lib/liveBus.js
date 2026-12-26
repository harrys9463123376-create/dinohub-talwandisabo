// Lightweight real-time event bus (works across open browser tabs on Vercel!)
const listeners = new Map();
let channel = null;

try {
  if (typeof BroadcastChannel !== 'undefined') {
    channel = new BroadcastChannel('dineohub-live');
    channel.onmessage = (e) => {
      const { event, payload } = e.data || {};
      if (!event) return;
      const set = listeners.get(event);
      if (set) {
        set.forEach((fn) => {
          try { fn(payload); } catch { /* noop */ }
        });
      }
    };
  }
} catch {
  channel = null;
}

export const liveBus = {
  on(event, fn) {
    if (!listeners.has(event)) listeners.set(event, new Set());
    listeners.get(event).add(fn);
  },
  off(event, fn) {
    const set = listeners.get(event);
    if (set) set.delete(fn);
  },
  emit(event, payload) {
    // Dispatch locally in current tab
    const set = listeners.get(event);
    if (set) {
      set.forEach((fn) => {
        try { fn(payload); } catch { /* noop */ }
      });
    }
    // Broadcast to all other open tabs (e.g. Kitchen Display / Owner Dashboard)
    try {
      channel?.postMessage({ event, payload });
    } catch { /* noop */ }
  },
};
