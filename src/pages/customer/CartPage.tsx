import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  Utensils,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { FoodImage } from '../../components/common/FoodImage';
import { VegIndicator } from '../../components/common/VegIndicator';
import { ConfirmDialog } from '../../components/common/ConfirmDialog';

export const CartPage: React.FC = () => {
  const {
    cart,
    menu,
    cartSubtotal,
    settings,
    tableNumber,
    updateCartQuantity,
    removeFromCart,
    clearCart,
  } = useApp();
  const navigate = useNavigate();
  const [confirmClear, setConfirmClear] = useState(false);

  const detailedItems = cart
    .map((c) => {
      const item = menu.find((m) => m.id === c.menuItemId);
      return item ? { ...item, quantity: c.quantity } : null;
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  const gstAmount = Math.round((cartSubtotal * settings.gstPercentage) / 100);
  const grandTotal = cartSubtotal + gstAmount;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12 animate-fade-in">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link
            to="/menu"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#651F2B] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Continue Browsing Menu
          </Link>
          <div className="mt-2 flex flex-wrap items-center gap-3">
            <h1 className="font-serif text-3xl font-bold text-[#171717] sm:text-4xl">
              Your Order Cart
            </h1>
            {tableNumber && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C49A52]/40 bg-white px-3.5 py-1 text-xs font-bold text-[#651F2B]">
                <Utensils className="h-3.5 w-3.5 text-[#C49A52]" />
                {tableNumber}
              </span>
            )}
          </div>
        </div>

        {detailedItems.length > 0 && (
          <button
            onClick={() => setConfirmClear(true)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-white px-3.5 py-2 text-xs font-semibold text-rose-600 transition hover:bg-rose-50"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Clear Cart
          </button>
        )}
      </div>

      {detailedItems.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-[#171717]/8 bg-white px-6 py-16 text-center shadow-xs">
          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-[#FAF7F0]">
            <ShoppingBag className="h-10 w-10 text-[#C49A52]" />
          </div>
          <h2 className="mt-6 font-serif text-3xl font-bold text-[#171717]">
            Your cart is currently empty
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#6B6661]">
            Looks like you haven't added any dishes yet. Browse our signature
            biryanis, starters, and curries to start your order.
          </p>
          <Link
            to="/menu"
            className="mt-7 inline-flex h-12 items-center gap-2 rounded-xl bg-[#651F2B] px-7 text-sm font-semibold text-white transition hover:bg-[#7D2837]"
          >
            Explore Digital Menu
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-8 lg:grid-cols-3">
          {/* Cart Items */}
          <div className="space-y-4 lg:col-span-2">
            {detailedItems.map((item) => (
              <div
                key={item.id}
                className="flex flex-col gap-4 rounded-2xl border border-[#171717]/8 bg-white p-4 shadow-xs sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-center gap-4">
                  <FoodImage
                    src={item.image}
                    alt={item.name}
                    className="h-20 w-20 shrink-0 rounded-xl object-cover"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <VegIndicator isVeg={item.isVeg} size="sm" />
                      <h3 className="font-serif text-xl font-semibold text-[#171717]">
                        {item.name}
                      </h3>
                    </div>
                    <p className="mt-0.5 text-xs text-[#6B6661]">
                      {item.category}
                    </p>
                    <p className="mt-1.5 text-sm font-semibold text-[#171717]">
                      ₹{item.price}{' '}
                      <span className="text-xs font-normal text-[#6B6661]">
                        per portion
                      </span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 border-t border-neutral-100 pt-3 sm:border-0 sm:pt-0">
                  <div className="flex items-center overflow-hidden rounded-xl border border-[#171717]/15 bg-[#FAF7F0]">
                    <button
                      onClick={() =>
                        updateCartQuantity(item.id, item.quantity - 1)
                      }
                      className="flex h-10 w-10 items-center justify-center hover:bg-white"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="min-w-[2.25rem] text-center text-sm font-bold">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() =>
                        updateCartQuantity(item.id, item.quantity + 1)
                      }
                      className="flex h-10 w-10 items-center justify-center hover:bg-white"
                      aria-label="Increase quantity"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="min-w-[4.5rem] text-right text-base font-bold text-[#171717]">
                      ₹{item.price * item.quantity}
                    </span>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="rounded-lg p-2 text-neutral-400 transition hover:bg-rose-50 hover:text-rose-600"
                      aria-label={`Remove ${item.name}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary Card */}
          <div>
            <div className="sticky top-24 rounded-3xl border border-[#171717]/8 bg-white p-6 shadow-xs">
              <h2 className="font-serif text-2xl font-bold text-[#171717]">
                Order Summary
              </h2>

              <div className="mt-4 flex items-center justify-between rounded-xl bg-[#FAF7F0] px-3.5 py-2.5 text-xs">
                <span className="font-medium text-[#6B6661]">Table Number</span>
                <span className="font-bold text-[#651F2B]">
                  {tableNumber || 'Select at Checkout'}
                </span>
              </div>

              <div className="mt-5 space-y-3 text-sm">
                <div className="flex justify-between text-[#6B6661]">
                  <span>Item Subtotal</span>
                  <span className="font-medium text-[#171717]">
                    ₹{cartSubtotal}
                  </span>
                </div>
                <div className="flex justify-between text-[#6B6661]">
                  <span>Demo GST ({settings.gstPercentage}%)</span>
                  <span className="font-medium text-[#171717]">
                    ₹{gstAmount}
                  </span>
                </div>

                <div className="border-t border-dashed border-neutral-200 pt-3">
                  <div className="flex justify-between text-lg font-bold text-[#171717]">
                    <span>Estimated Total</span>
                    <span>₹{grandTotal}</span>
                  </div>
                  <p className="mt-1 text-[11px] text-[#6B6661]">
                    {settings.demoPricingNotice}
                  </p>
                </div>
              </div>

              <button
                onClick={() => navigate('/checkout')}
                className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#651F2B] text-sm font-semibold text-white transition hover:bg-[#7D2837]"
              >
                Proceed to Checkout
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={confirmClear}
        title="Clear your order cart?"
        description="All items currently in your cart will be removed."
        confirmLabel="Yes, Clear Cart"
        onConfirm={() => {
          clearCart();
          setConfirmClear(false);
        }}
        onCancel={() => setConfirmClear(false)}
      />
    </div>
  );
};
