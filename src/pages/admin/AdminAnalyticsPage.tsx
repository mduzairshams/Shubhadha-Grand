import React, { useMemo, useState } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useApp } from '../../context/AppContext';

type RangeKey = 'today' | '7d' | '30d';

const COLORS = ['#651F2B', '#C49A52', '#171717', '#4B5563', '#059669'];

export const AdminAnalyticsPage: React.FC = () => {
  const { orders, menu } = useApp();
  const [range, setRange] = useState<RangeKey>('7d');

  const revenueSeries = useMemo(() => {
    if (range === 'today') {
      return [
        { label: '11 AM', revenue: 1240, orders: 2 },
        { label: '1 PM', revenue: 4820, orders: 6 },
        { label: '3 PM', revenue: 3150, orders: 4 },
        { label: '6 PM', revenue: 2690, orders: 3 },
        { label: '8 PM', revenue: 6940, orders: 8 },
        { label: '10 PM', revenue: 4320, orders: 5 },
      ];
    }
    if (range === '7d') {
      return [
        { label: 'Mon', revenue: 18400, orders: 22 },
        { label: 'Tue', revenue: 21200, orders: 26 },
        { label: 'Wed', revenue: 19800, orders: 24 },
        { label: 'Thu', revenue: 24500, orders: 29 },
        { label: 'Fri', revenue: 31200, orders: 37 },
        { label: 'Sat', revenue: 42800, orders: 51 },
        { label: 'Sun', revenue: 46500, orders: 56 },
      ];
    }
    return [
      { label: 'Week 1', revenue: 162000, orders: 195 },
      { label: 'Week 2', revenue: 178500, orders: 214 },
      { label: 'Week 3', revenue: 191200, orders: 229 },
      { label: 'Week 4', revenue: 204400, orders: 245 },
    ];
  }, [range]);

  const statusBreakdown = useMemo(() => {
    const counts: Record<string, number> = {};
    orders.forEach((o) => {
      counts[o.orderStatus] = (counts[o.orderStatus] ?? 0) + 1;
    });
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, [orders]);

  const ordersByTable = useMemo(() => {
    const counts: Record<string, number> = {};
    orders.forEach((o) => {
      counts[o.tableNumber] = (counts[o.tableNumber] ?? 0) + 1;
    });
    return Object.entries(counts)
      .map(([table, count]) => ({ table, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 6);
  }, [orders]);

  const topDishes = useMemo(() => {
    const tally = new Map<string, number>();
    orders.forEach((o) => {
      o.items.forEach((i) => {
        tally.set(i.name, (tally.get(i.name) ?? 0) + i.quantity);
      });
    });
    return Array.from(tally.entries())
      .map(([name, qty]) => ({ name, qty }))
      .sort((a, b) => b.qty - a.qty)
      .slice(0, 6);
  }, [orders]);

  const popularCategories = useMemo(() => {
    const counts: Record<string, number> = {};
    menu.forEach((m) => {
      if (m.isBestSeller) {
        counts[m.category] = (counts[m.category] ?? 0) + 1;
      }
    });
    return Object.entries(counts)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);
  }, [menu]);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-serif text-3xl font-bold text-[#171717]">
            Analytics &amp; Insights
          </h1>
          <p className="mt-1 text-sm text-[#6B6661]">
            Illustrative performance metrics combining live table QR orders
            &amp; sample historical trends.
          </p>
        </div>

        <div className="inline-flex self-start rounded-xl border border-[#171717]/10 bg-white p-1">
          {(
            [
              { id: 'today', label: 'Today' },
              { id: '7d', label: 'Last 7 Days' },
              { id: '30d', label: 'Last 30 Days' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              onClick={() => setRange(tab.id)}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                range === tab.id
                  ? 'bg-[#171717] text-[#C49A52]'
                  : 'text-[#6B6661] hover:text-[#171717]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Row 1: Revenue & Orders Per Day */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-[#171717]/8 bg-white p-5 shadow-xs">
          <h2 className="font-serif text-xl font-bold text-[#171717]">
            Revenue Overview (₹)
          </h2>
          <div className="mt-4 h-68 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueSeries}>
                <defs>
                  <linearGradient id="goldFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#C49A52" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#C49A52" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
                <XAxis dataKey="label" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#651F2B"
                  strokeWidth={2.5}
                  fill="url(#goldFill)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl border border-[#171717]/8 bg-white p-5 shadow-xs">
          <h2 className="font-serif text-xl font-bold text-[#171717]">
            Orders Volume
          </h2>
          <div className="mt-4 h-68 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueSeries}>
                <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
                <XAxis dataKey="label" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="orders" fill="#171717" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Row 2: Order Status Breakdown & Orders by Table */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-[#171717]/8 bg-white p-5 shadow-xs">
          <h2 className="font-serif text-xl font-bold text-[#171717]">
            Order Status Breakdown
          </h2>
          <div className="mt-4 h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusBreakdown}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={52}
                  outerRadius={85}
                  paddingAngle={4}
                  label
                >
                  {statusBreakdown.map((_, idx) => (
                    <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl border border-[#171717]/8 bg-white p-5 shadow-xs">
          <h2 className="font-serif text-xl font-bold text-[#171717]">
            Top Ordering Tables
          </h2>
          <div className="mt-4 h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ordersByTable}>
                <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
                <XAxis dataKey="table" tick={{ fontSize: 12 }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="count" fill="#651F2B" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Row 3: Best-Selling Dishes & Popular Categories */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-[#171717]/8 bg-white p-5 shadow-xs">
          <h2 className="font-serif text-xl font-bold text-[#171717]">
            Best-Selling Dishes (Live Orders)
          </h2>
          <div className="mt-4 space-y-3">
            {topDishes.map((dish, idx) => (
              <div
                key={dish.name}
                className="flex items-center justify-between rounded-xl bg-[#FAF7F0] px-4 py-2.5 text-sm"
              >
                <span className="font-medium text-[#171717]">
                  <span className="mr-2 font-bold text-[#C49A52]">
                    #{idx + 1}
                  </span>
                  {dish.name}
                </span>
                <span className="font-bold text-[#651F2B]">
                  {dish.qty} ordered
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-[#171717]/8 bg-white p-5 shadow-xs">
          <h2 className="font-serif text-xl font-bold text-[#171717]">
            Popular Menu Categories
          </h2>
          <div className="mt-4 space-y-3">
            {popularCategories.map((cat) => (
              <div
                key={cat.name}
                className="flex items-center justify-between rounded-xl bg-[#FAF7F0] px-4 py-2.5 text-sm"
              >
                <span className="font-medium text-[#171717]">{cat.name}</span>
                <span className="rounded-full bg-white px-2.5 py-0.5 text-xs font-bold text-[#171717]">
                  {cat.count} best sellers
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
