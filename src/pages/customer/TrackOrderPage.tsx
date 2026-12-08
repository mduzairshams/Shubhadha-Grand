import React, { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  CheckCircle2,
  ChefHat,
  Flame,
  Search,
  Sparkles,
  Utensils,
  XCircle,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { OrderStatus } from '../../types';
import { VegIndicator } from '../../components/common/VegIndicator';

type CustomerStage = 'Order Placed' | 'Preparing' | 'Completed';

const CUSTOMER_STAGES: CustomerStage[] = [
  'Order Placed',
  'Preparing',
  'Completed',
];

function mapOrderStatusToCustomerStage(status: OrderStatus): CustomerStage {
  if (status === 'Completed') return 'Completed';
  if (status === 'Preparing' || status === 'Ready to Serve') {
    return 'Preparing';
  }
  return 'Order Placed';
}

export const TrackOrderPage: React.FC = () => {
  const { orders } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();
  const paramId = searchParams.get('orderId');

  const [query, setQuery] = useState(paramId ?? orders[0]?.id ?? '');
  const [selectedId, setSelectedId] = useState(paramId ?? orders[0]?.id ?? '');

  useEffect(() => {
    if (paramId) {
      setQuery(paramId);
      setSelectedId(paramId);
    }
  }, [paramId]);

  const activeOrder = orders.find(
    (o) => o.id.toLowerCase() === selectedId.trim().toLowerCase()
  );

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSelectedId(query.trim());
    if (query.trim()) {
      setSearchParams({ orderId: query.trim() }, { replace: true });
    }
  };

  const customerStage = activeOrder
    ? mapOrderStatusToCustomerStage(activeOrder.orderStatus)
    : 'Order Placed';
  const currentStepIdx = CUSTOMER_STAGES.indexOf(customerStage);

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12 animate-fade-in">
      <div className="text-center">
        <p className="text-xs font-semibold tracking-widest text-[#C49A52] uppercase">
          Live Kitchen Status
        </p>
        <h1 className="mt-1.5 font-serif text-3xl font-bold text-[#171717] sm:text-4xl">
          Track Your Order
        </h1>
        <p className="mt-2 text-sm text-[#6B6661]">
          Follow your order in real time and play a quick game while our chefs
          cook.
        </p>
      </div>

      {/* Search Form */}
      <form
        onSubmit={handleSearch}
        className="mx-auto mt-6 flex max-w-lg gap-2.5"
      >
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6B6661]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Enter Order ID (e.g. SG-1044)"
            className="h-12 w-full rounded-xl border border-[#171717]/15 bg-white pr-4 pl-10 text-sm font-medium text-[#171717] focus:border-[#C49A52] focus:outline-none"
          />
        </div>
        <button
          type="submit"
          className="h-12 rounded-xl bg-[#651F2B] px-6 text-sm font-semibold text-white transition hover:bg-[#7D2837]"
        >
          Track
        </button>
      </form>

      {/* Recent Orders Quick Switcher */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
        <span className="text-xs font-medium text-[#6B6661]">
          Recent orders:
        </span>
        {orders.slice(0, 5).map((o) => (
          <button
            key={o.id}
            onClick={() => {
              setQuery(o.id);
              setSelectedId(o.id);
              setSearchParams({ orderId: o.id }, { replace: true });
            }}
            className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
              activeOrder?.id === o.id
                ? 'bg-[#171717] text-[#C49A52]'
                : 'border border-[#171717]/12 bg-white text-[#171717] hover:bg-[#FAF7F0]'
            }`}
          >
            {o.id} ({o.tableNumber})
          </button>
        ))}
      </div>

      {/* Order Status Card (Always visible above mini-game) */}
      {!activeOrder ? (
        <div className="mt-8 rounded-3xl border border-[#171717]/8 bg-white p-10 text-center">
          <Utensils className="mx-auto h-10 w-10 text-[#C49A52]" />
          <h2 className="mt-4 font-serif text-2xl font-bold text-[#171717]">
            Order ID not found
          </h2>
          <p className="mt-1 text-sm text-[#6B6661]">
            Please check the Order ID or choose one of the recent orders above.
          </p>
        </div>
      ) : (
        <div className="mt-8 overflow-hidden rounded-3xl border border-[#171717]/8 bg-white shadow-xs">
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-100 bg-[#171717] px-6 py-5 text-white">
            <div>
              <p className="text-xs font-medium text-[#C49A52]">
                Order {activeOrder.id}
              </p>
              <h2 className="mt-0.5 font-serif text-2xl font-bold">
                {activeOrder.tableNumber}
              </h2>
            </div>
            <span className="rounded-full bg-[#C49A52] px-3.5 py-1.5 text-xs font-bold text-[#171717]">
              {activeOrder.orderStatus === 'Cancelled'
                ? 'Cancelled'
                : customerStage}
            </span>
          </div>

          <div className="p-6 sm:p-8">
            {activeOrder.orderStatus === 'Cancelled' ? (
              <div className="flex items-center gap-3 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-rose-800">
                <XCircle className="h-6 w-6 shrink-0" />
                <div>
                  <p className="text-sm font-bold">Order Cancelled</p>
                  <p className="text-xs">
                    This order was cancelled by the restaurant staff.
                  </p>
                </div>
              </div>
            ) : (
              <>
                {/* 3 Simple Stages */}
                <div className="grid grid-cols-3 gap-3">
                  {CUSTOMER_STAGES.map((stage, idx) => {
                    const isDone = currentStepIdx >= idx;
                    const isCurrent = currentStepIdx === idx;
                    const Icon =
                      stage === 'Order Placed'
                        ? CheckCircle2
                        : stage === 'Preparing'
                        ? ChefHat
                        : Sparkles;

                    return (
                      <div
                        key={stage}
                        className="flex flex-col items-center text-center"
                      >
                        <div
                          className={`flex h-12 w-12 items-center justify-center rounded-full border-2 transition ${
                            isCurrent
                              ? 'border-[#651F2B] bg-[#651F2B] text-white shadow-md'
                              : isDone
                              ? 'border-emerald-600 bg-emerald-600 text-white'
                              : 'border-neutral-200 bg-[#FAF7F0] text-neutral-400'
                          }`}
                        >
                          <Icon
                            className={`h-5 w-5 ${
                              isCurrent && stage === 'Preparing'
                                ? 'animate-bounce'
                                : ''
                            }`}
                          />
                        </div>
                        <p
                          className={`mt-2 text-xs font-bold sm:text-sm ${
                            isDone ? 'text-[#171717]' : 'text-neutral-400'
                          }`}
                        >
                          {stage}
                        </p>
                      </div>
                    );
                  })}
                </div>

                {/* Stage-specific Visual Banner */}
                <div className="mt-6 rounded-2xl border border-[#C49A52]/25 bg-[#FAF7F0] p-5 text-center">
                  {customerStage === 'Order Placed' && (
                    <div>
                      <p className="font-serif text-xl font-bold text-[#171717]">
                        Order Confirmed for {activeOrder.tableNumber}
                      </p>
                      <p className="mt-1 text-xs text-[#6B6661] sm:text-sm">
                        Order <strong>{activeOrder.id}</strong> has been
                        received by our kitchen. Preparation will begin shortly!
                      </p>
                    </div>
                  )}

                  {customerStage === 'Preparing' && (
                    <div className="flex flex-col items-center">
                      <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-[#651F2B]/10 text-[#651F2B]">
                        <ChefHat className="h-8 w-8 animate-bounce" />
                        <span className="absolute -top-1 right-1 h-2.5 w-2.5 animate-ping rounded-full bg-[#C49A52]" />
                      </div>
                      <p className="mt-3 font-serif text-2xl font-bold text-[#171717]">
                        Our Chefs Are Cooking Your Meal...
                      </p>
                      <p className="mt-1 text-xs text-[#6B6661] sm:text-sm">
                        Fresh spices and slow-simmered flavours are underway for{' '}
                        <strong>{activeOrder.tableNumber}</strong>.
                      </p>
                    </div>
                  )}

                  {customerStage === 'Completed' && (
                    <div className="flex flex-col items-center animate-fade-in-up">
                      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                        <Sparkles className="h-8 w-8 animate-pulse" />
                      </div>
                      <p className="mt-3 font-serif text-2xl font-bold text-emerald-800">
                        Your order is ready!
                      </p>
                      <p className="mt-1 text-xs text-[#6B6661] sm:text-sm">
                        Enjoy your meal at{' '}
                        <strong>{activeOrder.tableNumber}</strong>. Thank you
                        for dining at Shubhadha Grand!
                      </p>
                    </div>
                  )}
                </div>
              </>
            )}

            {/* Items & Billing */}
            <div className="mt-7 grid gap-6 border-t border-neutral-100 pt-6 md:grid-cols-2">
              <div>
                <h3 className="text-xs font-semibold tracking-wider text-[#6B6661] uppercase">
                  Ordered Dishes
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {activeOrder.items.map((item) => (
                    <li
                      key={item.menuItemId}
                      className="flex items-center justify-between text-sm"
                    >
                      <div className="flex items-center gap-2">
                        <VegIndicator isVeg={item.isVeg} size="sm" />
                        <span className="font-medium text-[#171717]">
                          {item.name}
                        </span>
                        <span className="text-xs text-[#6B6661]">
                          × {item.quantity}
                        </span>
                      </div>
                      <span className="font-semibold text-[#171717]">
                        ₹{item.price * item.quantity}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl bg-[#FAF7F0] p-4 text-sm">
                <h3 className="text-xs font-semibold tracking-wider text-[#6B6661] uppercase">
                  Bill Summary
                </h3>
                <div className="mt-3 space-y-1.5">
                  <div className="flex justify-between text-[#6B6661]">
                    <span>Subtotal</span>
                    <span>₹{activeOrder.subtotal}</span>
                  </div>
                  <div className="flex justify-between text-[#6B6661]">
                    <span>GST</span>
                    <span>₹{activeOrder.tax}</span>
                  </div>
                  <div className="flex justify-between border-t border-neutral-200 pt-2 font-bold text-[#171717]">
                    <span>Total</span>
                    <span>₹{activeOrder.total}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 text-center">
              <Link
                to="/menu"
                className="text-xs font-semibold text-[#651F2B] hover:underline"
              >
                + Add another order from {activeOrder.tableNumber}
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Mirchi Catch Challenge Card */}
      <div className="mt-6 flex flex-col items-center justify-between gap-4 rounded-3xl border border-[#C49A52]/35 bg-white p-5 shadow-xs sm:flex-row sm:p-6">
        <div className="flex items-center gap-3.5 text-center sm:text-left">
          <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FAF7F0] text-[#651F2B] sm:flex">
            <Flame className="h-6 w-6 text-[#C49A52]" />
          </div>
          <div>
            <h3 className="font-serif text-xl font-bold text-[#171717]">
              Waiting for your food? Play Mirchi Catch Challenge! 🌶️
            </h3>
            <p className="mt-0.5 text-xs text-[#6B6661]">
              Catch green chillies, dodge the red ones, and beat your personal
              high score.
            </p>
          </div>
        </div>
        <Link
          to={
            activeOrder
              ? `/mirchi-catch?orderId=${encodeURIComponent(activeOrder.id)}`
              : '/mirchi-catch'
          }
          className="inline-flex h-11 shrink-0 items-center gap-2 rounded-xl bg-[#171717] px-5 text-xs font-bold text-[#C49A52] transition hover:bg-[#2A2A2A]"
        >
          Play Now 🌶️
        </Link>
      </div>
    </div>
  );
};
