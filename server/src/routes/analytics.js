const express = require('express');
const { db } = require('../db');
const { requireAuth, requireRole } = require('../middleware/auth');

const router = express.Router();

// GET /api/analytics/summary — Owner KPIs + daily/weekly/monthly reports + charts
router.get('/summary', requireAuth, requireRole('owner', 'staff'), (req, res) => {
  const totals = db.prepare(`
    SELECT
      COUNT(*) as total_orders,
      COALESCE(SUM(CASE WHEN status != 'cancelled' THEN grand_total ELSE 0 END), 0) as total_revenue,
      COALESCE(SUM(CASE WHEN status IN ('new', 'preparing', 'ready') THEN 1 ELSE 0 END), 0) as pending_orders,
      COALESCE(SUM(CASE WHEN status = 'served' THEN 1 ELSE 0 END), 0) as completed_orders,
      COALESCE(SUM(CASE WHEN payment_status = 'paid' THEN grand_total ELSE 0 END), 0) as collected_revenue,
      COALESCE(AVG(CASE WHEN status != 'cancelled' THEN grand_total END), 0) as avg_order_value
    FROM orders
  `).get();

  const today = db.prepare(`
    SELECT
      COUNT(*) as orders,
      COALESCE(SUM(CASE WHEN status != 'cancelled' THEN grand_total ELSE 0 END), 0) as revenue
    FROM orders
    WHERE date(created_at) = date('now', 'localtime')
  `).get();

  const thisWeek = db.prepare(`
    SELECT
      COUNT(*) as orders,
      COALESCE(SUM(CASE WHEN status != 'cancelled' THEN grand_total ELSE 0 END), 0) as revenue
    FROM orders
    WHERE date(created_at) >= date('now', 'localtime', '-6 days')
  `).get();

  const thisMonth = db.prepare(`
    SELECT
      COUNT(*) as orders,
      COALESCE(SUM(CASE WHEN status != 'cancelled' THEN grand_total ELSE 0 END), 0) as revenue
    FROM orders
    WHERE strftime('%Y-%m', created_at) = strftime('%Y-%m', 'now', 'localtime')
  `).get();

  // Last 14 days daily revenue trend
  const dailySeries = db.prepare(`
    SELECT
      date(created_at) as day,
      COUNT(*) as orders,
      ROUND(SUM(CASE WHEN status != 'cancelled' THEN grand_total ELSE 0 END), 2) as revenue
    FROM orders
    WHERE date(created_at) >= date('now', 'localtime', '-13 days')
    GROUP BY date(created_at)
    ORDER BY day ASC
  `).all();

  // Weekly breakdown (last 4 weeks)
  const weeklySeries = db.prepare(`
    SELECT
      strftime('%Y-W%W', created_at) as week,
      COUNT(*) as orders,
      ROUND(SUM(CASE WHEN status != 'cancelled' THEN grand_total ELSE 0 END), 2) as revenue
    FROM orders
    WHERE date(created_at) >= date('now', 'localtime', '-28 days')
    GROUP BY week
    ORDER BY week ASC
  `).all();

  // Monthly breakdown
  const monthlySeries = db.prepare(`
    SELECT
      strftime('%Y-%m', created_at) as month,
      COUNT(*) as orders,
      ROUND(SUM(CASE WHEN status != 'cancelled' THEN grand_total ELSE 0 END), 2) as revenue
    FROM orders
    GROUP BY month
    ORDER BY month ASC
    LIMIT 12
  `).all();

  // Best-selling food items
  const bestSellers = db.prepare(`
    SELECT
      oi.name,
      SUM(oi.quantity) as total_qty,
      ROUND(SUM(oi.line_total), 2) as total_revenue
    FROM order_items oi
    JOIN orders o ON o.id = oi.order_id
    WHERE o.status != 'cancelled'
    GROUP BY oi.name
    ORDER BY total_qty DESC
    LIMIT 8
  `).all();

  // Payment method split
  const paymentSplit = db.prepare(`
    SELECT
      UPPER(payment_method) as method,
      COUNT(*) as count,
      ROUND(SUM(grand_total), 2) as amount
    FROM orders
    WHERE status != 'cancelled'
    GROUP BY payment_method
  `).all();

  // Order type split
  const orderTypeSplit = db.prepare(`
    SELECT
      order_type,
      COUNT(*) as count,
      ROUND(SUM(grand_total), 2) as amount
    FROM orders
    WHERE status != 'cancelled'
    GROUP BY order_type
  `).all();

  // Category revenue share
  const categorySales = db.prepare(`
    SELECT
      COALESCE(c.name, 'Other') as category,
      SUM(oi.quantity) as qty,
      ROUND(SUM(oi.line_total), 2) as revenue
    FROM order_items oi
    JOIN orders o ON o.id = oi.order_id
    LEFT JOIN menu_items m ON m.id = oi.menu_item_id
    LEFT JOIN categories c ON c.slug = m.category_slug
    WHERE o.status != 'cancelled'
    GROUP BY category
    ORDER BY revenue DESC
    LIMIT 7
  `).all();

  // Inventory snapshot
  const menuStats = db.prepare(`
    SELECT
      COUNT(*) as total_items,
      COALESCE(SUM(CASE WHEN is_available = 1 THEN 1 ELSE 0 END), 0) as available_items
    FROM menu_items
  `).get();

  res.json({
    kpis: {
      total_orders: totals.total_orders,
      total_revenue: Math.round(totals.total_revenue * 100) / 100,
      collected_revenue: Math.round(totals.collected_revenue * 100) / 100,
      pending_orders: totals.pending_orders,
      completed_orders: totals.completed_orders,
      avg_order_value: Math.round(totals.avg_order_value * 100) / 100,
      today_orders: today.orders,
      today_revenue: Math.round(today.revenue * 100) / 100,
      week_orders: thisWeek.orders,
      week_revenue: Math.round(thisWeek.revenue * 100) / 100,
      month_orders: thisMonth.orders,
      month_revenue: Math.round(thisMonth.revenue * 100) / 100,
      total_menu_items: menuStats.total_items,
      available_menu_items: menuStats.available_items,
    },
    dailySeries,
    weeklySeries,
    monthlySeries,
    bestSellers,
    paymentSplit,
    orderTypeSplit,
    categorySales,
  });
});

module.exports = router;
