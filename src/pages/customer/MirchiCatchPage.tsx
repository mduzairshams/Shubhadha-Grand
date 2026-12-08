import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ChefHat, Clock } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { MirchiCatchGame } from '../../components/game/MirchiCatchGame';

export const MirchiCatchPage: React.FC = () => {
  const { orders } = useApp();
  const [searchParams] = useSearchParams();
  const orderId = searchParams.get('orderId');

  const activeOrder = orderId
    ? orders.find((o) => o.id.toLowerCase() === orderId.toLowerCase())
    : undefined;

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6 lg:py-10 animate-fade-in">
      {/* Top Back / Order Context Bar */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <Link
          to={
            activeOrder
              ? `/track-order?orderId=${encodeURIComponent(activeOrder.id)}`
              : '/'
          }
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#651F2B] hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          {activeOrder ? 'Back to Order Tracking' : 'Back to Restaurant'}
        </Link>

        {activeOrder && (
          <div className="flex items-center gap-2.5 rounded-full border border-[#C49A52]/40 bg-white px-3.5 py-1.5 text-xs shadow-xs">
            <ChefHat className="h-3.5 w-3.5 text-[#651F2B]" />
            <span className="font-bold text-[#171717]">
              {activeOrder.id} ({activeOrder.tableNumber})
            </span>
            <span className="rounded-full bg-[#FAF7F0] px-2 py-0.5 font-semibold text-[#A67E38]">
              {activeOrder.orderStatus === 'Completed'
                ? 'Your order is ready!'
                : activeOrder.orderStatus === 'Preparing' ||
                  activeOrder.orderStatus === 'Ready to Serve'
                ? 'Preparing'
                : 'Order Placed'}
            </span>
          </div>
        )}
      </div>

      {/* Main Game */}
      <MirchiCatchGame orderId={activeOrder?.id ?? orderId} />

      {activeOrder && (
        <div className="mt-5 text-center">
          <Link
            to={`/track-order?orderId=${encodeURIComponent(activeOrder.id)}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#651F2B] hover:underline"
          >
            <Clock className="h-3.5 w-3.5" />
            Return to Live Order Status for {activeOrder.id}
          </Link>
        </div>
      )}
    </div>
  );
};
