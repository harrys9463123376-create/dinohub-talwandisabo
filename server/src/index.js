require('dotenv').config();
const express = require('express');
const http = require('node:http');
const path = require('node:path');
const fs = require('node:fs');
const cors = require('cors');
const { Server } = require('socket.io');

const { seedDatabase } = require('./seed');
const authRoutes = require('./routes/auth');
const menuRoutes = require('./routes/menu');
const orderRoutes = require('./routes/orders');
const tableRoutes = require('./routes/tables');
const analyticsRoutes = require('./routes/analytics');
const settingsRoutes = require('./routes/settings');
const reviewRoutes = require('./routes/reviews');

// Ensure DB is initialized & seeded on first start
seedDatabase({ forceReset: false });

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
  },
});

app.set('io', io);

app.use(cors());
app.use(express.json({ limit: '5mb' }));

// Health check
app.get('/api/health', (req, res) => {
  res.json({ ok: true, service: 'Dine-O-Hub API', time: new Date().toISOString() });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/menu', menuRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/tables', tableRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/settings', settingsRoutes);
app.use('/api/reviews', reviewRoutes);

// Socket.IO Real-Time Kitchen & Customer Order Sync
io.on('connection', (socket) => {
  socket.on('order:subscribe', (orderNumber) => {
    if (orderNumber) {
      socket.join(`order:${orderNumber}`);
    }
  });
  socket.on('kitchen:join', () => {
    socket.join('kitchen');
  });
});

// Serve built frontend in production if present
const clientDist = path.join(__dirname, '..', '..', 'client', 'dist');
if (fs.existsSync(clientDist)) {
  app.use(express.static(clientDist));
  app.get('*', (req, res) => {
    if (!req.path.startsWith('/api')) {
      res.sendFile(path.join(clientDist, 'index.html'));
    } else {
      res.status(404).json({ error: 'API route not found' });
    }
  });
}

const PORT = Number(process.env.PORT) || 5000;
server.listen(PORT, () => {
  console.log(`\n☕ Dine-O-Hub Café Server running on http://localhost:${PORT}`);
  console.log(`📡 Socket.IO real-time kitchen & order sync active`);
  console.log(`🔐 Demo Owner Login:   owner@dineohub.com / owner123`);
  console.log(`🍳 Demo Kitchen Login: kitchen@dineohub.com / kitchen123`);
  console.log(`🧑‍💼 Demo Staff Login:   staff@dineohub.com / staff123\n`);
});
