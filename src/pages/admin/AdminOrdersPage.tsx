import React, { useMemo, useState } from 'react';
import { CheckCircle2, ChefHat, Eye, Search } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { OrderStatus } from '../../types';
import { OrderDetailsDrawer } from '../../components/admin/OrderDetailsDrawer';

const STATUS_BADGE: Record<OrderStatus, string> = {
  'New Order': 'bg-amber-100 text-amber-800',
  Accepted: 'bg-sky-100 text-sky-800',
  Preparing: 'bg-purple-100 text-purple-800',
  'Ready to Serve': 'bg-emerald-100 text-emerald-800',
  Completed: 'bg-neutral-100 text-neutral-700',
  Cancelled: 'bg-rose-100 text-rose-700',
};

export const AdminOrdersPage: React.FC = () => {
  const { orders, updateOrderStatus } = useApp();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | OrderStatus>('All');
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);

  const selectedOrder =
    orders.find((o) => o.id === selectedOrderId) ?? null;

  const filtered = useMemo(() => {
    return orders.filter((o) => {
      if (statusFilter !== 'All' && o.orderStatus !== statusFilter) {
        return false;
      }
      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          o.id.toLowerCase().includes(q) ||
          o.tableNumber.toLowerCase().includes(q) ||
          o.items.some((i) => i.name.toLowerCase().includes(q))
        );
      }
      return true;
    });
  }, [orders, statusFilter, search]);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-serif text-3xl font-bold text-[#171717]">
            Order Management
          </h1>
          <p className="mt-1 text-sm text-[#6B6661]">
            Manage incoming table QR orders and update kitchen status in real
            time.
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6B6661]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search order ID, table, dish..."
            className="h-11 w-full rounded-xl border border-[#171717]/12 bg-white pr-4 pl-10 text-sm focus:border-[#C49A52] focus:outline-none"
          />
        </div>
      </div>

      {/* Status Tabs */}
      <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
        {(
          [
            'All',
            'New Order',
            'Accepted',
            'Preparing',
            'Ready to Serve',
            'Completed',
            'Cancelled',
          ] as const
        ).map((st) => (
          <button
            key={st}
            onClick={() => setStatusFilter(st)}
            className={`shrink-0 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
              statusFilter === st
                ? 'bg-[#171717] text-[#C49A52]'
                : 'border border-[#171717]/10 bg-white text-[#6B6661] hover:text-[#171717]'
            }`}
          >
            {st}
          </button>
        ))}
      </div>

      {/* Orders Grid */}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((order) => (
          <div
            key={order.id}
            className={`flex flex-col justify-between rounded-2xl border bg-white p-5 shadow-xs ${
              order.orderStatus === 'New Order'
                ? 'border-amber-300 ring-1 ring-amber-200'
                : 'border-[#171717]/8'
            }`}
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="rounded-xl bg-[#651F2B] px-3 py-1 text-xs font-bold text-white">
                    {order.tableNumber}
                  </span>
                  <span className="text-base font-bold text-[#171717]">
                    {order.id}
                  </span>
                </div>
                <span
                  className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                    STATUS_BADGE[order.orderStatus]
                  }`}
                >
                  {order.orderStatus}
                </span>
              </div>

              <p className="mt-2 text-xs text-[#6B6661]">
                {new Date(order.createdAt).toLocaleString('en-IN', {
                  day: 'numeric',
                  month: 'short',
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </p>

              <div className="mt-3 space-y-1 border-t border-neutral-100 pt-3 text-xs text-[#171717]">
                {order.items.map((item) => (
                  <div
                    key={item.menuItemId}
                    className="flex justify-between gap-2"
                  >
                    <span className="truncate">
                      {item.quantity}× {item.name}
                    </span>
                    <span className="shrink-0 font-semibold text-[#6B6661]">
                      ₹{item.price * item.quantity}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-neutral-100 pt-3.5">
              <div>
                <p className="text-xs text-[#6B6661]">
                  Sub: ₹{order.subtotal} • Tax: ₹{order.tax}
                </p>
                <p className="text-base font-bold text-[#171717]">
                  Total: ₹{order.total}
                </p>
              </div>

              <div className="flex items-center gap-2">
                {(order.orderStatus === 'New Order' ||
                  order.orderStatus === 'Accepted') && (
                  <button
                    onClick={() => updateOrderStatus(order.id, 'Preparing')}
                    className="inline-flex items-center gap-1 rounded-xl bg-amber-600 px-3 py-2 text-xs font-semibold text-white hover:bg-amber-700"
                  >
                    <ChefHat className="h-3.5 w-3.5" />
                    Prepare
                  </button>
                )}
                {(order.orderStatus === 'Preparing' ||
                  order.orderStatus === 'Ready to Serve') && (
                  <button
                    onClick={() => updateOrderStatus(order.id, 'Completed')}
                    className="inline-flex items-center gap-1 rounded-xl bg-[#171717] px-3 py-2 text-xs font-semibold text-white hover:bg-[#2C2C2C]"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#C49A52]" />
                    Complete
                  </button>
                )}
                <button
                  onClick={() => setSelectedOrderId(order.id)}
                  className="inline-flex items-center gap-1 rounded-xl border border-neutral-200 px-3 py-2 text-xs font-semibold text-[#171717] hover:bg-[#FAF7F0]"
                >
                  <Eye className="h-3.5 w-3.5" />
                  View
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <OrderDetailsDrawer
        order={selectedOrder}
        onClose={() => setSelectedOrderId(null)}
      />
    </div>
  );
};
