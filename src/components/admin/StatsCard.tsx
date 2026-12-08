import React from 'react';
import type { LucideIcon } from 'lucide-react';

interface StatsCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  accent?: 'gold' | 'burgundy' | 'emerald' | 'charcoal';
}

export const StatsCard: React.FC<StatsCardProps> = ({
  title,
  value,
  subtitle,
  icon: Icon,
  accent = 'gold',
}) => {
  const iconBg =
    accent === 'burgundy'
      ? 'bg-[#651F2B]/10 text-[#651F2B]'
      : accent === 'emerald'
      ? 'bg-emerald-50 text-emerald-700'
      : accent === 'charcoal'
      ? 'bg-[#171717]/10 text-[#171717]'
      : 'bg-[#FAF7F0] text-[#A67E38]';

  return (
    <div className="rounded-2xl border border-[#171717]/8 bg-white p-5 shadow-xs">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold tracking-wider text-[#6B6661] uppercase">
            {title}
          </p>
          <p className="mt-2 font-serif text-3xl font-bold text-[#171717]">
            {value}
          </p>
          {subtitle && (
            <p className="mt-1 text-xs text-[#6B6661]">{subtitle}</p>
          )}
        </div>
        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${iconBg}`}
        >
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </div>
  );
};
