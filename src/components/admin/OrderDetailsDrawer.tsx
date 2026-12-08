import React from 'react';
import {
  CheckCircle2,
  ChefHat,
  Clock,
  Utensils,
  X,
  XCircle,
} from 'lucide-react';
import type { Order, OrderStatus } from '../../types';
import { useApp } from '../../context/AppContext';
import { VegIndicator } from '../common/VegIndicator';

interface OrderDetailsDrawerProps {
  order: Order | null;
  onClose: () => void;
}

const ALL_STATUSES: OrderStatus[] = [
  'New Order',
  'Accepted',
  'Preparing',
  'Ready to Serve',
  'Completed',
  'Cancelled',
];

export const OrderDetailsDrawer: React.FC<OrderDetailsDrawerProps> = ({
  order,
  onClose,
}) => {
  const { updateOrderStatus } = useApp();

  if (!order) return null;

  const isTerminal =
    order.orderStatus === 'Completed' || order.orderStatus === 'Cancelled';

  return (
    <div className="fixed inset-0 z-[85] flex justify-end bg-black/50 backdrop-blur-xs animate-fade-in">
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />
      <aside className="relative z-10 flex h-full w-full max-w-lg flex-col bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-neutral-100 bg-[#171717] px-6 py-4 text-white">
          <div>
            <p className="text-xs font-semibold text-[#C49A52]">
              Order {order.id}
            </p>
            <h2 className="font-serif text-2xl font-bold">
              {order.tableNumber}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="rounded-xl p-2 text-white/70 hover:bg-white/10 hover:text-white"
            aria-label="Close details"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 space-y-6 overflow-y-auto p-6">
          {/* Table & Time Info */}
          <div className="grid grid-cols-2 gap-4 rounded-2xl bg-[#FAF7F0] p-4 text-sm">
            <div>
              <p className="text-[11px] font-semibold text-[#6B6661] uppercase">
                Table Destination
              </p>
              <p className="mt-0.5 text-base font-bold text-[#651F2B]">
                {order.tableNumber}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-semibold text-[#6B6661] uppercase">
                Current Status
              </p>
              <p className="mt-0.5 font-bold text-[#171717]">
                {order.orderStatus}
              </p>
            </div>
            <div className="col-span-2">
              <p className="text-[11px] font-semibold text-[#6B6661] uppercase">
                Order Date &amp; Time
              </p>
              <p className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-[#171717]">
                <Clock className="h-3.5 w-3.5 text-[#C49A52]" />
                {new Date(order.createdAt).toLocaleString('en-IN', {
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </p>
            </div>
          </div>

          {order.specialInstructions && (
            <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 text-xs text-amber-900">
              <span className="font-bold">Kitchen Instructions: </span>
              {order.specialInstructions}
            </div>
          )}

          {/* Ordered Items */}
          <div>
            <h3 className="text-xs font-semibold tracking-wider text-[#6B6661] uppercase">
              Ordered Items ({order.items.length})
            </h3>
            <div className="mt-3 divide-y divide-neutral-100 rounded-2xl border border-neutral-100">
              {order.items.map((item) => (
                <div
                  key={item.menuItemId}
                  className="flex items-center justify-between px-4 py-3 text-sm"
                >
                  <div className="flex items-center gap-2.5">
                    <VegIndicator isVeg={item.isVeg} size="sm" />
                    <div>
                      <p className="font-semibold text-[#171717]">
                        {item.name}
                      </p>
                      <p className="text-xs text-[#6B6661]">
                        ₹{item.price} × {item.quantity}
                      </p>
                    </div>
                  </div>
                  <span className="font-bold text-[#171717]">
                    ₹{item.price * item.quantity}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Totals */}
          <div className="space-y-1.5 rounded-2xl border border-neutral-100 bg-[#FAF7F0] p-4 text-sm">
            <div className="flex justify-between text-[#6B6661]">
              <span>Subtotal</span>
              <span>₹{order.subtotal}</span>
            </div>
            <div className="flex justify-between text-[#6B6661]">
              <span>GST</span>
              <span>₹{order.tax}</span>
            </div>
            <div className="flex justify-between border-t border-neutral-200 pt-2 text-base font-bold text-[#171717]">
              <span>Final Total</span>
              <span>₹{order.total}</span>
            </div>
          </div>

          {/* Primary Actions */}
          <div>
            <h3 className="text-xs font-semibold tracking-wider text-[#6B6661] uppercase">
              Quick Actions
            </h3>
            <div className="mt-3 grid grid-cols-2 gap-2.5">
              <button
                onClick={() => updateOrderStatus(order.id, 'Preparing')}
                disabled={isTerminal || order.orderStatus === 'Preparing'}
                className="inline-flex h-11 items-center justify-center gap-1.5 rounded-xl bg-amber-600 text-xs font-semibold text-white transition hover:bg-amber-700 disabled:opacity-40"
              >
                <ChefHat className="h-4 w-4" />
                Start Preparing
              </button>

              <button
                onClick={() => updateOrderStatus(order.id, 'Completed')}
                disabled={isTerminal}
                className="inline-flex h-11 items-center justify-center gap-1.5 rounded-xl bg-[#171717] text-xs font-semibold text-white transition hover:bg-[#2C2C2C] disabled:opacity-40"
              >
                <CheckCircle2 className="h-4 w-4 text-[#C49A52]" />
                Mark as Completed
              </button>
            </div>

            {/* Full Status Dropdown */}
            <div className="mt-4">
              <label className="block text-[11px] font-semibold tracking-wider text-[#6B6661] uppercase">
                Or Set Specific Status
              </label>
              <div className="mt-1.5 flex gap-2">
                <select
                  value={order.orderStatus}
                  onChange={(e) =>
                    updateOrderStatus(order.id, e.target.value as OrderStatus)
                  }
                  className="h-10 flex-1 rounded-xl border border-[#171717]/15 bg-[#FAF7F0] px-3 text-xs font-semibold text-[#171717]"
                >
                  {ALL_STATUSES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>

                {!isTerminal && (
                  <button
                    onClick={() => updateOrderStatus(order.id, 'Cancelled')}
                    className="inline-flex h-10 items-center gap-1 rounded-xl border border-rose-200 px-3 text-xs font-semibold text-rose-600 hover:bg-rose-50"
                  >
                    <XCircle className="h-3.5 w-3.5" />
                    Cancel
                  </button>
                )}
              </div>
            </div>

            <p className="mt-3 flex items-center gap-1.5 text-[11px] text-[#6B6661]">
              <Utensils className="h-3 w-3 text-[#C49A52]" />
              Customer tracking updates automatically when status changes.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
};
