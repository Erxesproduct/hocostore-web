'use client';

import { CheckCircle2, ReceiptText } from 'lucide-react';
import { formatMNT } from '@/lib/erxes';
import type { EBarimtReceipt } from '@/lib/ebarimt';

interface EBarimtReceiptCardProps {
  receipt: EBarimtReceipt;
}

export function EBarimtReceiptCard({ receipt }: EBarimtReceiptCardProps) {
  return (
    <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-4">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <ReceiptText className="h-4 w-4 text-emerald-700" />
          <h4 className="text-sm font-bold text-emerald-950">eBarimt цахим баримт</h4>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800">
          <CheckCircle2 className="h-3 w-3" />
          {receipt.mode === 'live' ? 'PosAPI Live' : 'Sandbox'}
        </span>
      </div>

      <dl className="mt-3 space-y-1.5 text-xs text-slate-700">
        <div className="flex justify-between gap-2">
          <dt className="text-slate-500">ДДТД:</dt>
          <dd className="font-mono font-semibold text-slate-900">{receipt.ddtd}</dd>
        </div>

        {receipt.lottery && (
          <div className="flex justify-between gap-2">
            <dt className="text-slate-500">Сугалааны дугаар:</dt>
            <dd className="font-mono font-bold text-rose-600">{receipt.lottery}</dd>
          </div>
        )}

        <div className="flex justify-between gap-2">
          <dt className="text-slate-500">Хүлээн авагч:</dt>
          <dd className="font-medium text-slate-900">
            {receipt.recipientType === 'organization'
              ? `${receipt.orgName} (${receipt.orgTin})`
              : 'Хувь хүн'}
          </dd>
        </div>

        <div className="flex justify-between gap-2">
          <dt className="text-slate-500">НӨАТ (10% багтсан):</dt>
          <dd className="font-semibold text-slate-900">{formatMNT(receipt.vatMnt)}</dd>
        </div>

        <div className="flex justify-between gap-2 border-t border-emerald-200 pt-2">
          <dt className="font-bold text-slate-900">Нийт дүн:</dt>
          <dd className="font-extrabold text-slate-900">{formatMNT(receipt.totalMnt)}</dd>
        </div>
      </dl>
    </div>
  );
}
