'use client';

import { Check, Package, Truck } from 'lucide-react';
import { ORDER_STATUS_STEPS, type OrderStatusId } from '@/data/delivery';

interface OrderStatusTrackerProps {
  currentStatus: OrderStatusId;
  onAdvanceStatus?: () => void;
}

export function OrderStatusTracker({
  currentStatus,
  onAdvanceStatus,
}: OrderStatusTrackerProps) {
  const activeIdx = ORDER_STATUS_STEPS.findIndex((s) => s.id === currentStatus);
  const canAdvance = activeIdx >= 0 && activeIdx < ORDER_STATUS_STEPS.length - 1;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
          <Truck className="h-4 w-4 text-rose-600" />
          <span>Захиалгын төлөв</span>
        </div>
        {onAdvanceStatus && canAdvance && (
          <button
            type="button"
            onClick={onAdvanceStatus}
            className="cursor-pointer rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-700 transition-colors hover:bg-slate-900 hover:text-white"
          >
            Дараагийн шат →
          </button>
        )}
      </div>

      <ol className="mt-4 space-y-3">
        {ORDER_STATUS_STEPS.map((step, idx) => {
          const done = idx <= activeIdx;
          const isCurrent = idx === activeIdx;
          return (
            <li key={step.id} className="flex items-start gap-3">
              <div
                className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${
                  done
                    ? 'bg-emerald-600 text-white'
                    : 'border border-slate-300 bg-slate-50 text-slate-400'
                }`}
              >
                {done ? <Check className="h-3 w-3" /> : idx + 1}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span
                    className={`text-xs font-semibold ${
                      done ? 'text-slate-900' : 'text-slate-400'
                    }`}
                  >
                    {step.label}
                  </span>
                  {isCurrent && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-2 py-0.5 text-[10px] font-semibold text-rose-600">
                      <Package className="h-2.5 w-2.5" />
                      Одоогийн
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-slate-500">{step.description}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
