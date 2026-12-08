import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChefHat,
  ClipboardList,
  Clock,
  Eye,
  IndianRupee,
  TrendingUp,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { Order, OrderStatus } from '../../types';
import { StatsCard } from '../../components/admin/StatsCard';
import { OrderDetailsDrawer } from '../../components/admin/OrderDetailsDrawer';

const STATUS_BADGE: Record<OrderStatus, string> = {
  'New Order': 'bg-amber-100 text-amber-800',
  Accepted: 'bg-sky-100 text-sky-800',
  Preparing: 'bg-purple-100 text-purple-800',
  'Ready to Serve': 'bg-emerald-100 text-emerald-800',
  Completed: 'bg-neutral-100 text-neutral-700',
  Cancelled: 'bg-rose-100 text-rose-700',
};

const FILTER_TABS: { label: string; value: 'All' | OrderStatus }[] = [
  { label: 'All Orders', value: 'All' },
  { label: 'New', value: 'New Order' },
  { label: 'Accepted', value: 'Accepted' },
  { label: 'Preparing', value: 'Preparing' },
  { label: 'Ready', value: 'Ready to Serve' },
  { label: 'Completed', value: 'Completed' },
  { label: 'Cancelled', value: 'Cancelled' },
];

export const AdminDashboardPage: React.FC = () => {
  const { orders, updateOrderStatus } = useApp();
  const [statusFilter, setStatusFilter] = useState<'All' | OrderStatus>('All');
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);

  const selectedOrder: Order | null =
    orders.find((o) => o.id === selectedOrderId) ?? null;

  const stats = useMemo(() => {
    const todayOrders = orders.filter((o) => {
      const d = new Date(o.createdAt);
      const now = new Date();
      return (
        d.getDate() === now.getDate() &&
        d.getMonth() === now.getMonth() &&
        d.getFullYear() === now.getFullYear()
      );
    });
    const activeOrders = orders.filter(
      (o) => o.orderStatus !== 'Completed' && o.orderStatus !== 'Cancelled'
    );
    const completedOrders = orders.filter(
      (o) => o.orderStatus === 'Completed'
    );
    const todayRevenue = todayOrders
      .filter((o) => o.orderStatus !== 'Cancelled')
      .reduce((sum, o) => sum + o.total, 0);
    const avgValue =
      todayOrders.length > 0
        ? Math.round(todayRevenue / todayOrders.length)
        : 0;

    return {
      totalToday: todayOrders.length,
      activeCount: activeOrders.length,
      completedCount: completedOrders.length,
      todayRevenue,
      avgValue,
    };
  }, [orders]);

  const filteredOrders = useMemo(() => {
    if (statusFilter === 'All') return orders;
    return orders.filter((o) => o.orderStatus === statusFilter);
  }, [orders, statusFilter]);

  const formatDateTime = (iso: string) =>
    new Date(iso).toLocaleString('en-IN', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    });

  return (
    <div className="space-y-7 animate-fade-in">
      <div>
        <h1 className="font-serif text-3xl font-bold text-[#171717]">
          Dashboard Overview
        </h1>
        <p className="mt-1 text-sm text-[#6B6661]">
          Live summary of Shubhadha Grand table orders and kitchen status.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        <StatsCard
          title="Total Orders Today"
          value={stats.totalToday}
          subtitle="All table QR orders"
          icon={ClipboardList}
          accent="charcoal"
        />
        <StatsCard
          title="Active Orders"
          value={stats.activeCount}
          subtitle="In kitchen / pending"
          icon={Clock}
          accent="burgundy"
        />
        <StatsCard
          title="Completed Orders"
          value={stats.completedCount}
          subtitle="Served & completed"
          icon={CheckCircle2}
          accent="emerald"
        />
        <StatsCard
          title="Today's Revenue"
          value={`₹${stats.todayRevenue.toLocaleString('en-IN')}`}
          subtitle="Demo sales total"
          icon={IndianRupee}
          accent="gold"
        />
        <StatsCard
          title="Avg. Order Value"
          value={`₹${stats.avgValue}`}
          subtitle="Per order today"
          icon={TrendingUp}
          accent="charcoal"
        />
      </div>

      {/* Recent Orders */}
      <div className="rounded-2xl border border-[#171717]/8 bg-white shadow-xs">
        <div className="flex flex-col gap-4 border-b border-neutral-100 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-serif text-2xl font-bold text-[#171717]">
              Incoming &amp; Recent Orders
            </h2>
            <p className="text-xs text-[#6B6661]">
              Table numbers are highlighted for instant kitchen dispatch.
            </p>
          </div>

          <div className="no-scrollbar flex gap-1.5 overflow-x-auto pb-1">
            {FILTER_TABS.map((tab) => (
              <button
                key={tab.value}
                onClick={() => setStatusFilter(tab.value)}
                className={`shrink-0 rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                  statusFilter === tab.value
                    ? 'bg-[#171717] text-[#C49A52]'
                    : 'bg-[#FAF7F0] text-[#6B6661] hover:text-[#171717]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Desktop Table */}
        <div className="hidden overflow-x-auto lg:block">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-neutral-100 bg-[#FAF7F0] text-xs font-semibold text-[#6B6661] uppercase">
              <tr>
                <th className="px-5 py-3.5">Order ID</th>
                <th className="px-4 py-3.5">Table Number</th>
                <th className="px-4 py-3.5">Date &amp; Time</th>
                <th className="px-4 py-3.5">Items</th>
                <th className="px-4 py-3.5">Total</th>
                <th className="px-4 py-3.5">Status</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {filteredOrders.map((order) => (
                <tr
                  key={order.id}
                  onClick={() => setSelectedOrderId(order.id)}
                  className={`cursor-pointer transition hover:bg-[#FAF7F0]/60 ${
                    order.orderStatus === 'New Order' ? 'bg-amber-50/35' : ''
                  }`}
                >
                  <td className="px-5 py-4 font-bold text-[#171717]">
                    {order.id}
                  </td>
                  <td className="px-4 py-4">
                    <span className="inline-flex rounded-xl bg-[#651F2B] px-3 py-1 text-xs font-bold text-white shadow-xs">
                      {order.tableNumber}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-xs text-[#6B6661]">
                    {formatDateTime(order.createdAt)}
                  </td>
                  <td className="px-4 py-4 text-xs text-[#171717]">
                    <p className="font-medium">
                      {order.items.reduce((s, i) => s + i.quantity, 0)} items
                    </p>
                    <p className="max-w-xs truncate text-[#6B6661]">
                      {order.items
                        .map((i) => `${i.quantity}× ${i.name}`)
                        .join(', ')}
                    </p>
                  </td>
                  <td className="px-4 py-4 font-bold text-[#171717]">
                    ₹{order.total}
                  </td>
                  <td className="px-4 py-4">
                    <span
                      className={`inline-block rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                        STATUS_BADGE[order.orderStatus]
                      }`}
                    >
                      {order.orderStatus}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-right">
                    <div
                      className="inline-flex items-center gap-1.5"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {(order.orderStatus === 'New Order' ||
                        order.orderStatus === 'Accepted') && (
                        <button
                          onClick={() =>
                            updateOrderStatus(order.id, 'Preparing')
                          }
                          className="inline-flex items-center gap-1 rounded-lg bg-amber-600 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-amber-700"
                        >
                          <ChefHat className="h-3.5 w-3.5" />
                          Start Preparing
                        </button>
                      )}
                      {(order.orderStatus === 'Preparing' ||
                        order.orderStatus === 'Ready to Serve') && (
                        <button
                          onClick={() =>
                            updateOrderStatus(order.id, 'Completed')
                          }
                          className="inline-flex items-center gap-1 rounded-lg bg-[#171717] px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-[#2C2C2C]"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5 text-[#C49A52]" />
                          Mark Completed
                        </button>
                      )}
                      <button
                        onClick={() => setSelectedOrderId(order.id)}
                        className="inline-flex items-center gap-1 rounded-lg border border-neutral-200 px-2.5 py-1.5 text-xs font-semibold text-[#171717] hover:bg-white"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        View
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="divide-y divide-neutral-100 lg:hidden">
          {filteredOrders.map((order) => (
            <div
              key={order.id}
              onClick={() => setSelectedOrderId(order.id)}
              className="cursor-pointer p-4 transition hover:bg-[#FAF7F0]/50"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="rounded-lg bg-[#651F2B] px-2.5 py-1 text-xs font-bold text-white">
                    {order.tableNumber}
                  </span>
                  <span className="text-sm font-bold text-[#171717]">
                    {order.id}
                  </span>
                </div>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                    STATUS_BADGE[order.orderStatus]
                  }`}
                >
                  {order.orderStatus}
                </span>
              </div>

              <div className="mt-2 flex items-center justify-between text-xs text-[#6B6661]">
                <span>{formatDateTime(order.createdAt)}</span>
                <span className="text-sm font-bold text-[#171717]">
                  ₹{order.total}
                </span>
              </div>
            </div>
          ))}
        </div>

        {filteredOrders.length === 0 && (
          <div className="p-10 text-center text-sm text-[#6B6661]">
            No orders match this status filter.
          </div>
        )}
      </div>

      <OrderDetailsDrawer
        order={selectedOrder}
        onClose={() => setSelectedOrderId(null)}
      />
    </div>
  );
};
