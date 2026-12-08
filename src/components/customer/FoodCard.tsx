import React from 'react';
import { Plus, Minus, Sparkles } from 'lucide-react';
import type { MenuItem } from '../../types';
import { useApp } from '../../context/AppContext';
import { FoodImage } from '../common/FoodImage';
import { VegIndicator } from '../common/VegIndicator';

interface FoodCardProps {
  item: MenuItem;
}

export const FoodCard: React.FC<FoodCardProps> = ({ item }) => {
  const { addToCart, updateCartQuantity, getCartItemQuantity } = useApp();
  const qty = getCartItemQuantity(item.id);

  return (
    <div
      className={`group relative flex flex-col overflow-hidden rounded-2xl border border-[#171717]/8 bg-white shadow-[0_4px_20px_rgba(23,23,23,0.04)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(23,23,23,0.08)] ${
        !item.isAvailable ? 'opacity-70' : ''
      }`}
    >
      {/* Image */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EFEAE0]">
        <FoodImage
          src={item.image}
          alt={item.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-60" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex items-center gap-2">
          <VegIndicator isVeg={item.isVeg} size="md" />
          {item.isBestSeller && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#171717]/90 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-[#C49A52] backdrop-blur-xs">
              <Sparkles className="h-3 w-3" />
              Best Seller
            </span>
          )}
        </div>

        {!item.isAvailable && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/55 backdrop-blur-[1px]">
            <span className="rounded-full border border-white/30 bg-[#171717]/90 px-3.5 py-1.5 text-xs font-semibold tracking-wider text-white uppercase">
              Currently Unavailable
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-serif text-xl font-semibold leading-snug text-[#171717]">
            {item.name}
          </h3>
        </div>

        <p className="mt-1.5 line-clamp-2 flex-1 text-xs leading-relaxed text-[#6B6661] sm:text-sm">
          {item.description}
        </p>

        <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#171717]/6 pt-3.5">
          <div>
            <span className="text-base font-bold text-[#171717] sm:text-lg">
              ₹{item.price}
            </span>
            <span className="ml-1.5 text-[10px] font-medium text-[#6B6661]">
              Demo
            </span>
          </div>

          {!item.isAvailable ? (
            <button
              disabled
              className="cursor-not-allowed rounded-xl bg-neutral-100 px-4 py-2.5 text-xs font-semibold text-neutral-400"
            >
              Sold Out
            </button>
          ) : qty > 0 ? (
            <div className="flex items-center overflow-hidden rounded-xl border border-[#651F2B] bg-[#651F2B] text-white shadow-sm">
              <button
                onClick={() => updateCartQuantity(item.id, qty - 1)}
                className="flex h-10 w-10 items-center justify-center transition hover:bg-[#7D2837]"
                aria-label={`Decrease quantity of ${item.name}`}
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="min-w-[2rem] text-center text-sm font-bold">
                {qty}
              </span>
              <button
                onClick={() => updateCartQuantity(item.id, qty + 1)}
                className="flex h-10 w-10 items-center justify-center transition hover:bg-[#7D2837]"
                aria-label={`Increase quantity of ${item.name}`}
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={() => addToCart(item.id, 1)}
              className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-[#651F2B]/20 bg-[#FAF7F0] px-4 text-xs font-semibold text-[#651F2B] transition hover:border-[#651F2B] hover:bg-[#651F2B] hover:text-white sm:text-sm"
            >
              <Plus className="h-4 w-4" />
              Add
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
