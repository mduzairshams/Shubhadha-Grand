import React, { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  Loader2,
  QrCode,
  ShoppingBag,
  Utensils,
} from 'lucide-react';
import { useApp, normalizeTableInput } from '../../context/AppContext';
import { TABLE_NUMBERS } from '../../types';
import { VegIndicator } from '../../components/common/VegIndicator';

export const CheckoutPage: React.FC = () => {
  const {
    cart,
    menu,
    cartSubtotal,
    settings,
    tableNumber,
    setTableNumber,
    placeOrder,
    showToast,
  } = useApp();
  const navigate = useNavigate();

  const [tableInput, setTableInput] = useState<string>(tableNumber || '');
  const [specialInstructions, setSpecialInstructions] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [tableError, setTableError] = useState('');
  const submitLockRef = useRef(false);

  const detailedItems = cart
    .map((c) => {
      const item = menu.find((m) => m.id === c.menuItemId);
      return item ? { ...item, quantity: c.quantity } : null;
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  if (detailedItems.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <ShoppingBag className="mx-auto h-12 w-12 text-[#C49A52]" />
        <h1 className="mt-4 font-serif text-3xl font-bold text-[#171717]">
          No items to checkout
        </h1>
        <p className="mt-2 text-sm text-[#6B6661]">
          Add dishes from our digital menu before placing your order.
        </p>
        <Link
          to="/menu"
          className="mt-6 inline-flex h-11 items-center rounded-xl bg-[#651F2B] px-6 text-sm font-semibold text-white"
        >
          Browse Menu
        </Link>
      </div>
    );
  }

  const gstAmount = Math.round((cartSubtotal * settings.gstPercentage) / 100);
  const grandTotal = cartSubtotal + gstAmount;

  const handleSelectTable = (t: string) => {
    setTableInput(t);
    setTableNumber(t);
    setTableError('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (submitLockRef.current || isSubmitting) return;

    const normalized = normalizeTableInput(tableInput);
    if (!normalized) {
      setTableError('Please select or enter your dining table number.');
      showToast(
        'Table Number Required',
        'Please select or enter your table number',
        'warning'
      );
      return;
    }

    submitLockRef.current = true;
    setIsSubmitting(true);

    setTimeout(() => {
      const created = placeOrder({
        tableNumber: normalized,
        specialInstructions,
      });
      setIsSubmitting(false);
      submitLockRef.current = false;
      navigate(`/order-success?orderId=${encodeURIComponent(created.id)}`);
    }, 650);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12 animate-fade-in">
      <Link
        to="/cart"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#651F2B] hover:underline"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Cart
      </Link>

      <div className="mt-2 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-serif text-3xl font-bold text-[#171717] sm:text-4xl">
            Confirm Your Table Order
          </h1>
          <p className="mt-1 text-sm text-[#6B6661]">
            Confirm your table number and send your order directly to our
            kitchen.
          </p>
        </div>
        {tableInput && (
          <span className="inline-flex items-center gap-1.5 self-start rounded-full border border-[#C49A52]/40 bg-white px-3.5 py-1.5 text-xs font-bold text-[#651F2B]">
            <QrCode className="h-3.5 w-3.5 text-[#C49A52]" />
            {normalizeTableInput(tableInput)}
          </span>
        )}
      </div>

      <form onSubmit={handleSubmit} className="mt-8 grid gap-8 lg:grid-cols-3">
        {/* Left: Table Number & Kitchen Notes */}
        <div className="space-y-6 lg:col-span-2">
          <section className="rounded-3xl border border-[#171717]/8 bg-white p-5 shadow-xs sm:p-6">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FAF7F0] text-[#651F2B]">
                  <Utensils className="h-4.5 w-4.5" />
                </div>
                <div>
                  <h2 className="font-serif text-2xl font-bold text-[#171717]">
                    Table Number *
                  </h2>
                  <p className="text-xs text-[#6B6661]">
                    Select your table below or type your table number
                  </p>
                </div>
              </div>
            </div>

            {/* Direct Input */}
            <div className="mt-4">
              <input
                type="text"
                value={tableInput}
                onChange={(e) => {
                  setTableInput(e.target.value);
                  setTableError('');
                }}
                placeholder="Enter table number (e.g. 04 or Table 04)"
                className={`h-12 w-full rounded-xl border bg-[#FAF7F0] px-4 text-sm font-semibold text-[#171717] placeholder:font-normal placeholder:text-[#6B6661] focus:bg-white focus:outline-none ${
                  tableError
                    ? 'border-rose-400 focus:border-rose-500'
                    : 'border-[#171717]/15 focus:border-[#C49A52]'
                }`}
              />
              {tableError && (
                <p className="mt-1.5 text-xs font-medium text-rose-600">
                  {tableError}
                </p>
              )}
            </div>

            {/* Quick Tap Table Numbers (No occupancy/reservation labels) */}
            <div className="mt-4">
              <p className="text-xs font-semibold tracking-wider text-[#6B6661] uppercase">
                Quick Select Table
              </p>
              <div className="mt-2.5 grid grid-cols-4 gap-2 sm:grid-cols-5">
                {TABLE_NUMBERS.map((t) => {
                  const isSelected = normalizeTableInput(tableInput) === t;
                  return (
                    <button
                      key={t}
                      type="button"
                      onClick={() => handleSelectTable(t)}
                      className={`flex h-11 items-center justify-center rounded-xl border text-xs font-bold transition ${
                        isSelected
                          ? 'border-[#651F2B] bg-[#651F2B] text-white shadow-sm'
                          : 'border-[#171717]/12 bg-[#FAF7F0] text-[#171717] hover:border-[#C49A52] hover:bg-white'
                      }`}
                    >
                      {t}
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          <section className="rounded-3xl border border-[#171717]/8 bg-white p-5 shadow-xs sm:p-6">
            <label className="block font-serif text-xl font-bold text-[#171717]">
              Kitchen Instructions (Optional)
            </label>
            <p className="mt-0.5 text-xs text-[#6B6661]">
              Share any spice preference or serving note for our chefs.
            </p>
            <textarea
              rows={2}
              value={specialInstructions}
              onChange={(e) => setSpecialInstructions(e.target.value)}
              placeholder="E.g., Medium spice, serve starters first..."
              className="mt-3 w-full rounded-xl border border-[#171717]/15 bg-[#FAF7F0] p-3.5 text-sm focus:border-[#C49A52] focus:bg-white focus:outline-none"
            />
          </section>
        </div>

        {/* Right: Order Summary */}
        <div>
          <div className="sticky top-24 rounded-3xl border border-[#171717]/8 bg-white p-6 shadow-xs">
            <h2 className="font-serif text-2xl font-bold text-[#171717]">
              Order Summary
            </h2>

            <div className="mt-3 flex items-center justify-between rounded-xl bg-[#FAF7F0] px-3.5 py-2.5 text-xs">
              <span className="font-medium text-[#6B6661]">Serving To</span>
              <span className="font-bold text-[#651F2B]">
                {tableInput ? normalizeTableInput(tableInput) : 'Not Selected'}
              </span>
            </div>

            <div className="mt-4 max-h-60 space-y-2.5 overflow-y-auto pr-1">
              {detailedItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-2 text-sm"
                >
                  <div className="flex min-w-0 items-center gap-2">
                    <VegIndicator isVeg={item.isVeg} size="sm" />
                    <span className="truncate text-[#171717]">
                      {item.name}
                    </span>
                    <span className="shrink-0 text-xs text-[#6B6661]">
                      × {item.quantity}
                    </span>
                  </div>
                  <span className="shrink-0 font-semibold text-[#171717]">
                    ₹{item.price * item.quantity}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-5 space-y-2 border-t border-neutral-100 pt-4 text-sm">
              <div className="flex justify-between text-[#6B6661]">
                <span>Subtotal</span>
                <span>₹{cartSubtotal}</span>
              </div>
              <div className="flex justify-between text-[#6B6661]">
                <span>Demo GST ({settings.gstPercentage}%)</span>
                <span>₹{gstAmount}</span>
              </div>
              <div className="flex justify-between border-t border-dashed border-neutral-200 pt-2.5 text-lg font-bold text-[#171717]">
                <span>Total</span>
                <span>₹{grandTotal}</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#651F2B] text-sm font-semibold text-white transition hover:bg-[#7D2837] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Sending to Kitchen...
                </>
              ) : (
                <>
                  <CheckCircle2 className="h-4 w-4" />
                  Place Order • ₹{grandTotal}
                </>
              )}
            </button>

            <p className="mt-3 text-center text-[11px] text-[#6B6661]">
              {settings.demoPricingNotice}
            </p>
          </div>
        </div>
      </form>
    </div>
  );
};
