import React from 'react';

interface VegIndicatorProps {
  isVeg: boolean;
  size?: 'sm' | 'md';
}

export const VegIndicator: React.FC<VegIndicatorProps> = ({
  isVeg,
  size = 'sm',
}) => {
  const box = size === 'sm' ? 'h-4 w-4' : 'h-5 w-5';
  const dot = size === 'sm' ? 'h-2 w-2' : 'h-2.5 w-2.5';

  return (
    <span
      title={isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
      className={`inline-flex shrink-0 items-center justify-center rounded-[3px] border bg-white ${box} ${
        isVeg ? 'border-emerald-700' : 'border-[#8B1E24]'
      }`}
    >
      <span
        className={`rounded-full ${dot} ${
          isVeg ? 'bg-emerald-700' : 'bg-[#8B1E24]'
        }`}
      />
    </span>
  );
};
