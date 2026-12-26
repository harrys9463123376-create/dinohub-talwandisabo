# ☕ Dine-O-Hub — Full-Stack Café Management & QR Ordering Platform

A modern, premium, fully functional café management website built for **Dine-O-Hub** (*"Food That Gets You"*, Opp. Yadavindra College, Rama Road, Talwandi Sabo (BTI.)).

## ✨ Key Features

- **Luxury Café Homepage**: Warm espresso, coffee brown, cream, beige, dark chocolate & warm gold palette with dark/light mode toggle, photorealistic café imagery, smooth scrolling, and **interactive floating food animations** (croissant, roasted coffee beans, hot coffee, paneer pizza, shakes, desserts).
- **Complete Digital Menu (Extracted from Menu Photos)**: Every Dine-O-Hub category & price seeded into SQLite — **Combo Offers** (₹91 / ₹299 / ₹491 / ₹779), **Hot & Cold Coffee**, **Pizza** (Simple Veg, Veg. Treat, Spicy & Zesty, Royal Reserve, Chef's Crown, Pizza Mania with R/M/L sizes + Extra Cheese / Topping add-ons), **Burgers**, **Sandwiches**, **Wraps**, **Salads**, **Pasta**, **Maggi**, **Nachos**, **Side Orders**, **Desserts (Choco Lava)**, **Shakes**, and **Mocktails**.
- **Search & Category Filters**: Instant search, group tabs, bestseller toggle, inline quantity steppers, and live menu sync.
- **Smart QR Table Ordering & UPI Billing**:
  - Unique QR code generated for every café table (`?table=X` auto-detects the customer's table number).
  - Auto-calculated subtotal, discounts, GST/taxes, and grand total on both frontend and server.
  - Dynamic **UPI Payment QR Code** generated using the owner's configured UPI ID.
  - Print-ready and downloadable itemized bill + payment verification status.
- **Real-Time Kitchen Display System (KDS)**:
  - Live Socket.IO order sync (`New Order` → `Preparing` → `Ready` → `Served`).
  - Web Audio API notification bell chime on new order arrival (with Mute & Test Bell controls).
  - Highlights table number, items, variants, add-ons, and special cooking instructions.
- **Secure Owner Dashboard**:
  - Role-based JWT authentication (`owner`, `kitchen`, `staff`).
  - KPI cards & interactive Recharts charts (Daily / Weekly / Monthly sales reports, best-selling items, payment mode split, category revenue).
  - Full Menu CRUD (add, edit, delete items, update prices/images, live availability toggle).
  - Café table manager with printable/downloadable QR code cards.
  - Live configuration for UPI ID, GST %, default discount %, timings, address & staff accounts.
- **Customer Experience**: Real-time order status tracker (`/track`), live customer reviews & ratings form, free delivery checkout option, responsive mobile/tablet/desktop layout, SEO meta tags, and animated coffee-pour loading screen.

## 🚀 Deploy on Vercel (1-Click Ready!)

This repository includes [`vercel.json`](vercel.json) and a **dual-mode backend**:
- **Local (`npm start`)**: Uses the full Node.js + Express + SQLite + Socket.IO server (`http://localhost:5000`).
- **Vercel**: Automatically builds `client/dist` and switches seamlessly to a full-featured browser backend (`localStorage` + real in-browser **QRCode** generation for tables & UPI payments + `BroadcastChannel` real-time order sync across open tabs — so Menu, Cart, Order Tracking, Kitchen Display bell chime, Analytics Dashboard, Menu CRUD, Table QRs, and Billing all work immediately on Vercel!).

To deploy:
1. Go to [vercel.com/new](https://vercel.com/new) and import this GitHub repo.
2. Leave **Root Directory** as `./` (`vercel.json` handles install, build, output directory `client/dist`, and SPA rewrites automatically).
3. Click **Deploy**!

*(Optional: If you later host `server/` separately on Render/Railway, add `VITE_API_URL=https://your-api-url.com` in Vercel Environment Variables to connect directly to the live server.)*

## 🛠️ Tech Stack

- **Frontend**: React 18, Vite, Tailwind CSS v4, React Router, Lucide Icons, Recharts, Socket.IO Client
- **Backend**: Node.js, Express.js, Socket.IO, JWT Auth, bcryptjs, QRCode
- **Database**: Built-in `node:sqlite` (`server/data/dineohub.db`) — zero external DB setup required!

## 🔐 Default Demo Accounts

| Role | Email | Password | Access |
|---|---|---|---|
| **Owner** | `owner@dineohub.com` | `owner123` | Full Dashboard, Analytics, Menu, Tables/QR, Settings, Kitchen |
| **Kitchen** | `kitchen@dineohub.com` | `kitchen123` | Real-Time Kitchen Display System & Availability |
| **Staff** | `staff@dineohub.com` | `staff123` | Orders, Menu Updates, Tables & Kitchen |

## 🚀 Quick Start

```bash
# 1. Start the full-stack production server (serves API + built React frontend)
npm start
# Open http://localhost:5000
```

For development with hot reload:
```bash
# Terminal 1 — Backend API + Socket.IO (port 5000)
npm run dev:server

# Terminal 2 — Frontend Vite dev server (port 5173)
npm run dev:client
```

To reset & re-seed the database:
```bash
node server/src/seed.js --reset
```

## 📍 Café Details (Extracted from Menu)

- **Address**: Opp. Yadavindra College, Rama Road, Talwandi Sabo (BTI.)
- **Phone**: `77175-52505` · `62399-52505`
- **Instagram**: `@dine.o.hub`
- **Hours**: 11:00 AM – 10:00 PM (Daily)
