import React from 'react';
import { CheckCircle2, Info, AlertTriangle, XCircle, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const ToastContainer: React.FC = () => {
  const { toasts, dismissToast } = useApp();

  if (toasts.length === 0) return null;

  return (
    <div className="pointer-events-none fixed top-4 right-4 z-[100] flex w-[calc(100vw-2rem)] max-w-sm flex-col gap-2.5">
      {toasts.map((toast) => {
        const icon =
          toast.type === 'error' ? (
            <XCircle className="h-5 w-5 text-rose-500" />
          ) : toast.type === 'warning' ? (
            <AlertTriangle className="h-5 w-5 text-amber-500" />
          ) : toast.type === 'info' ? (
            <Info className="h-5 w-5 text-[#C49A52]" />
          ) : (
            <CheckCircle2 className="h-5 w-5 text-emerald-500" />
          );

        return (
          <div
            key={toast.id}
            className="pointer-events-auto flex items-start gap-3 rounded-xl border border-[#171717]/10 bg-[#171717] px-4 py-3 text-white shadow-xl animate-fade-in-up"
          >
            <div className="mt-0.5 shrink-0">{icon}</div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold leading-tight">
                {toast.title}
              </p>
              {toast.description && (
                <p className="mt-0.5 text-xs text-white/75">
                  {toast.description}
                </p>
              )}
            </div>
            <button
              onClick={() => dismissToast(toast.id)}
              className="rounded-md p-1 text-white/60 hover:bg-white/10 hover:text-white"
              aria-label="Dismiss notification"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
