import React from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { FoodImage } from '../common/FoodImage';
import { VegIndicator } from '../common/VegIndicator';

export const CartDrawer: React.FC = () => {
  const {
    isCartOpen,
    setIsCartOpen,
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

  if (!isCartOpen) return null;

  const detailedItems = cart
    .map((c) => {
      const item = menu.find((m) => m.id === c.menuItemId);
      return item ? { ...item, quantity: c.quantity } : null;
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  const gstAmount = Math.round((cartSubtotal * settings.gstPercentage) / 100);
  const grandTotal = cartSubtotal + gstAmount;

  return (
    <div className="fixed inset-0 z-[80] flex justify-end bg-black/50 backdrop-blur-xs animate-fade-in">
      <div
        className="fixed inset-0"
        onClick={() => setIsCartOpen(false)}
        aria-hidden="true"
      />

      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#FAF7F0] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#171717]/8 bg-white px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#651F2B]" />
            <div>
              <h2 className="font-serif text-2xl font-bold leading-none text-[#171717]">
                Your Order
              </h2>
              {tableNumber && (
                <p className="mt-1 text-[11px] font-semibold text-[#651F2B]">
                  Serving to {tableNumber}
                </p>
              )}
            </div>
          </div>
          <button
            onClick={() => setIsCartOpen(false)}
            className="flex h-9 w-9 items-center justify-center rounded-xl text-[#6B6661] transition hover:bg-neutral-100 hover:text-[#171717]"
            aria-label="Close cart"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        {detailedItems.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white shadow-sm">
              <ShoppingBag className="h-9 w-9 text-[#C49A52]" />
            </div>
            <h3 className="mt-5 font-serif text-2xl font-semibold text-[#171717]">
              Your plate is empty
            </h3>
            <p className="mt-2 max-w-xs text-sm text-[#6B6661]">
              Explore our signature Hyderabadi biryanis, kebabs, and curries to
              begin your order.
            </p>
            <button
              onClick={() => {
                setIsCartOpen(false);
                navigate('/menu');
              }}
              className="mt-6 rounded-xl bg-[#651F2B] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#7D2837]"
            >
              Browse Menu
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 space-y-3 overflow-y-auto p-4 sm:p-5">
              {detailedItems.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-3.5 rounded-2xl border border-[#171717]/8 bg-white p-3 shadow-xs"
                >
                  <FoodImage
                    src={item.image}
                    alt={item.name}
                    className="h-18 w-18 shrink-0 rounded-xl object-cover"
                  />
                  <div className="flex min-w-0 flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        <VegIndicator isVeg={item.isVeg} size="sm" />
                        <h4 className="truncate text-sm font-semibold text-[#171717]">
                          {item.name}
                        </h4>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-neutral-400 transition hover:text-rose-600"
                        aria-label={`Remove ${item.name}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-2 flex items-center justify-between">
                      <span className="text-sm font-bold text-[#171717]">
                        ₹{item.price * item.quantity}
                      </span>

                      <div className="flex items-center overflow-hidden rounded-lg border border-[#171717]/15 bg-[#FAF7F0]">
                        <button
                          onClick={() =>
                            updateCartQuantity(item.id, item.quantity - 1)
                          }
                          className="flex h-8 w-8 items-center justify-center text-[#171717] hover:bg-white"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-[1.75rem] text-center text-xs font-bold">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateCartQuantity(item.id, item.quantity + 1)
                          }
                          className="flex h-8 w-8 items-center justify-center text-[#171717] hover:bg-white"
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer Summary */}
            <div className="border-t border-[#171717]/10 bg-white p-5">
              <div className="space-y-1.5 text-sm">
                <div className="flex justify-between text-[#6B6661]">
                  <span>Item Subtotal</span>
                  <span>₹{cartSubtotal}</span>
                </div>
                <div className="flex justify-between text-[#6B6661]">
                  <span>Est. GST ({settings.gstPercentage}%)</span>
                  <span>₹{gstAmount}</span>
                </div>
                <div className="flex justify-between border-t border-dashed border-neutral-200 pt-2 text-base font-bold text-[#171717]">
                  <span>Estimated Total</span>
                  <span>₹{grandTotal}</span>
                </div>
              </div>

              <p className="mt-2 text-[11px] text-[#6B6661]">
                {settings.demoPricingNotice}
              </p>

              <div className="mt-4 grid grid-cols-2 gap-2.5">
                <button
                  onClick={() => {
                    setIsCartOpen(false);
                    navigate('/cart');
                  }}
                  className="rounded-xl border border-[#171717]/15 py-3 text-sm font-semibold text-[#171717] transition hover:bg-[#FAF7F0]"
                >
                  View Cart
                </button>
                <button
                  onClick={() => {
                    setIsCartOpen(false);
                    navigate('/checkout');
                  }}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#651F2B] py-3 text-sm font-semibold text-white transition hover:bg-[#7D2837]"
                >
                  Checkout
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              <button
                onClick={clearCart}
                className="mt-2.5 w-full py-1.5 text-xs font-medium text-[#6B6661] transition hover:text-rose-600"
              >
                Clear Cart
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
};
