import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CheckCircle2, Clock, Flame, MapPin, Utensils } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { VegIndicator } from '../../components/common/VegIndicator';

export const OrderSuccessPage: React.FC = () => {
  const { orders } = useApp();
  const [searchParams] = useSearchParams();
  const orderId = searchParams.get('orderId');
  const [showInvite, setShowInvite] = useState(true);

  const order = orders.find((o) => o.id === orderId) ?? orders[0];

  if (!order) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center">
        <h1 className="font-serif text-3xl font-bold">Order not found</h1>
        <Link
          to="/menu"
          className="mt-4 inline-block rounded-xl bg-[#651F2B] px-6 py-3 text-sm font-semibold text-white"
        >
          Return to Menu
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6 lg:py-16 animate-fade-in-up">
      <div className="overflow-hidden rounded-3xl border border-[#171717]/10 bg-white shadow-sm">
        <div className="bg-[#171717] px-6 py-8 text-center text-white">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
            <CheckCircle2 className="h-9 w-9" />
          </div>
          <p className="mt-4 text-xs font-semibold tracking-widest text-[#C49A52] uppercase">
            Order Placed Successfully
          </p>
          <h1 className="mt-1 font-serif text-3xl font-bold sm:text-4xl">
            Sent to the Kitchen!
          </h1>
          <p className="mt-2 text-sm text-white/75">
            Sit back and relax at{' '}
            <strong className="text-white">{order.tableNumber}</strong>. You can
            track your order or play a quick game while you wait.
          </p>
        </div>

        <div className="p-6 sm:p-8">
          <div className="grid grid-cols-3 gap-3 rounded-2xl bg-[#FAF7F0] p-4 text-center sm:text-left">
            <div>
              <p className="text-[11px] font-semibold text-[#6B6661] uppercase">
                Order ID
              </p>
              <p className="mt-0.5 text-sm font-bold text-[#171717]">
                {order.id}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-semibold text-[#6B6661] uppercase">
                Table Number
              </p>
              <p className="mt-0.5 text-sm font-bold text-[#651F2B]">
                {order.tableNumber}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-semibold text-[#6B6661] uppercase">
                Status
              </p>
              <p className="mt-0.5 text-sm font-bold text-emerald-700">
                Order Placed
              </p>
            </div>
          </div>

          {/* Ordered Items */}
          <div className="mt-6 border-t border-neutral-100 pt-5">
            <p className="text-xs font-semibold tracking-wider text-[#6B6661] uppercase">
              Ordered Dishes
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              {order.items.map((item) => (
                <li
                  key={item.menuItemId}
                  className="flex items-center justify-between"
                >
                  <span className="flex items-center gap-2">
                    <VegIndicator isVeg={item.isVeg} size="sm" />
                    <span className="font-medium text-[#171717]">
                      {item.name}
                    </span>
                    <span className="text-xs text-[#6B6661]">
                      × {item.quantity}
                    </span>
                  </span>
                  <span className="font-semibold text-[#171717]">
                    ₹{item.price * item.quantity}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex items-center justify-between border-t border-dashed border-neutral-200 pt-3 text-base font-bold text-[#171717]">
              <span>Total (incl. GST)</span>
              <span>₹{order.total}</span>
            </div>
          </div>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link
              to={`/track-order?orderId=${encodeURIComponent(order.id)}`}
              className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-[#651F2B] text-sm font-semibold text-white transition hover:bg-[#7D2837]"
            >
              <Clock className="h-4 w-4" />
              Track Order &amp; Play While You Wait
            </Link>
            <Link
              to="/menu"
              className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-xl border border-[#171717]/15 text-sm font-semibold text-[#171717] transition hover:bg-[#FAF7F0]"
            >
              <Utensils className="h-4 w-4" />
              Order More Dishes
            </Link>
          </div>

          <p className="mt-5 flex items-center justify-center gap-1.5 text-xs text-[#6B6661]">
            <MapPin className="h-3.5 w-3.5 text-[#C49A52]" />
            Shubhadha Grand • Vinayak Nagar, Nizamabad
          </p>
        </div>
      </div>

      {/* Mirchi Catch Challenge Invitation */}
      {showInvite && (
        <div className="mt-6 overflow-hidden rounded-3xl border border-[#C49A52]/40 bg-gradient-to-br from-[#171717] to-[#261619] p-6 text-center text-white shadow-lg sm:p-8 animate-fade-in-up">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#C49A52]/20 text-[#C49A52]">
            <Flame className="h-6 w-6" />
          </div>
          <h2 className="mt-3 font-serif text-2xl font-bold sm:text-3xl">
            Your order is confirmed! 🎉
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-white/85">
            While our chefs prepare your food, why not take the{' '}
            <strong className="text-[#C49A52]">Mirchi Catch Challenge</strong>?
          </p>
          <p className="mt-1 text-xs text-white/70">
            Catch the green chillies. Avoid the red ones. Beat your own high
            score!
          </p>

          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              to={`/mirchi-catch?orderId=${encodeURIComponent(order.id)}`}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#C49A52] px-6 text-sm font-bold text-[#171717] transition hover:bg-[#D4AD66]"
            >
              Play Now 🌶️
            </Link>
            <button
              type="button"
              onClick={() => setShowInvite(false)}
              className="inline-flex h-11 items-center justify-center rounded-xl border border-white/20 bg-white/5 px-6 text-sm font-semibold text-white/85 transition hover:bg-white/10"
            >
              Maybe Later
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
