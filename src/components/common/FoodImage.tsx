import React, { useState } from 'react';
import { UtensilsCrossed } from 'lucide-react';

interface FoodImageProps {
  src: string;
  alt: string;
  className?: string;
}

export const FoodImage: React.FC<FoodImageProps> = ({
  src,
  alt,
  className = '',
}) => {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#EFEAE0] text-[#6B6661] ${className}`}
        aria-label={alt}
      >
        <UtensilsCrossed className="h-7 w-7 text-[#C49A52] opacity-80" />
        <span className="mt-1.5 text-[11px] font-medium tracking-wide uppercase">
          Shubhadha Grand
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
